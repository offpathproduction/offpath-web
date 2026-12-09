import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { LogoMark } from '../components/Logo'

type Provider = 'discord' | 'google'

// Discord und Google erst einschalten, wenn sie in Supabase unter Authentication → Providers aktiviert sind.
const AKTIVE_PROVIDER: Provider[] = []

export default function Anmelden() {
  const { session } = useAuth()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [fehler, setFehler] = useState('')

  if (session) return <Navigate to="/konto" replace />

  async function mitEmail(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setFehler('')
    const { error } = await supabase.auth.signInWithOtp({
      email,
      // Nur bestehende (eingeladene) Konten dürfen sich anmelden, neue werden nicht automatisch angelegt.
      options: { emailRedirectTo: `${window.location.origin}/konto`, shouldCreateUser: false },
    })
    if (error) {
      setStatus('error')
      setFehler(error.status === 429
        ? 'Zu viele Versuche. Warte kurz und probier es dann noch mal.'
        : 'Für diese Adresse gibt es noch kein Konto. OffPath ist gerade nur auf Einladung zugänglich.')
    } else {
      setStatus('sent')
    }
  }

  async function mitProvider(p: Provider) {
    await supabase.auth.signInWithOAuth({ provider: p, options: { redirectTo: `${window.location.origin}/konto` } })
  }

  return (
    <section className="container page" style={{ paddingTop: 48, paddingBottom: 120, display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 440, background: 'var(--paper-light)', border: '1px solid var(--line)', borderRadius: 8, padding: '36px 32px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {status === 'sent' ? (
          <div className="pop" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
            <svg className="float" viewBox="0 0 64 48" width="72" height="54" aria-hidden="true">
              <rect x="2" y="2" width="60" height="44" rx="4" fill="#fff" stroke="#141414" strokeWidth="3" />
              <path d="M4 5 L32 27 L60 5" fill="none" stroke="#141414" strokeWidth="3" />
              <rect x="46" y="30" width="12" height="12" fill="#C8102E" />
            </svg>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 30 }}>Prüf dein Postfach.</h1>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--muted)' }}>
              Wir haben einen Anmeldelink an <strong>{email}</strong> geschickt. Klick ihn an, dann bist du drin. Kein Passwort nötig.
            </p>
            <button className="btn btn-outline" style={{ fontSize: 15, minHeight: 44 }} onClick={() => setStatus('idle')}>Andere Adresse verwenden</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <LogoMark size={40} animate />
              <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 34, letterSpacing: -0.5 }}>Anmelden</h1>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--muted)' }}>
                Gerade nur auf Einladung. Du hast eine bekommen? Dann gib hier deine E-Mail-Adresse ein.
              </p>
            </div>

            <form onSubmit={mitEmail} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <label htmlFor="email" style={{ fontWeight: 600, fontSize: 15 }}>E-Mail-Adresse</label>
              <input id="email" className="input" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="du@beispiel.de" />
              <button className="btn btn-red" type="submit" disabled={status === 'sending'} style={{ marginTop: 4 }}>
                {status === 'sending' ? 'Wird gesendet …' : 'Anmeldelink schicken'}
              </button>
              {status === 'error' && <p role="alert" style={{ margin: 0, color: 'var(--red)', fontSize: 15 }}>{fehler}</p>}
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#8A837A', fontSize: 14 }}>
              <span style={{ flex: 1, height: 1, background: 'var(--line)' }} /> oder <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(['discord', 'google'] as Provider[]).map((p) => {
                const aktiv = AKTIVE_PROVIDER.includes(p)
                return (
                  <button
                    key={p}
                    className="btn btn-outline"
                    style={{ fontSize: 16, opacity: aktiv ? 1 : 0.5, cursor: aktiv ? 'pointer' : 'not-allowed' }}
                    disabled={!aktiv}
                    onClick={() => mitProvider(p)}
                  >
                    Weiter mit {p === 'discord' ? 'Discord' : 'Google'}{aktiv ? '' : ' (bald)'}
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
