import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Applications({ onToast, onCount }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false })
    setRows(data || [])
    onCount?.((data || []).filter((a) => !a.read).length)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function toggleRead(a) {
    await supabase.from('applications').update({ read: !a.read }).eq('id', a.id)
    load()
  }
  async function remove(id) {
    if (!confirm('Delete this application?')) return
    await supabase.from('applications').delete().eq('id', id)
    onToast?.('Deleted')
    load()
  }

  async function openResume(path) {
    const { data, error } = await supabase.storage.from('resumes').createSignedUrl(path, 120)
    if (error || !data?.signedUrl) { onToast?.('Could not open resume (may be expired)'); return }
    window.open(data.signedUrl, '_blank', 'noopener')
  }

  if (loading) return <div className="adm-empty">Loading…</div>
  if (!rows.length) return <div className="adm-empty">No applications yet. Submissions from the job-application form land here.</div>

  return rows.map((a) => (
    <div className="adm-card" key={a.id} style={{ opacity: a.read ? 0.7 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <b style={{ color: '#fff' }}>{a.name || 'Anonymous'}</b>
          {!a.read && <span style={{ marginLeft: 8, background: '#ef4444', color: '#fff', borderRadius: 20, fontSize: '.7rem', padding: '1px 8px' }}>NEW</span>}
          <div className="adm-muted" style={{ fontSize: '.82rem', marginTop: 2 }}>
            applied for <b style={{ color: '#7dd3fc' }}>{a.position || '—'}</b> · {new Date(a.created_at).toLocaleString()}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, height: 'fit-content' }}>
          <button className="ab ab-ghost ab-sm" onClick={() => toggleRead(a)}>{a.read ? 'Mark unread' : 'Mark read'}</button>
          <button className="ab ab-danger ab-sm" onClick={() => remove(a.id)}><i className="fa-solid fa-trash"></i></button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', margin: '12px 0', fontSize: '.86rem' }}>
        <span><i className="fa-solid fa-envelope" style={{ color: '#8a97b4' }}></i> <a href={`mailto:${a.email}`} style={{ color: '#7dd3fc' }}>{a.email}</a></span>
        {a.phone && <span><i className="fa-solid fa-phone" style={{ color: '#8a97b4' }}></i> {a.phone}</span>}
        {a.resume_path
          ? <button className="ab ab-ghost ab-sm" onClick={() => openResume(a.resume_path)}><i className="fa-solid fa-file-lines"></i> View resume{a.resume ? ` (${a.resume})` : ''}</button>
          : a.resume && <span style={{ color: '#7e8db3' }}><i className="fa-solid fa-clock"></i> {a.resume} — expired (auto-deleted)</span>}
        {a.portfolio && <a className="ab ab-ghost ab-sm" href={a.portfolio} target="_blank" rel="noopener"><i className="fa-solid fa-link"></i> Portfolio</a>}
      </div>

      {a.cover && <p style={{ margin: 0, color: '#c7d2e8' }}>{a.cover}</p>}
    </div>
  ))
}
