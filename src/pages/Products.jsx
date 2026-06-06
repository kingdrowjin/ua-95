import Reveal from '../components/Reveal.jsx'
import Banner from '../components/Banner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CTA from '../components/CTA.jsx'
import { IMG } from '../data/content.js'

const PRODUCTS = [
  { id: 'pentaho', name: 'Pentaho', title: 'Data Integration & Business Analytics', img: IMG.prodPentaho,
    text: 'A complete platform for data integration, OLAP, reporting and dashboards. We use Pentaho to build end-to-end analytics pipelines — from ETL to insight.',
    points: ['ETL & data integration', 'Interactive dashboards & reporting', 'OLAP & ad-hoc analysis'],
    href: 'https://www.hitachivantara.com/en-us/products/pentaho-platform' },
  { id: 'elastic', name: 'Elastic', title: 'Search, Observability & Security', img: IMG.prodElastic, flip: true,
    text: 'The Elastic Stack (Elasticsearch, Kibana, Beats, Logstash) powers fast search, real-time log analytics and observability at scale.',
    points: ['Full-text & vector search', 'Real-time log & metrics analytics', 'Observability & SIEM'],
    href: 'https://www.elastic.co/' },
  { id: 'enterprise', name: 'EnterpriseDB', title: 'Enterprise PostgreSQL', img: IMG.prodEdb,
    text: 'EDB delivers enterprise-grade PostgreSQL with high availability, security and Oracle compatibility — a rock-solid foundation for mission-critical data.',
    points: ['Enterprise PostgreSQL support', 'High availability & DR', 'Migration from legacy databases'],
    href: 'https://www.enterprisedb.com/' },
  { id: 'mariadb', name: 'MariaDB', title: 'Open-Source Relational Database', img: IMG.prodMaria, flip: true,
    text: 'MariaDB combines the familiarity of MySQL with modern performance, scalability and analytical capabilities for transactional and hybrid workloads.',
    points: ['High-performance OLTP', 'Scalable & cloud-ready', 'Drop-in MySQL compatibility'],
    href: 'https://mariadb.com/' },
]

export default function Products() {
  return (
    <>
      <Banner title="Products & Partners" crumb="Products" img={IMG.bannerProducts} />

      <section className="section">
        <div className="container">
          <SectionHead kicker="Technology Partners" title="Enterprise platforms we deliver"
            lead="We implement, integrate and support best-in-class data & analytics platforms." />

          {PRODUCTS.map((p, i) => {
            const media = <div className="media"><img src={p.img} alt={p.name} loading="lazy" /></div>
            const body = (
              <div>
                <span className="kicker">{p.name}</span>
                <h2>{p.title}</h2>
                <p className="muted">{p.text}</p>
                <ul className="tick">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <p style={{ marginTop: 22 }}>
                  <a href={p.href} className="btn btn-outline" target="_blank" rel="noopener">
                    Learn more <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </p>
              </div>
            )
            return (
              <Reveal key={p.id} className="split" id={p.id}
                style={{ marginBottom: i < PRODUCTS.length - 1 ? 70 : 0 }}>
                {p.flip ? <>{media}{body}</> : <>{body}{media}</>}
              </Reveal>
            )
          })}
        </div>
      </section>

      <CTA title="Need a platform implemented or supported?" text="We'll help you choose, deploy and run the right stack." label="Talk to an Expert" />
    </>
  )
}
