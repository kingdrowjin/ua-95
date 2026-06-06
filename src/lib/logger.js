// ============================================================================
//  UA-95 — universal logger / tracker
//  Captures: app events, route changes, every DB query (+timing), auth,
//  JS errors, unhandled promise rejections. Mirrors to:
//    1) the browser console (styled)
//    2) an in-memory ring buffer (for the live LogConsole overlay)
//    3) the Supabase `logs` table (batched), when configured
// ============================================================================
// NOTE: we deliberately do NOT statically import supabase here — that would pull
// the (heavy) supabase client into the main bundle. Instead we check env cheaply
// and dynamically import it only when there are logs to flush AND it's configured.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
const remoteEnabled = Boolean(url && key && !String(url).includes('YOUR-PROJECT'))

const BUFFER_MAX = 400
const buffer = []
const subscribers = new Set()
let queue = []
let flushTimer = null

const sessionId = Math.random().toString(36).slice(2, 10)

const COLORS = {
  debug: '#64748b', info: '#3b82f6', warn: '#f59e0b', error: '#ef4444',
  db: '#22d3ee', auth: '#8b5cf6', router: '#10b981', event: '#a78bfa',
}

function notify(entry) {
  buffer.push(entry)
  if (buffer.length > BUFFER_MAX) buffer.shift()
  subscribers.forEach((fn) => { try { fn(entry) } catch { /* ignore */ } })
}

function toConsole(e) {
  const color = COLORS[e.source] || COLORS[e.level] || '#94a3b8'
  const fn = e.level === 'error' ? console.error : e.level === 'warn' ? console.warn : console.log
  fn(`%c ${e.source.toUpperCase()} %c ${e.message}`,
    `background:${color};color:#fff;border-radius:4px;padding:1px 6px;font-weight:700`,
    'color:inherit', e.meta ?? '')
}

function safeMeta(meta) {
  if (meta == null) return null
  try { JSON.stringify(meta); return meta } catch { return { note: 'unserializable' } }
}

function enqueueDB(e) {
  if (!remoteEnabled) return
  queue.push({ level: e.level, source: e.source, message: String(e.message).slice(0, 500), meta: e.meta, url: e.url, session_id: e.session })
  if (queue.length >= 12) flush()
  else if (!flushTimer) flushTimer = setTimeout(flush, 3000)
}

async function flush() {
  clearTimeout(flushTimer); flushTimer = null
  if (!remoteEnabled || !queue.length) return
  const batch = queue.splice(0, queue.length)
  try {
    const { supabase } = await import('./supabase.js') // lazy → stays out of main bundle
    if (supabase) await supabase.from('logs').insert(batch)
  } catch { /* never log this → avoid loops */ }
}

function record(level, source, message, meta) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ts: Date.now(), level, source, message,
    meta: safeMeta(meta),
    url: typeof location !== 'undefined' ? location.pathname : '',
    session: sessionId,
  }
  notify(entry)
  toConsole(entry)
  enqueueDB(entry)
  return entry
}

export const log = {
  debug: (m, meta) => record('debug', 'app', m, meta),
  info: (m, meta) => record('info', 'app', m, meta),
  warn: (m, meta) => record('warn', 'app', m, meta),
  error: (m, meta) => record('error', 'app', m, meta),
  event: (m, meta) => record('info', 'event', m, meta),
  router: (m, meta) => record('info', 'router', m, meta),
  db: (m, meta, level = 'info') => record(level, 'db', m, meta),
  auth: (m, meta, level = 'info') => record(level, 'auth', m, meta),
}

/** Time & log any Supabase query. Returns the original result. */
export async function trackQuery(label, thenable) {
  const t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now())
  try {
    const res = await thenable
    const ms = Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0)
    if (res && res.error) log.db(`${label} — failed (${ms}ms)`, { error: res.error.message }, 'error')
    else log.db(`${label} — ok (${ms}ms)`, { rows: Array.isArray(res?.data) ? res.data.length : undefined })
    return res
  } catch (err) {
    log.db(`${label} — threw`, { error: String(err) }, 'error')
    throw err
  }
}

export function getLogs() { return buffer.slice() }
export function subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn) }
export function clearBuffer() { buffer.length = 0; subscribers.forEach((fn) => { try { fn(null) } catch { /* ignore */ } }) }

let installed = false
export function installGlobalHandlers() {
  if (installed || typeof window === 'undefined') return
  installed = true
  window.addEventListener('error', (e) => {
    record('error', 'window', e.message || 'Script error', { src: e.filename, line: e.lineno, col: e.colno })
  })
  window.addEventListener('unhandledrejection', (e) => {
    record('error', 'promise', String(e.reason?.message || e.reason || 'Unhandled rejection'))
  })
  window.addEventListener('beforeunload', flush)
  record('info', 'session', 'Session started', {
    ua: navigator.userAgent, screen: `${window.innerWidth}x${window.innerHeight}`,
  })
}
