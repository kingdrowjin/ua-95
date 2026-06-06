// Tiny, dependency-free form validation helpers.

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim())
export const isUrl = (v) => /^https?:\/\/.+\..+/.test(String(v || '').trim())
export const isPhone = (v) => /^[+0-9().\-\s]{7,20}$/.test(String(v || '').trim())

/**
 * Validate `values` against a `rules` map.
 * rules = { field: [ [testFn, 'message'], ... ] }
 * Returns an errors object { field: 'message' } (empty = valid).
 */
export function validate(values, rules) {
  const errors = {}
  for (const field in rules) {
    for (const [test, message] of rules[field]) {
      if (!test(values[field], values)) { errors[field] = message; break }
    }
  }
  return errors
}

export const required = (v) => String(v ?? '').trim().length > 0
export const minLen = (n) => (v) => String(v ?? '').trim().length >= n
export const optional = (test) => (v) => !String(v ?? '').trim() || test(v)
