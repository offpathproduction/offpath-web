import { Link } from 'react-router-dom'

export default function NichtGefunden() {
  return (
    <section className="container" style={{ paddingTop: 80, paddingBottom: 120, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="eyebrow">404</div>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 56 }}>Hier bist du vom Weg abgekommen.</h1>
      <div><Link to="/" className="btn btn-red">Zurück zur Startseite</Link></div>
    </section>
  )
}
