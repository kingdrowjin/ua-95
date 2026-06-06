// A single shared IntersectionObserver for the whole app.
// One observer for N elements is far cheaper than one-per-element.

const callbacks = new WeakMap()

let observer = null
function getObserver() {
  if (observer || typeof window === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = callbacks.get(entry.target)
          if (cb) cb()
          observer.unobserve(entry.target) // fire once
          callbacks.delete(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  )
  return observer
}

export function observe(el, cb) {
  const ob = getObserver()
  if (!ob) { cb(); return () => {} }       // SSR / no-IO fallback: reveal immediately
  callbacks.set(el, cb)
  ob.observe(el)
  return () => { ob.unobserve(el); callbacks.delete(el) }
}
