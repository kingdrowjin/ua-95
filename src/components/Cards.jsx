import Reveal from './Reveal.jsx'

const dly = (i) => (i % 3) // stagger within a 3-col row

/** Image-backed service card (hover zoom + reveal text). */
export function ImageCard({ img, icon, title, text, brand, id, index = 0 }) {
  return (
    <Reveal className="icard" delay={dly(index)} id={id}>
      <img src={img} alt="" loading="lazy" decoding="async" />
      <div className="body">
        <div className="ic"><i className={`${brand ? 'fa-brands' : 'fa-solid'} ${icon}`}></i></div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </Reveal>
  )
}

/** Flat icon card. */
export function IconCard({ icon, title, text, brand, id, index = 0 }) {
  return (
    <Reveal className="card" delay={dly(index)} id={id}>
      <div className="ic"><i className={`${brand ? 'fa-brands' : 'fa-solid'} ${icon}`}></i></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </Reveal>
  )
}

/** Big gradient feature card. */
export function FeatCard({ icon, title, text, index = 0 }) {
  return (
    <Reveal className="feat" delay={dly(index)}>
      <div className="ic"><i className={`fa-solid ${icon}`}></i></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </Reveal>
  )
}
