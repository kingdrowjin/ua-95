import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { log } from '../lib/logger.js'
import { useAuth } from '../lib/useAuth.js'
import Login from './Login.jsx'
import CrudTable from './CrudTable.jsx'
import Messages from './Messages.jsx'
import Applications from './Applications.jsx'
import Logs from './Logs.jsx'
import './admin.css'

const GRP = ['home', 'enterprise', 'data']

const SCHEMAS = {
  services: {
    label: 'Services', icon: 'fa-briefcase', primary: 'title', subtitle: (r) => `${r.grp} · ${r.text?.slice(0, 60) || ''}`, thumb: 'img',
    fields: [
      { name: 'grp', label: 'Group (home / enterprise / data)', type: 'select', options: GRP },
      { name: 'sort', label: 'Sort order', type: 'number' },
      { name: 'title', label: 'Title', type: 'text', full: true },
      { name: 'text', label: 'Description', type: 'textarea', full: true },
      { name: 'icon', label: 'Font Awesome icon (e.g. fa-code)', type: 'text' },
      { name: 'brand', label: 'Brand icon?', type: 'checkbox' },
      { name: 'img', label: 'Image URL', type: 'text', full: true },
    ],
  },
  team: {
    label: 'Team', icon: 'fa-users', primary: 'name', subtitle: 'role', thumb: 'img',
    fields: [
      { name: 'sort', label: 'Sort order', type: 'number' },
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'role', label: 'Role', type: 'text' },
      { name: 'img', label: 'Photo URL', type: 'text', full: true },
    ],
  },
  testimonials: {
    label: 'Testimonials', icon: 'fa-quote-right', primary: 'name', subtitle: 'role', thumb: 'img',
    fields: [
      { name: 'sort', label: 'Sort order', type: 'number' },
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'role', label: 'Role / Company', type: 'text' },
      { name: 'quote', label: 'Quote', type: 'textarea', full: true },
      { name: 'img', label: 'Photo URL', type: 'text', full: true },
    ],
  },
  stats: {
    label: 'Stats', icon: 'fa-chart-simple', primary: 'label', subtitle: (r) => `${r.value}${r.suffix}`,
    fields: [
      { name: 'sort', label: 'Sort order', type: 'number' },
      { name: 'value', label: 'Number', type: 'number' },
      { name: 'suffix', label: 'Suffix (e.g. + or %)', type: 'text' },
      { name: 'label', label: 'Label', type: 'text', full: true },
    ],
  },
  jobs: {
    label: 'Jobs', icon: 'fa-user-tie', primary: 'title', subtitle: (r) => (r.active ? 'Active' : 'Hidden'),
    fields: [
      { name: 'sort', label: 'Sort order', type: 'number' },
      { name: 'active', label: 'Active (visible on site)?', type: 'checkbox', default: true },
      { name: 'title', label: 'Job title', type: 'text', full: true },
      { name: 'body', label: 'Description', type: 'textarea', full: true },
    ],
  },
  posts: {
    label: 'Blog', icon: 'fa-newspaper', primary: 'title', subtitle: (r) => (r.published ? 'Published' : 'Draft'), thumb: 'cover',
    orderBy: 'created_at',
    fields: [
      { name: 'title', label: 'Title', type: 'text', full: true },
      { name: 'slug', label: 'Slug (url, e.g. my-first-post)', type: 'text' },
      { name: 'author', label: 'Author', type: 'text' },
      { name: 'excerpt', label: 'Excerpt (short summary)', type: 'textarea', full: true },
      { name: 'cover', label: 'Cover image URL', type: 'text', full: true },
      { name: 'body', label: 'Body (full article)', type: 'textarea', rows: 12, full: true },
      { name: 'published', label: 'Published?', type: 'checkbox' },
    ],
  },
}

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: 'fa-gauge' },
  { key: 'services', label: 'Services', icon: 'fa-briefcase' },
  { key: 'team', label: 'Team', icon: 'fa-users' },
  { key: 'testimonials', label: 'Testimonials', icon: 'fa-quote-right' },
  { key: 'stats', label: 'Stats', icon: 'fa-chart-simple' },
  { key: 'jobs', label: 'Jobs', icon: 'fa-user-tie' },
  { key: 'posts', label: 'Blog', icon: 'fa-newspaper' },
  { key: 'messages', label: 'Messages', icon: 'fa-inbox' },
  { key: 'applications', label: 'Applications', icon: 'fa-file-lines' },
  { key: 'logs', label: 'Logs', icon: 'fa-terminal' },
]

function Dashboard({ go }) {
  const [counts, setCounts] = useState({})
  useEffect(() => {
    const tables = ['services', 'team', 'testimonials', 'jobs', 'posts', 'messages']
    Promise.all(tables.map((t) => supabase.from(t).select('id', { count: 'exact', head: true })))
      .then((res) => {
        const o = {}
        tables.forEach((t, i) => { o[t] = res[i].count ?? 0 })
        setCounts(o)
      })
  }, [])
  const tiles = [
    { t: 'services', l: 'Services' }, { t: 'team', l: 'Team' }, { t: 'posts', l: 'Blog posts' }, { t: 'messages', l: 'Messages' },
  ]
  return (
    <>
      <div className="adm-stats">
        {tiles.map((x) => (
          <div className="adm-stat" key={x.t}><div className="n">{counts[x.t] ?? '—'}</div><div className="l">{x.l}</div></div>
        ))}
      </div>
      <div className="adm-card">
        <b style={{ color: '#fff' }}>Quick actions</b>
        <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
          <button className="ab ab-primary" onClick={() => go('posts')}><i className="fa-solid fa-plus"></i> New blog post</button>
          <button className="ab ab-ghost" onClick={() => go('messages')}><i className="fa-solid fa-inbox"></i> View messages</button>
          <button className="ab ab-ghost" onClick={() => go('services')}><i className="fa-solid fa-briefcase"></i> Edit services</button>
          <Link className="ab ab-ghost" to="/" target="_blank"><i className="fa-solid fa-up-right-from-square"></i> View site</Link>
        </div>
      </div>
    </>
  )
}

export default function AdminApp() {
  const { user, loading, signIn, signOut } = useAuth()
  const [tab, setTab] = useState('dashboard')
  const [toast, setToast] = useState('')
  const [unread, setUnread] = useState(0)
  const [appUnread, setAppUnread] = useState(0)

  function flash(msg) { setToast(msg); setTimeout(() => setToast(''), 2200) }

  useEffect(() => { if (user) log.event('Admin opened: ' + tab) }, [tab, user])

  // Not configured yet → show setup instructions
  if (!isSupabaseConfigured) {
    return (
      <div className="adm-login">
        <div className="box" style={{ maxWidth: 520 }}>
          <h1>Admin — setup needed</h1>
          <div className="adm-notice" style={{ marginTop: 16 }}>
            Connect Supabase to enable the admin panel:
            <ol style={{ margin: '10px 0 0', paddingLeft: 18 }}>
              <li>Create a free project at <b>supabase.com</b></li>
              <li>Run <code>supabase/schema.sql</code> in the SQL Editor</li>
              <li>Copy <code>.env.example</code> → <code>.env</code> and paste your URL + anon key</li>
              <li>Add an admin user (Authentication → Users → Add user)</li>
              <li>Restart <code>npm run dev</code></li>
            </ol>
          </div>
          <Link className="ab ab-ghost" to="/">← Back to site</Link>
        </div>
      </div>
    )
  }

  if (loading) return <div className="adm-login"><div className="spin" style={{ width: 42, height: 42, borderRadius: '50%', border: '3px solid rgba(99,102,241,.25)', borderTopColor: '#3b82f6', animation: 'spin .8s linear infinite' }} /></div>
  if (!user) return <Login onSignIn={signIn} />

  const cur = NAV.find((n) => n.key === tab)

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-brand"><span className="logo">U95</span> UA-95</div>
        <nav className="adm-nav">
          {NAV.map((n) => (
            <a key={n.key} className={tab === n.key ? 'active' : ''} onClick={() => setTab(n.key)}>
              <i className={`fa-solid ${n.icon}`}></i> {n.label}
              {n.key === 'messages' && unread > 0 && <span className="badge">{unread}</span>}
              {n.key === 'applications' && appUnread > 0 && <span className="badge">{appUnread}</span>}
            </a>
          ))}
        </nav>
        <div className="foot">
          <button className="ab ab-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={signOut}>
            <i className="fa-solid fa-right-from-bracket"></i> Sign out
          </button>
        </div>
      </aside>

      <main className="adm-main">
        <div className="adm-top">
          <h1>{cur?.label}</h1>
          <Link className="ab ab-ghost ab-sm" to="/" target="_blank"><i className="fa-solid fa-up-right-from-square"></i> View site</Link>
        </div>
        <div className="adm-body">
          {tab === 'dashboard' && <Dashboard go={setTab} />}
          {tab === 'messages' && <Messages onToast={flash} onCount={setUnread} />}
          {tab === 'applications' && <Applications onToast={flash} onCount={setAppUnread} />}
          {tab === 'logs' && <Logs onToast={flash} />}
          {SCHEMAS[tab] && (
            <CrudTable
              table={tab}
              fields={SCHEMAS[tab].fields}
              primary={SCHEMAS[tab].primary}
              subtitle={SCHEMAS[tab].subtitle}
              thumb={SCHEMAS[tab].thumb}
              orderBy={SCHEMAS[tab].orderBy || 'sort'}
              onToast={flash}
            />
          )}
        </div>
      </main>

      {toast && <div className="adm-toast">{toast}</div>}
    </div>
  )
}
