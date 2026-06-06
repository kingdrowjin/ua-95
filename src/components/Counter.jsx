import { useEffect, useRef, useState } from 'react'
import { observe } from '../hooks/observer.js'

/** Counts up to `to` when scrolled into view. rAF-driven, eased, cheap. */
export default function Counter({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  const decimals = to % 1 !== 0

  useEffect(() => {
    if (!ref.current) return
    return observe(ref.current, () => {
      let start = null
      const step = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(eased * to)
        if (p < 1) requestAnimationFrame(step)
        else setVal(to)
      }
      requestAnimationFrame(step)
    })
  }, [to, duration])

  const text = decimals ? val.toFixed(1) : Math.floor(val).toLocaleString()
  return <span ref={ref}>{text}{suffix}</span>
}
