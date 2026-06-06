import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { trackQuery } from './logger.js'

/**
 * Read a table from Supabase, ordered by `orderBy`.
 * If Supabase isn't configured (or the query errors / returns nothing),
 * the provided static `fallback` is used so the public site never breaks.
 */
export function useTable(table, fallback = [], { orderBy = 'sort', filter } = {}) {
  const [data, setData] = useState(fallback)

  useEffect(() => {
    if (!supabase) return
    let active = true
    let q = supabase.from(table).select('*')
    if (filter) q = q.match(filter)
    q = q.order(orderBy, { ascending: true })
    trackQuery(`select ${table}`, q).then(({ data: rows, error }) => {
      if (active && !error && rows && rows.length) setData(rows)
    })
    return () => { active = false }
  }, [table, orderBy, JSON.stringify(filter)])

  return data
}
