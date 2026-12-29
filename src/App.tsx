import { useEffect, useState, type FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Promote } from './TikoraPromote'
import { supabase, isSupabaseConfigured } from './lib/supabase'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [username, setUsername] = useState('')
  const [referralCode, setReferralCode] = useState(new URLSearchParams(window.location.search).get('ref')?.toUpperCase() ?? '')
  const [isSignup, setIsSignup] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    void supabase.auth.getSession().then(({ data, error: authError }) => {
      if (authError) setError(authError.message)
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
      setLoading(false)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    let active = true
    if (!session || !supabase) { setIsAdmin(false); return }
    void supabase.rpc('is_tikora_admin').then(({ data, error: rpcError }) => {
      if (!active) return
      setIsAdmin(!rpcError && data === true)
    })
    return () => { active = false }
  }, [session?.user.id])

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) return
    setError('')
    setBusy(true)
    try {
      const result = isSignup
        ? await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: { data: {
              display_name: displayName.trim(),
              username: username.trim(),
              promote_referral_code: referralCode.trim().toUpperCase() || undefined,
            } },
          })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (result.error) throw result.error
      if (isSignup && !result.data.session) {
        setError('Check your email to confirm your account, then sign in here.')
      } else if (result.data.session) setSession(result.data.session)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Authentication failed.')
    } finally { setBusy(false) }
  }

  async function signOut() {
    if (!supabase) return
    const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' })
    if (signOutError) setError(signOutError.message)
  }

  if (!isSupabaseConfigured) return <main className="auth-shell"><section className="auth-card"><h1>TIKORA PROMOTE</h1><p>Configure the shared TIKORA Supabase URL and publishable key to continue.</p></section></main>
  if (loading) return <main className="auth-shell"><section className="auth-card">Loading your TIKORA account…</section></main>
  if (!session) return <main className="auth-shell"><section className="auth-card">
    <span className="eyebrow">CREATOR GROWTH NETWORK</span><h1>TIKORA PROMOTE</h1>
    <p>Sign in with your existing TIKORA account. No second identity or external social password is required.</p>
    <form onSubmit={authenticate} className="auth-form">
      {isSignup && <><label>Display name<input required value={displayName} onChange={e=>setDisplayName(e.target.value)} /></label><label>TIKORA username<input required value={username} onChange={e=>setUsername(e.target.value)} /></label><label>Referral code (optional)<input value={referralCode} onChange={e=>setReferralCode(e.target.value.toUpperCase())} maxLength={16} /></label></>}
      <label>Email<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} /></label>
      <label>Password<input type="password" required minLength={8} autoComplete={isSignup?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} /></label>
      <button disabled={busy || (isSignup && (!displayName.trim() || !username.trim()))}>{busy ? 'Working…' : isSignup ? 'Create account' : 'Continue'}</button>
    </form>
    <button className="auth-toggle" type="button" onClick={()=>{setIsSignup(!isSignup);setError('')}}>{isSignup?'Already have a TIKORA account? Sign in':'New to TIKORA? Create account'}</button>
    {error && <p role="alert" className="auth-error">{error}</p>}
  </section></main>
  return <div className="standalone-shell"><header className="standalone-header"><a href="/" className="brand">TIKORA <b>PROMOTE</b></a><div><span>{session.user.email}</span><button onClick={()=>void signOut()}>Sign out</button></div></header><main className="standalone-main"><Promote posts={[]} session={session} isAdmin={isAdmin} onSignOut={()=>void signOut()} /></main>{error && <p className="global-error">{error}</p>}</div>
}
