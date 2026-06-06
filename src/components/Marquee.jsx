/** Infinite logo marquee. Items are duplicated for a seamless CSS loop. */
export default function Marquee({ items }) {
  const loop = [...items, ...items]
  return (
    <div className="marquee">
      <div className="track">
        {loop.map((it, i) => (
          <span key={i}>{it}</span>
        ))}
      </div>
    </div>
  )
}
