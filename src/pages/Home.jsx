import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Counter from '../components/Counter.jsx'
import Marquee from '../components/Marquee.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CTA from '../components/CTA.jsx'
import { ImageCard, FeatCard } from '../components/Cards.jsx'
import { useTable } from '../lib/useTable.js'
import { IMG, STATS, FEATURES, SERVICE_CARDS, TESTIMONIALS, PARTNERS } from '../data/content.js'

const AVATARS = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/76.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
]

export default function Home() {
  const services = useTable('services', SERVICE_CARDS, { filter: { grp: 'home' } })
  const stats = useTable('stats', STATS)
  const testimonials = useTable('testimonials', TESTIMONIALS)
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"><img src={IMG.heroBg} alt="" fetchpriority="high" /></div>
        <span className="blob b1"></span><span className="blob b2"></span>
        <div className="container">
          <Reveal variant="left">
            <span className="hero-badge"><span className="dot"></span> Software Systems Integrator · Since day one</span>
            <h1>Enterprise software,<br /><span className="grad">engineered reliable.</span></h1>
            <p className="sub">We build and deliver enterprise-grade, large-scale systems around rugged, stable architectures — so your business stays <strong style={{ color: '#fff' }}>always ON</strong>, from anywhere, anytime.</p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary btn-lg">Explore Services <i className="fa-solid fa-arrow-right"></i></Link>
              <Link to="/contact" className="btn btn-glass btn-lg">Book a Call</Link>
            </div>
            <div className="hero-trust">
              <div className="avs">{AVATARS.map((a) => <img key={a} src={a} alt="" loading="lazy" />)}</div>
              <span>Trusted by <strong>20+ teams</strong> &nbsp;·&nbsp; <span style={{ color: '#fbbf24' }}>★★★★★</span> 4.9/5</span>
            </div>
          </Reveal>

          <Reveal className="hero-bento" variant="right" delay={1}>
            <div className="glass img-tile tall" data-tilt><img src={IMG.heroDash} alt="Analytics dashboard" loading="lazy" /></div>
            <div className="glass stat-tile"><span className="n"><Counter to={50} suffix="+" /></span><span className="l">Projects delivered</span></div>
            <div className="glass img-tile" data-tilt><img src={IMG.heroTeam} alt="Team" loading="lazy" /></div>
            <div className="glass stat-tile" style={{ background: 'linear-gradient(120deg,#0ea5e9,#22d3ee)' }}><span className="n"><Counter to={24} suffix="/7" /></span><span className="l">Support coverage</span></div>
            <div className="glass img-tile" data-tilt><img src={IMG.heroTech} alt="Tech" loading="lazy" /></div>
          </Reveal>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="trust-strip">
        <p>Built on best-in-class platforms</p>
        <Marquee items={PARTNERS} />
      </div>

      {/* FEATURES */}
      <section className="section">
        <div className="container">
          <SectionHead kicker="Why UA-95" title="Strength you can build a business on"
            lead="Our USP is exceptional technical strength — complex, large-scale systems on rugged architectures." />
          <div className="feat-grid">
            {FEATURES.map((f, i) => <FeatCard key={f.title} {...f} index={i} />)}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section alt">
        <div className="container split">
          <Reveal variant="left">
            <span className="kicker">Who We Are</span>
            <h2>A software systems integrator built on engineering</h2>
            <p className="muted">Though a focused company, UA-95 has evolved from pure software services into a partner with its own domain-specific solutions. Our accomplishments have contributed to the success of many a client.</p>
            <ul className="tick">
              <li>Enterprise application engineering &amp; modernization</li>
              <li>Big-data integration, governance &amp; visualization</li>
              <li>Open-source platform expertise</li>
              <li>Dedicated IT outsourcing &amp; managed services</li>
            </ul>
            <p style={{ marginTop: 28 }}><Link to="/company" className="btn btn-outline">More About Us <i className="fa-solid fa-arrow-right"></i></Link></p>
          </Reveal>
          <Reveal className="media" variant="right" delay={1}>
            <img src={IMG.about} alt="UA-95 team" loading="lazy" />
            <div className="badge-float"><span className="n"><Counter to={15} suffix="+" /></span><span className="l">Engineers<br />at your service</span></div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <SectionHead kicker="What We Do" title="Services that move you forward"
            lead="From custom builds to big-data analytics and enterprise mobility — the full delivery lifecycle." />
          <div className="cards">
            {services.map((s, i) => <ImageCard key={s.id ?? s.title} {...s} index={i} />)}
          </div>
          <p className="center" style={{ marginTop: 44 }}><Link to="/services" className="btn btn-primary">View All Services <i className="fa-solid fa-arrow-right"></i></Link></p>
        </div>
      </section>

      {/* STATS */}
      <section className="section--tight dark">
        <div className="container stats">
          {stats.map((s, i) => (
            <Reveal key={s.id ?? s.label} delay={i}>
              <div className="num"><Counter to={s.to ?? s.value} suffix={s.suffix} /></div>
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section alt">
        <div className="container">
          <SectionHead kicker="Client Voices" title="Teams that trust UA-95" />
          <div className="tgrid">
            {testimonials.map((t, i) => (
              <Reveal key={t.id ?? t.name} className="tcard" delay={i}>
                <div className="stars">★★★★★</div>
                <p>“{t.quote}”</p>
                <div className="who">
                  <img src={t.img} alt="" loading="lazy" />
                  <div><h4>{t.name}</h4><small>{t.role}</small></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Ready to build something reliable?" text="Tell us about your project and we'll get back to you within 24 hours." />
    </>
  )
}
