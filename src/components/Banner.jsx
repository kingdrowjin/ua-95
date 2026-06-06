/** Inner-page hero banner with background image. */
export default function Banner({ title, crumb, img }) {
  return (
    <section className="banner">
      <div className="bg"><img src={img} alt="" decoding="async" /></div>
      <div className="container">
        <h1>{title}</h1>
        <div className="crumbs"><a href="/">Home</a> / {crumb}</div>
      </div>
    </section>
  )
}
