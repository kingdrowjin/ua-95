import { useEffect, useState } from 'react'

export default function Preloader() {
  const [hide, setHide] = useState(false)
  useEffect(() => {
    const done = () => setTimeout(() => setHide(true), 400)
    if (document.readyState === 'complete') done()
    else {
      window.addEventListener('load', done)
      return () => window.removeEventListener('load', done)
    }
  }, [])
  return (
    <div id="preloader" className={hide ? 'hide' : ''}>
      <div className="pre-logo">U95</div>
    </div>
  )
}
