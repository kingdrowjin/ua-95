import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { IMG } from '../data/content.js'

export default function CTA({ title, text, label = 'Get in Touch', to = '/contact' }) {
  return (
    <section className="cta">
      <div className="bg"><img src={IMG.ctaBg} alt="" loading="lazy" decoding="async" /></div>
      <Reveal className="container" variant="zoom">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to={to} className="btn btn-primary btn-lg">{label} <i className="fa-solid fa-arrow-right"></i></Link>
      </Reveal>
    </section>
  )
}
