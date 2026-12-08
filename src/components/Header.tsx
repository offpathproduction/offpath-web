import { Link, NavLink } from 'react-router-dom'
import { LogoMark, LogoWord } from './Logo'

export default function Header({ dark }: { dark: boolean }) {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: 'none',
    color: isActive ? (dark ? 'var(--red-on-dark)' : 'var(--red)') : 'inherit',
  })

  return (
    <header>
      <nav
        className="container"
        aria-label="Hauptnavigation"
        style={{ paddingTop: 24, paddingBottom: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
      >
        <Link to="/" aria-label="OffPath Production – Startseite" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <LogoMark dark={dark} />
          <LogoWord dark={dark} />
        </Link>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 28, fontWeight: 600 }}>
          <NavLink to="/#projekte" style={{ textDecoration: 'none' }}>Projekte</NavLink>
          <NavLink to="/faelle" style={linkStyle}>Fälle</NavLink>
          <NavLink to="/#studio" style={{ textDecoration: 'none' }}>Studio</NavLink>
          <button className={dark ? 'btn btn-outline' : 'btn btn-ink'} style={{ minHeight: 44, padding: '10px 18px', fontSize: 16 }} disabled title="Kommt bald">
            Anmelden
          </button>
        </div>
      </nav>
    </header>
  )
}
