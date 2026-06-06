import { Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useTable } from '../lib/useTable.js'
import { IMG } from '../data/content.js'

export default function Blog() {
  const posts = [...useTable('posts', [], { orderBy: 'created_at' })].reverse()

  return (
    <>
      <Banner title="Blog & Insights" crumb="Blog" img={IMG.bannerProducts} />
      <section className="section">
        <div className="container">
          <SectionHead kicker="From the team" title="Ideas, engineering & insight" />
          {posts.length === 0 ? (
            <div className="center muted">No posts published yet — check back soon.</div>
          ) : (
            <div className="cards">
              {posts.map((p, i) => (
                <Reveal key={p.id ?? p.slug} className="icard" delay={i % 3} as={Link} to={`/blog/${p.slug}`}>
                  {p.cover && <img src={p.cover} alt="" loading="lazy" decoding="async" />}
                  <div className="body">
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
