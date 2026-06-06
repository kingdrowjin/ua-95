import { useState } from 'react'

export default function Login({ onSignIn }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setErr(''); setBusy(true)
    const { error } = await onSignIn(email, password)
    setBusy(false)
    if (error) setErr(error.message)
  }

  return (
    <div className="adm-login">
      <form className="box" onSubmit={submit}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <span className="logo" style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(120deg,#3b82f6,#8b5cf6)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'Sora', fontWeight: 800, fontSize: '.85rem' }}>U95</span>
          <div><h1>Admin Login</h1><div className="adm-muted" style={{ fontSize: '.85rem' }}>UA-95 control panel</div></div>
        </div>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <div className="err">{err}</div>}
        <button className="ab ab-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
      </form>
    </div>
  )
}
