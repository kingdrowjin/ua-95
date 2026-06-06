import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Banner from '../components/Banner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { FeatCard } from '../components/Cards.jsx'
import CTA from '../components/CTA.jsx'
import { useTable } from '../lib/useTable.js'
import { IMG, JOBS } from '../data/content.js'

const PERKS = [
  { icon: 'fa-laptop-house', title: 'Remote Friendly', text: "Work where you're most productive, with flexible hours." },
  { icon: 'fa-graduation-cap', title: 'Learning Budget', text: 'Courses, certifications and conferences — we invest in your growth.' },
  { icon: 'fa-people-group', title: 'Strong Team', text: 'Learn from experienced engineers who care about doing things right.' },
]

export default function Career() {
  const [open, setOpen] = useState(0)
  const jobs = useTable('jobs', JOBS, { filter: { active: true } })
  return (
    <>
      <Banner title="Career" crumb="Career" img={IMG.bannerCareer} />

      <section className="section">
        <div className="container split">
          <Reveal variant="left">
            <span className="kicker">Join Us</span>
            <h2>Build reliable software with us</h2>
            <p className="muted">At UA-95 we hire for curiosity and craft. You'll work on enterprise-grade systems, learn from strong engineers, and own real impact from day one.</p>
            <ul className="tick"><li>Engineering-first culture</li><li>Mentorship &amp; continuous learning</li><li>Flexible, remote-friendly work</li><li>Real responsibility, real growth</li></ul>
          </Reveal>
          <Reveal className="media" variant="right" delay={1}>
            <img src={IMG.careerTeam} alt="Team" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Openings */}
      <section className="section alt">
        <div className="container">
          <SectionHead kicker="Open Positions" title="Current openings" />
          <Reveal className="accordion">
            {jobs.map((j, i) => (
              <div key={j.id ?? j.title} className={`item${open === i ? ' open' : ''}`} id={typeof j.id === 'string' ? j.id : undefined}>
                <div className="q" onClick={() => setOpen(open === i ? -1 : i)}>
                  {j.title} <i className="fa-solid fa-plus"></i>
                </div>
                <div className="a">
                  <p>{j.body ?? j.text}</p>
                  <p style={{ marginTop: 12 }}><Link to={`/apply?role=${encodeURIComponent(j.title)}`} className="btn btn-outline" style={{ padding: '9px 20px', fontSize: '.85rem' }}>Apply for this role <i className="fa-solid fa-arrow-right"></i></Link></p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Perks */}
      <section className="section">
        <div className="container">
          <SectionHead kicker="Why UA-95" title="Perks & culture" />
          <div className="feat-grid">
            {PERKS.map((p, i) => <FeatCard key={p.title} {...p} index={i} />)}
          </div>
        </div>
      </section>

      <CTA title="Don't see your role?" text="We're always looking for great people. Send us your resume anyway." label="Send Your Resume" to="/apply" />
    </>
  )
}
