import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import Reveal from '../components/Reveal.jsx'
import { supabase } from '../lib/supabase.js'
import { log } from '../lib/logger.js'
import { useTable } from '../lib/useTable.js'
import { validate, required, isEmail, isPhone, isUrl, optional } from '../lib/validate.js'
import { IMG, JOBS } from '../data/content.js'

const RULES = {
  name: [[required, 'Please enter your name']],
  email: [[required, 'Email is required'], [isEmail, 'Enter a valid email']],
  phone: [[required, 'Phone is required'], [isPhone, 'Enter a valid phone number']],
  position: [[required, 'Please choose a position']],
  portfolio: [[optional(isUrl), 'Enter a valid link (https://…)']],
  cover: [[required, 'Tell us a bit about yourself'], [(v) => String(v).trim().length >= 20, 'At least 20 characters']],
}

const MAX_MB = 5
const OK_EXT = ['pdf', 'doc', 'docx']

export default function Apply() {
  const [params] = useSearchParams()
  const jobs = useTable('jobs', JOBS, { filter: { active: true } })
  const fileRef = useRef(null)
  const [values, setValues] = useState({
    name: '', email: '', phone: '', position: params.get('role') || '', portfolio: '', cover: '',
  })
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [serverErr, setServerErr] = useState('')

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  function pickFile(e) {
    const f = e.target.files?.[0] || null
    setErrors((er) => ({ ...er, resume: undefined }))
    if (!f) { setFile(null); return }
    const ext = f.name.split('.').pop().toLowerCase()
    if (!OK_EXT.includes(ext)) { setFile(null); setErrors((er) => ({ ...er, resume: 'Only PDF, DOC or DOCX files' })); e.target.value = ''; return }
    if (f.size > MAX_MB * 1024 * 1024) { setFile(null); setErrors((er) => ({ ...er, resume: `File must be under ${MAX_MB} MB` })); e.target.value = ''; return }
    setFile(f)
  }

  async function onSubmit(e) {
    e.preventDefault()
    setServerErr('')
    const errs = validate(values, RULES)
    if (!file) errs.resume = 'Please attach your resume (PDF/DOC)'
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = document.querySelector('.bad')
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    log.event('Job application submitted', { position: values.position, email: values.email })
    setStatus('sending')

    let resume_path = null
    if (supabase && file) {
      const ext = file.name.split('.').pop().toLowerCase()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
      const { error: upErr } = await supabase.storage.from('resumes').upload(path, file, { contentType: file.type })
      if (upErr) {
        log.error('Resume upload failed: ' + upErr.message)
        setStatus('error'); setServerErr('Could not upload your resume. Please try a smaller PDF or email us at contact@ua95.qzz.io')
        return
      }
      resume_path = path
    }

    if (supabase) {
      const { error } = await supabase.from('applications').insert({ ...values, resume: file?.name || null, resume_path })
      if (error) {
        log.error('Application insert failed: ' + error.message)
        setStatus('error'); setServerErr('Could not submit right now. Please email your application to contact@ua95.qzz.io')
        return
      }
    }
    log.info('Application saved', { position: values.position })
    setStatus('sent')
  }

  const err = (k) => errors[k] ? <p className="field-err"><i className="fa-solid fa-circle-exclamation"></i> {errors[k]}</p> : null
  const cls = (k) => errors[k] ? 'bad' : ''

  if (status === 'sent') {
    return (
      <>
        <Banner title="Application Received" crumb="Career / Apply" img={IMG.bannerCareer} />
        <section className="section center">
          <Reveal className="container" variant="zoom">
            <div style={{ fontSize: '3rem', color: '#10b981', marginBottom: 10 }}><i className="fa-solid fa-circle-check"></i></div>
            <h2>Thanks, {values.name.split(' ')[0] || 'there'}! 🎉</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              Your application for <strong>{values.position}</strong> has been received. Our team will review it and get back to you soon.
            </p>
            <p style={{ marginTop: 24 }}><Link to="/career" className="btn btn-outline">← Back to Careers</Link></p>
          </Reveal>
        </section>
      </>
    )
  }

  return (
    <>
      <Banner title="Apply for a Role" crumb="Career / Apply" img={IMG.bannerCareer} />
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <Reveal>
            <span className="kicker">Job Application</span>
            <h2 style={{ marginBottom: 6 }}>Tell us about you</h2>
            <p className="muted">Fields marked <span className="req">*</span> are required.</p>

            <div className="info-card" style={{ marginTop: 22 }}>
              <form onSubmit={onSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="field">
                    <label>Full name <span className="req">*</span></label>
                    <input className={cls('name')} value={values.name} onChange={set('name')} placeholder="Your full name" />
                    {err('name')}
                  </div>
                  <div className="field">
                    <label>Email <span className="req">*</span></label>
                    <input className={cls('email')} value={values.email} onChange={set('email')} placeholder="you@example.com" />
                    {err('email')}
                  </div>
                  <div className="field">
                    <label>Phone <span className="req">*</span></label>
                    <input className={cls('phone')} value={values.phone} onChange={set('phone')} placeholder="+1 …" />
                    {err('phone')}
                  </div>
                  <div className="field">
                    <label>Position <span className="req">*</span></label>
                    <select className={cls('position')} value={values.position} onChange={set('position')}
                      style={{ width: '100%', padding: '14px 16px', border: '1px solid var(--line-d)', borderRadius: 12, font: 'inherit', background: '#fbfcff' }}>
                      <option value="">Select a role…</option>
                      {jobs.map((j) => <option key={j.id ?? j.title} value={j.title}>{j.title}</option>)}
                      <option value="Other / Open application">Other / Open application</option>
                    </select>
                    {err('position')}
                  </div>
                </div>

                {/* Resume file upload */}
                <div className="field">
                  <label>Resume / CV <span className="req">*</span></label>
                  <div className={`filedrop ${cls('resume')} ${file ? 'has' : ''}`} onClick={() => fileRef.current?.click()}>
                    <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={pickFile} hidden />
                    {file ? (
                      <span><i className="fa-solid fa-file-circle-check"></i> {file.name} <small>({(file.size / 1024 / 1024).toFixed(2)} MB)</small></span>
                    ) : (
                      <span><i className="fa-solid fa-cloud-arrow-up"></i> Click to upload — PDF, DOC or DOCX, max {MAX_MB} MB</span>
                    )}
                  </div>
                  {err('resume') || <p className="muted" style={{ fontSize: '.8rem', marginTop: 5 }}><i className="fa-solid fa-shield-halved"></i> Your file is stored privately and auto-deleted after 24 hours.</p>}
                </div>

                <div className="field">
                  <label>Portfolio / GitHub (optional)</label>
                  <input className={cls('portfolio')} value={values.portfolio} onChange={set('portfolio')} placeholder="https://github.com/…" />
                  {err('portfolio')}
                </div>

                <div className="field">
                  <label>Cover note <span className="req">*</span></label>
                  <textarea className={cls('cover')} rows="5" value={values.cover} onChange={set('cover')} placeholder="Why are you a great fit? What do you want to work on?" />
                  {err('cover')}
                </div>

                <p style={{ marginTop: 18 }}>
                  <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Submitting…' : <>Submit Application <i className="fa-solid fa-paper-plane"></i></>}
                  </button>
                </p>
                {serverErr && <p className="form-note err"><i className="fa-solid fa-triangle-exclamation"></i> {serverErr}</p>}
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
