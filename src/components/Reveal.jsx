import { useEffect, useRef, useState } from 'react'
import { observe } from '../hooks/observer.js'

/**
 * Lightweight scroll-reveal. Uses the shared observer + a CSS class swap.
 * Only opacity/transform animate → GPU-composited, ~0 layout cost.
 *
 * props: as (tag), variant ('up'|'left'|'right'|'zoom'), delay (1..5), className, ...rest
 */
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    return observe(ref.current, () => setShown(true))
  }, [])

  const variantCls = variant === 'left' ? 'left' : variant === 'right' ? 'right' : variant === 'zoom' ? 'zoom' : ''
  const delayCls = delay ? `d${delay}` : ''
  const cls = ['reveal', variantCls, delayCls, shown ? 'in' : '', className].filter(Boolean).join(' ')

  return (
    <Tag ref={ref} className={cls} {...rest}>
      {children}
    </Tag>
  )
}
