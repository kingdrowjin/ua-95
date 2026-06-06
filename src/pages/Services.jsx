import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Banner from '../components/Banner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { ImageCard, IconCard } from '../components/Cards.jsx'
import CTA from '../components/CTA.jsx'
import { useTable } from '../lib/useTable.js'
import { IMG, ENTERPRISE_SERVICES, DATA_SERVICES, PLANS } from '../data/content.js'

export default function Services() {
  const enterprise = useTable('services', ENTERPRISE_SERVICES, { filter: { grp: 'enterprise' } })
  const dataSvc = useTable('services', DATA_SERVICES, { filter: { grp: 'data' } })
  return (
    <>
      <Banner title="Services" crumb="Services" img={IMG.bannerServices} />

      {/* Enterprise Applications */}
      <section className="section" id="enterprise_application">
        <div className="container">
          <SectionHead kicker="Enterprise Applications" title="Software engineered to scale"
            lead="We design, build, manage and modernize the applications that run your business." />
          <div className="cards">
            {enterprise.map((s, i) => <ImageCard key={s.id ?? s.title} {...s} index={i} />)}
          </div>
        </div>
      </section>

      {/* Big Data */}
      <section className="section alt" id="big_data">
        <div className="container">
          <SectionHead kicker="Big Data Analytics" title="Impact-ready analytics"
            lead="Empower your business decisions with the full analytics lifecycle." />
          <div className="cards">
            {dataSvc.map((s, i) => <IconCard key={s.id ?? s.title} {...s} index={i} />)}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="section">
        <div className="container">
          <SectionHead kicker="How We Work" title="Flexible engagement models"
            lead="Choose the partnership model that fits your goals." />
          <div className="eng">
            {PLANS.map((p, i) => (
              <Reveal key={p.title} className={`plan${p.featured ? ' featured' : ''}`} delay={i}>
                <span className="tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <Link to="/contact" className={`btn ${p.featured ? 'btn-primary' : 'btn-outline'}`}>Enquire</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Have a project in mind?" text="Tell us your requirements and we'll propose the right approach." label="Start a Conversation" />
    </>
  )
}
