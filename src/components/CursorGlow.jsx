import { useEffect, useRef } from 'react'

/** Cursor-following glow + magnetic buttons + tilt. Desktop (hover) only.
 *  One window mousemove listener, rAF-throttled → cheap. */
export default function CursorGlow() {
  const glow = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover:hover)').matches) return
    const el = glow.current
    let raf = 0, x = 0, y = 0

    const onMove = (e) => {
      x = e.clientX; y = e.clientY
      // glow follows
      if (el) {
        el.classList.add('on')
        if (!raf) raf = requestAnimationFrame(() => {
          el.style.left = x + 'px'; el.style.top = y + 'px'; raf = 0
        })
      }
      // magnetic button under cursor
      const btn = e.target.closest && e.target.closest('.btn')
      if (btn) {
        const r = btn.getBoundingClientRect()
        btn.style.transform = `translate(${(x - r.left - r.width / 2) * 0.22}px,${(y - r.top - r.height / 2) * 0.28}px)`
        btn.dataset.mag = '1'
      }
      // tilt card under cursor
      const tilt = e.target.closest && e.target.closest('[data-tilt]')
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const px = (x - r.left) / r.width - 0.5
        const py = (y - r.top) / r.height - 0.5
        tilt.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`
        tilt.dataset.tilted = '1'
      }
    }
    const onOut = (e) => {
      const t = e.target
      if (t.dataset && t.dataset.mag) { t.style.transform = ''; delete t.dataset.mag }
      if (t.dataset && t.dataset.tilted) { t.style.transform = ''; delete t.dataset.tilted }
    }
    const onLeave = () => el && el.classList.remove('on')

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseout', onOut, true)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseout', onOut, true)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div id="glow" ref={glow}></div>
}
