import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import Counter from '../components/Counter.jsx'
import Banner from '../components/Banner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { IconCard } from '../components/Cards.jsx'
import CTA from '../components/CTA.jsx'
import { useTable } from '../lib/useTable.js'
import { IMG, VALUES, TIMELINE, TEAM } from '../data/content.js'

const VISION = [
  { icon: 'fa-eye', title: 'Our Vision', text: 'To be the most reliable technology partner for organizations building mission-critical, data-driven systems.' },
  { icon: 'fa-bullseye', title: 'Our Mission', text: 'To engineer enterprise-grade software and analytics on rugged architectures that keep our clients always ON.' },
  { icon: 'fa-compass', title: 'Area of Focus', text: 'Enterprise applications, big-data analytics, system integration and IT outsourcing.' },
]

export default function Company() {
  const [open, setOpen] = useState(0)
  const team = useTable('team', TEAM)
  return (
    <>
      <Banner title="Our Company" crumb="Our Company" img={IMG.bannerCompany} />

      {/* About */}
      <section className="section" id="about_us">
        <div className="container split">
          <Reveal variant="left">
            <span className="kicker">About Us</span>
            <h2>We are predominantly a software systems integrator</h2>
            <p className="muted">Our USP is our exceptional technical strength — to build and deliver enterprise-grade, complex, large-scale systems around rugged and stable architectures.</p>
            <p className="muted">Though a focused company, UA-95 has evolved from a pure software services company into one with its own domain-specific solutions too. UA-95's accomplishments have contributed to the success of many a client.</p>
            <ul className="tick"><li>Engineering-first culture</li><li>Architecture that scales without surprises</li><li>Long-term partnerships over one-off projects</li></ul>
          </Reveal>
          <Reveal className="media" variant="right" delay={1}>
            <img src={IMG.companyAbout} alt="Team planning" loading="lazy" />
            <div className="badge-float"><span className="n"><Counter to={100} suffix="%" /></span><span className="l">Client-first<br />delivery</span></div>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="section alt" id="vision">
        <div className="container">
          <SectionHead kicker="Vision & Mission" title="Where we're headed, and why" />
          <div className="cards">
            {VISION.map((v, i) => <IconCard key={v.title} {...v} index={i} />)}
          </div>
        </div>
      </section>

      {/* Core values accordion */}
      <section className="section" id="core_values">
        <div className="container">
          <SectionHead kicker="Core Values" title="What we stand on" />
          <Reveal className="accordion">
            {VALUES.map((v, i) => (
              <div key={v.q} className={`item${open === i ? ' open' : ''}`}>
                <div className="q" onClick={() => setOpen(open === i ? -1 : i)}>
                  {v.q} <i className="fa-solid fa-plus"></i>
                </div>
                <div className="a"><p>{v.a}</p></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section alt" id="story">
        <div className="container">
          <SectionHead kicker="Success Stories" title="Our journey so far" />
          <Reveal className="timeline">
            {TIMELINE.map((t) => (
              <div className="t-item" key={t.title}>
                <div className="yr">{t.yr}</div>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="section" id="team">
        <div className="container">
          <SectionHead kicker="Management Team" title="The people behind UA-95" />
          <div className="team">
            {team.map((m, i) => (
              <Reveal key={m.id ?? m.name} className="member" delay={i}>
                <div className="ph">
                  <img src={m.img} alt="" loading="lazy" />
                  <div className="soc"><a href="#"><i className="fa-brands fa-linkedin-in"></i></a><a href="#"><i className="fa-brands fa-x-twitter"></i></a></div>
                </div>
                <div className="info"><h4>{m.name}</h4><small>{m.role}</small></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Want to work with us?" text="Let's talk about how UA-95 can help your business." label="Contact Us" />
    </>
  )
}
