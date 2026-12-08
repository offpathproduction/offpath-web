import { Link, NavLink } from 'react-router-dom'
import { LogoMark, LogoWord } from './Logo'
import { useAuth } from '../lib/auth'

export default function Header({ dark }: { dark: boolean }) {
  const { session, loading } = useAuth()
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: 'none',
    color: isActive ? (dark ? 'var(--red-on-dark)' : 'var(--red)') : 'inherit',
  })
  const name = session?.user.user_metadata?.full_name ?? session?.user.email?.split('@')[0]

  return (
    <header>
      <nav
        className="container"
        aria-label="Hauptnavigation"
        style={{ paddingTop: 24, paddingBottom: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
      >
        <Link to="/" className="logo-link" aria-label="OffPath Production – Startseite" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <LogoMark dark={dark} animate />
          <LogoWord dark={dark} animate />
        </Link>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 28, fontWeight: 600 }}>
          <a href="/#projekte" style={{ textDecoration: 'none' }}>Projekte</a>
          <NavLink to="/faelle" style={linkStyle}>Fälle</NavLink>
          <a href="/#studio" style={{ textDecoration: 'none' }}>Studio</a>
          {!loading && (session ? (
            <Link to="/konto" className={dark ? 'btn btn-outline' : 'btn btn-ink'} style={{ minHeight: 44, padding: '10px 18px', fontSize: 16 }}>
              {name ? `Hallo, ${name}` : 'Mein Konto'}
            </Link>
          ) : (
            <Link to="/anmelden" className={dark ? 'btn btn-outline' : 'btn btn-ink'} style={{ minHeight: 44, padding: '10px 18px', fontSize: 16 }}>
              Anmelden
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
