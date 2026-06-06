import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'
import { log } from './logger.js'

/** Tracks the current Supabase auth session for the admin panel. */
export function useAuth() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s)
      log.auth('Auth event: ' + event, { user: s?.user?.email })
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return {
    session,
    loading,
    user: session?.user ?? null,
    async signIn(email, password) {
      const res = await supabase.auth.signInWithPassword({ email, password })
      if (res.error) log.auth('Login failed: ' + res.error.message, { email }, 'warn')
      else log.auth('Admin signed in', { email })
      return res
    },
    signOut() {
      log.auth('Admin signed out')
      return supabase.auth.signOut()
    },
  }
}
