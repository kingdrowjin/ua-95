import Reveal from './Reveal.jsx'

export default function SectionHead({ kicker, title, lead }) {
  return (
    <Reveal className="head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {lead && <p className="lead" style={{ marginInline: 'auto' }}>{lead}</p>}
    </Reveal>
  )
}
