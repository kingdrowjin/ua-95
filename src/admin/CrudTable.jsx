import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { log, trackQuery } from '../lib/logger.js'

/**
 * Generic CRUD UI driven by a field schema.
 * props:
 *   table   - supabase table name
 *   fields  - [{ name, label, type, options?, full?, hideInList? }]
 *   orderBy - column to sort by (default 'sort')
 *   primary - field used as the row title in the list (default 'title')
 *   thumb   - field holding an image url (optional)
 *   onToast - (msg) => void
 */
export default function CrudTable({ table, fields, orderBy = 'sort', primary = 'title', thumb, subtitle, onToast }) {
  const [rows, setRows] = useState([])
  const [editing, setEditing] = useState(null) // object being edited/created
  const [loading, setLoading] = useState(true)

  const blank = () => {
    const o = {}
    fields.forEach((f) => { o[f.name] = f.type === 'checkbox' ? (f.default ?? false) : f.type === 'number' ? 0 : '' })
    return o
  }

  async function load() {
    setLoading(true)
    const { data } = await supabase.from(table).select('*').order(orderBy, { ascending: true })
    setRows(data || [])
    setLoading(false)
  }
  useEffect(() => { load() }, [table])

  async function save(e) {
    e.preventDefault()
    const payload = { ...editing }
    const id = payload.id
    delete payload.id
    delete payload.created_at
    let error
    if (id) ({ error } = await trackQuery(`update ${table}#${id}`, supabase.from(table).update(payload).eq('id', id)))
    else ({ error } = await trackQuery(`insert ${table}`, supabase.from(table).insert(payload)))
    if (error) { log.error(`Admin ${id ? 'update' : 'create'} ${table} failed: ` + error.message); onToast?.('Error: ' + error.message); return }
    log.event(`Admin ${id ? 'updated' : 'created'} ${table}`, { id, title: payload[primary] })
    setEditing(null)
    onToast?.(id ? 'Saved' : 'Created')
    load()
  }

  async function remove(id) {
    if (!confirm('Delete this item?')) return
    const { error } = await trackQuery(`delete ${table}#${id}`, supabase.from(table).delete().eq('id', id))
    if (error) { log.error(`Admin delete ${table} failed: ` + error.message); onToast?.('Error: ' + error.message); return }
    log.event(`Admin deleted ${table}`, { id })
    onToast?.('Deleted')
    load()
  }

  if (editing) {
    return (
      <form className="adm-card" onSubmit={save}>
        <div className="adm-form">
          {fields.map((f) => (
            <div key={f.name} className={f.full ? 'full' : ''}>
              {f.type === 'checkbox' ? (
                <label className="check">
                  <input type="checkbox" checked={!!editing[f.name]}
                    onChange={(e) => setEditing({ ...editing, [f.name]: e.target.checked })} />
                  {f.label}
                </label>
              ) : (
                <>
                  <label>{f.label}</label>
                  {f.type === 'textarea' ? (
                    <textarea rows={f.rows || 4} value={editing[f.name] ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })} />
                  ) : f.type === 'select' ? (
                    <select value={editing[f.name] ?? ''} onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}>
                      {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type === 'number' ? 'number' : 'text'} step="any" value={editing[f.name] ?? ''}
                      onChange={(e) => setEditing({ ...editing, [f.name]: f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value })} />
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        <div className="adm-actions">
          <button type="submit" className="ab ab-primary"><i className="fa-solid fa-check"></i> Save</button>
          <button type="button" className="ab ab-ghost" onClick={() => setEditing(null)}>Cancel</button>
        </div>
      </form>
    )
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
        <button className="ab ab-primary" onClick={() => setEditing(blank())}><i className="fa-solid fa-plus"></i> Add new</button>
      </div>
      {loading ? <div className="adm-empty">Loading…</div>
        : rows.length === 0 ? <div className="adm-empty">No items yet. Click “Add new”.</div>
        : rows.map((r) => (
          <div className="adm-row" key={r.id}>
            {thumb && r[thumb] ? <img className="thumb" src={r[thumb]} alt="" /> : thumb ? <div className="thumb" /> : null}
            <div className="grow">
              <b>{r[primary] || '(untitled)'}</b>
              {subtitle && <span>{typeof subtitle === 'function' ? subtitle(r) : r[subtitle]}</span>}
            </div>
            <div className="acts">
              <button className="ab ab-ghost ab-sm" onClick={() => setEditing(r)}><i className="fa-solid fa-pen"></i></button>
              <button className="ab ab-danger ab-sm" onClick={() => remove(r.id)}><i className="fa-solid fa-trash"></i></button>
            </div>
          </div>
        ))}
    </>
  )
}
