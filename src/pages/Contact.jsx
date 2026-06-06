import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import Banner from '../components/Banner.jsx'
import { supabase } from '../lib/supabase.js'
import { log } from '../lib/logger.js'
import { validate, required, isEmail, minLen } from '../lib/validate.js'
import { IMG } from '../data/content.js'

const RULES = {
  name: [[required, 'Please enter your name']],
  email: [[required, 'Email is required'], [isEmail, 'Enter a valid email']],
  message: [[required, 'Please write a message'], [minLen(10), 'At least 10 characters']],
}

const INFO = [
  { icon: 'fa-location-dot', h: 'The Office', body: <>Your Street Address,<br />Your City, Your Country</> },
  { icon: 'fa-phone', h: 'Phone', body: '+1 (000) 000-0000' },
  { icon: 'fa-envelope', h: 'Email', body: <a href="mailto:contact@ua95.qzz.io">contact@ua95.qzz.io</a> },
  { icon: 'fa-clock', h: 'Business Hours', body: <>Mon – Fri: 9am to 6pm<br />Sat &amp; Sun: Closed</> },
]

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const err = (k) => errors[k] ? <p className="field-err"><i className="fa-solid fa-circle-exclamation"></i> {errors[k]}</p> : null
  const cls = (k) => errors[k] ? 'bad' : ''

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const errs = validate(values, RULES)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = document.querySelector('.bad')
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    log.event('Contact form submitted', { email: values.email, subject: values.subject })
    if (supabase) {
      setBusy(true)
      const { error } = await supabase.from('messages').insert(values)
      setBusy(false)
      if (error) { log.error('Contact submit failed: ' + error.message); setError('Could not send right now. Please email us at contact@ua95.qzz.io'); return }
    }
    log.info('Contact message saved')
    setSent(true)
    setValues({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <Banner title="Contact Us" crumb="Contact" img={IMG.bannerContact} />

      <section className="section">
        <div className="container contact-grid">
          <Reveal variant="left">
            <span className="kicker">Get in Touch</span>
            <h2>Think we can help you?</h2>
            <p className="muted">Please write to us and we'll get back to you within 24 hours.</p>
            <div className="info-card" style={{ marginTop: 24 }}>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="field"><label>Name <span className="req">*</span></label><input className={cls('name')} value={values.name} onChange={set('name')} placeholder="Your name" />{err('name')}</div>
                  <div className="field"><label>Email <span className="req">*</span></label><input className={cls('email')} value={values.email} onChange={set('email')} placeholder="you@example.com" />{err('email')}</div>
                </div>
                <div className="field"><label>Subject</label><input value={values.subject} onChange={set('subject')} placeholder="How can we help?" /></div>
                <div className="field"><label>Message <span className="req">*</span></label><textarea className={cls('message')} rows="5" value={values.message} onChange={set('message')} placeholder="Tell us about your project..."></textarea>{err('message')}</div>
                <p style={{ marginTop: 20 }}><button type="submit" className="btn btn-primary btn-lg" disabled={busy}>{busy ? 'Sending…' : <>Send Message <i className="fa-solid fa-paper-plane"></i></>}</button></p>
                {sent && <p className="form-note ok"><i className="fa-solid fa-circle-check"></i> Thanks! Your message has been sent — we'll get back to you within 24 hours.</p>}
                {error && <p className="form-note err"><i className="fa-solid fa-triangle-exclamation"></i> {error}</p>}
              </form>
            </div>
          </Reveal>

          <Reveal variant="right" delay={1}>
            {INFO.map((it) => (
              <div className="info-row" key={it.h}>
                <div className="ic"><i className={`fa-solid ${it.icon}`}></i></div>
                <div><h4>{it.h}</h4><p>{it.body}</p></div>
              </div>
            ))}
            <div className="social" style={{ margin: '8px 0 22px' }}>
              <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#"><i className="fa-brands fa-github"></i></a>
              <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            </div>
            <iframe title="map" src="https://www.openstreetmap.org/export/embed.html?bbox=-0.16%2C51.49%2C-0.10%2C51.52&amp;layer=mapnik"
              style={{ width: '100%', height: 220, border: 0, borderRadius: 16 }} loading="lazy"></iframe>
          </Reveal>
        </div>
      </section>
    </>
  )
}
