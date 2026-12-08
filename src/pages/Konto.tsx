import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '../lib/auth'

export default function Konto() {
  const { session, loading, signOut } = useAuth()
  if (loading) return null
  if (!session) return <Navigate to="/anmelden" replace />

  return (
    <section className="container page" style={{ paddingTop: 48, paddingBottom: 120, display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 760 }}>
      <div className="eyebrow">MEIN KONTO</div>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', letterSpacing: -1 }}>Willkommen an Bord.</h1>
      <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: 'var(--muted)' }}>
        Angemeldet als <strong>{session.user.email}</strong>.
      </p>

      <div className="lift" style={{ background: 'var(--paper-light)', border: '1px solid var(--line)', borderRadius: 6, padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 24 }}>Meine Fälle</h2>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--muted)' }}>Noch keine Fälle in deiner Bibliothek. Die ersten Pilotfälle folgen bald.</p>
        <div><Link to="/faelle" className="btn btn-red" style={{ fontSize: 16, minHeight: 44 }}>Zu den Fällen</Link></div>
      </div>

      <div>
        <button className="btn btn-outline" style={{ fontSize: 16, minHeight: 44 }} onClick={signOut}>Abmelden</button>
      </div>
    </section>
  )
}
