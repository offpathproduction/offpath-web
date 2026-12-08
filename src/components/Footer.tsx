import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#141414', color: '#CFC8BC' }}>
      <div className="container" style={{ paddingTop: 36, paddingBottom: 36, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 20, fontSize: 15 }}>
        <span>© {new Date().getFullYear()} OffPath Production</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          <a href="mailto:contact@offpathproduction.com">contact@offpathproduction.com</a>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/agb">AGB &amp; Widerruf</Link>
        </div>
      </div>
    </footer>
  )
}
