import { useEffect, useRef, useState } from 'react'
import { getLogs, subscribe, clearBuffer } from '../lib/logger.js'

const LEVEL_COLOR = { debug: '#94a3b8', info: '#60a5fa', warn: '#fbbf24', error: '#f87171' }
const SRC_COLOR = { db: '#22d3ee', auth: '#a78bfa', router: '#34d399', event: '#c4b5fd', window: '#f87171', promise: '#f87171', session: '#94a3b8' }

/** Live, on-page log viewer. Shows the in-memory buffer in real time.
 *  Visible in dev, or when localStorage 'ua95_debug' = '1', or ?debug=1.
 *  Toggle with the floating button or Ctrl+`  */
export default function LogConsole() {
  const enabled =
    import.meta.env.DEV ||
    (typeof localStorage !== 'undefined' && localStorage.getItem('ua95_debug') === '1') ||
    (typeof location !== 'undefined' && location.search.includes('debug=1'))

  const [open, setOpen] = useState(false)
  const [logs, setLogs] = useState(() => getLogs())
  const [filter, setFilter] = useState('all')
  const [paused, setPaused] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const unsub = subscribe(() => { if (!paused) setLogs(getLogs()) })
    const onKey = (e) => { if (e.ctrlKey && e.key === '`') setOpen((o) => !o) }
    window.addEventListener('keydown', onKey)
    return () => { unsub(); window.removeEventListener('keydown', onKey) }
  }, [enabled, paused])

  useEffect(() => {
    if (open && !paused && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [logs, open, paused])

  if (!enabled) return null

  const shown = logs.filter((l) => filter === 'all' || l.level === filter || l.source === filter)
  const errors = logs.filter((l) => l.level === 'error').length

  return (
    <>
      <button className="logbtn" onClick={() => setOpen((o) => !o)} title="Logs (Ctrl+`)">
        <i className="fa-solid fa-terminal"></i>
        {errors > 0 && <span className="logbtn-badge">{errors}</span>}
      </button>

      {open && (
        <div className="logcon">
          <div className="logcon-head">
            <strong><i className="fa-solid fa-terminal"></i> Live Logs</strong>
            <span className="logcon-count">{shown.length}/{logs.length}</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">all</option>
              <option value="error">error</option>
              <option value="warn">warn</option>
              <option value="info">info</option>
              <option value="db">db</option>
              <option value="auth">auth</option>
              <option value="router">router</option>
              <option value="event">event</option>
            </select>
            <button onClick={() => setPaused((p) => !p)} title="Pause/resume">
              <i className={`fa-solid ${paused ? 'fa-play' : 'fa-pause'}`}></i>
            </button>
            <button onClick={() => { clearBuffer(); setLogs([]) }} title="Clear"><i className="fa-solid fa-trash"></i></button>
            <button onClick={() => setOpen(false)} title="Close"><i className="fa-solid fa-xmark"></i></button>
          </div>
          <div className="logcon-body" ref={bodyRef}>
            {shown.length === 0 ? <div className="logcon-empty">No logs yet…</div> : shown.map((l) => (
              <div className="logline" key={l.id}>
                <span className="logtime">{new Date(l.ts).toLocaleTimeString()}</span>
                <span className="logsrc" style={{ color: SRC_COLOR[l.source] || LEVEL_COLOR[l.level] }}>{l.source}</span>
                <span className="logmsg" style={{ color: l.level === 'error' ? '#fca5a5' : l.level === 'warn' ? '#fde68a' : '#cbd5e1' }}>
                  {l.message}
                  {l.meta && <span className="logmeta"> {JSON.stringify(l.meta)}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
