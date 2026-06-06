import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { getLogs } from '../lib/logger.js'

const COLOR = { error: '#f87171', warn: '#fbbf24', info: '#60a5fa', debug: '#94a3b8' }

export default function Logs({ onToast }) {
  const [rows, setRows] = useState([])
  const [level, setLevel] = useState('all')
  const [source, setSource] = useState('all')
  const [auto, setAuto] = useState(true)
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    let q = supabase.from('logs').select('*').order('ts', { ascending: false }).limit(500)
    if (level !== 'all') q = q.eq('level', level)
    if (source !== 'all') q = q.eq('source', source)
    const { data, error } = await q
    if (error) {
      // table may not exist yet → fall back to the in-memory buffer
      setRows(getLogs().slice().reverse().map((l) => ({ ...l, ts: new Date(l.ts).toISOString() })))
    } else {
      setRows(data || [])
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [level, source])
  useEffect(() => {
    if (!auto) return
    const t = setInterval(load, 5000)
    return () => clearInterval(t)
  }, [auto, level, source])

  async function clearAll() {
    if (!confirm('Delete ALL stored logs?')) return
    await supabase.from('logs').delete().neq('id', 0)
    onToast?.('Logs cleared')
    load()
  }

  const sources = ['all', 'app', 'db', 'auth', 'router', 'event', 'window', 'promise', 'session']

  return (
    <>
      <div className="adm-card" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="adm-muted" style={{ fontSize: '.82rem' }}>Level</span>
        <select className="adm-mini" value={level} onChange={(e) => setLevel(e.target.value)}>
          {['all', 'error', 'warn', 'info', 'debug'].map((l) => <option key={l}>{l}</option>)}
        </select>
        <span className="adm-muted" style={{ fontSize: '.82rem' }}>Source</span>
        <select className="adm-mini" value={source} onChange={(e) => setSource(e.target.value)}>
          {sources.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label className="check" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '.82rem', color: '#aebbdc' }}>
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Auto-refresh
        </label>
        <button className="ab ab-ghost ab-sm" onClick={load}><i className="fa-solid fa-rotate"></i> Refresh</button>
        <button className="ab ab-danger ab-sm" onClick={clearAll} style={{ marginLeft: 'auto' }}><i className="fa-solid fa-trash"></i> Clear all</button>
      </div>

      {loading && rows.length === 0 ? <div className="adm-empty">Loading…</div>
        : rows.length === 0 ? <div className="adm-empty">No logs match. (Logs appear once you browse the site with Supabase connected.)</div>
        : (
          <div className="adm-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ maxHeight: '60vh', overflow: 'auto', fontFamily: 'ui-monospace,Menlo,monospace', fontSize: '.78rem' }}>
              {rows.map((r) => (
                <div key={r.id} style={{ display: 'flex', gap: 12, padding: '8px 14px', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                  <span style={{ color: '#64748b', flex: '0 0 140px' }}>{new Date(r.ts).toLocaleString()}</span>
                  <span style={{ color: COLOR[r.level] || '#cbd5e1', fontWeight: 700, flex: '0 0 50px', textTransform: 'uppercase', fontSize: '.66rem', paddingTop: 2 }}>{r.level}</span>
                  <span style={{ color: '#22d3ee', flex: '0 0 70px', fontSize: '.7rem', paddingTop: 1, textTransform: 'uppercase' }}>{r.source}</span>
                  <span style={{ color: '#cbd5e1', wordBreak: 'break-word', flex: 1 }}>
                    {r.message}
                    {r.meta && <span style={{ color: '#64748b' }}> {typeof r.meta === 'string' ? r.meta : JSON.stringify(r.meta)}</span>}
                    {r.url && <span style={{ color: '#475569' }}> · {r.url}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
    </>
  )
}
