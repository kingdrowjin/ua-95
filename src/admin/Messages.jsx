import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Messages({ onToast, onCount }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    setRows(data || [])
    onCount?.((data || []).filter((m) => !m.read).length)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function toggleRead(m) {
    await supabase.from('messages').update({ read: !m.read }).eq('id', m.id)
    load()
  }
  async function remove(id) {
    if (!confirm('Delete this message?')) return
    await supabase.from('messages').delete().eq('id', id)
    onToast?.('Deleted')
    load()
  }

  if (loading) return <div className="adm-empty">Loading…</div>
  if (!rows.length) return <div className="adm-empty">No messages yet. Submissions from the contact form land here.</div>

  return rows.map((m) => (
    <div className="adm-card" key={m.id} style={{ opacity: m.read ? 0.7 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <b style={{ color: '#fff' }}>{m.name || 'Anonymous'}</b>{' '}
          <a href={`mailto:${m.email}`} style={{ color: '#7dd3fc' }}>{m.email}</a>
          {!m.read && <span style={{ marginLeft: 8, background: '#ef4444', color: '#fff', borderRadius: 20, fontSize: '.7rem', padding: '1px 8px' }}>NEW</span>}
          <div className="adm-muted" style={{ fontSize: '.78rem' }}>{new Date(m.created_at).toLocaleString()}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, height: 'fit-content' }}>
          <button className="ab ab-ghost ab-sm" onClick={() => toggleRead(m)}>{m.read ? 'Mark unread' : 'Mark read'}</button>
          <button className="ab ab-danger ab-sm" onClick={() => remove(m.id)}><i className="fa-solid fa-trash"></i></button>
        </div>
      </div>
      {m.subject && <p style={{ margin: '10px 0 4px', fontWeight: 600 }}>{m.subject}</p>}
      <p style={{ margin: 0, color: '#c7d2e8' }}>{m.message}</p>
    </div>
  ))
}
