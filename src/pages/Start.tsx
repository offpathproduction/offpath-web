import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { useReveal } from '../lib/useReveal'

const card: React.CSSProperties = { borderRadius: 6, overflow: 'hidden', display: 'flex', flexDirection: 'column', textDecoration: 'none' }
const slot: React.CSSProperties = { width: '100%', aspectRatio: '16 / 10', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }

export default function Start() {
  useReveal()
  return (
    <>
      <section className="container intro" style={{ paddingTop: 72, paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div className="eyebrow">OFFPATH PRODUCTION</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 7vw, 96px)', lineHeight: 1, letterSpacing: -2, maxWidth: 980 }}>
          Geschichten, Spiele und Apps abseits des Weges.
        </h1>
        <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, maxWidth: 640, color: 'var(--muted)' }}>
          Ein Ein-Mann-Studio für Dinge, die anders laufen dürfen: interaktive Krimifälle zum gemeinsamen Ermitteln und Apps ohne Abo-Falle.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <Link to="/faelle" className="btn btn-red">Zu den Fällen</Link>
          <a href="#projekte" className="btn btn-outline">Alle Projekte</a>
        </div>
      </section>

      <section id="projekte" className="container" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h2 className="reveal" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 36 }}>Projekte</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          <Link to="/faelle" className="lift reveal" style={{ ...card, background: '#141414', color: 'var(--cream)' }}>
            <div style={{ ...slot, background: '#2A2622', color: '#9C948A' }}>Key-Art folgt</div>
            <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="eyebrow" style={{ fontSize: 12, color: 'var(--red-on-dark)' }}>SPIEL · ONLINE · 4–8 SPIELER</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26 }}>Krimi-Fälle</div>
              <div style={{ fontSize: 16, lineHeight: 1.5, color: '#CFC8BC' }}>Akten lesen, Spuren verbinden, Entscheidungen treffen. Gemeinsam mit Freunden im Browser.</div>
            </div>
          </Link>
          <div className="lift reveal reveal-delay-1" style={{ ...card, background: 'var(--paper-light)', border: '1px solid var(--line)' }}>
            <div style={{ ...slot, background: '#E2DCCF', color: 'var(--ink)', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              <div style={{ fontSize: 'clamp(30px, 3.4vw, 40px)', letterSpacing: -1 }}>0 € · 0 Abos</div>
              <div style={{ fontSize: 'clamp(20px, 2.2vw, 26px)', color: 'var(--red)' }}>0 Mikrotransaktionen</div>
            </div>
            <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="eyebrow" style={{ fontSize: 12 }}>APPS · KOSTENLOS · OFFLINE</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26 }}>ZeroApps</div>
              <div style={{ fontSize: 16, lineHeight: 1.5, color: '#4A463F' }}>
                Zu viele Apps verstecken das Wichtigste hinter Abos und Mikrotransaktionen. Wir machen es andersrum: kostenlos, werbefrei, offline. Den Anfang machen eine Finanz-App und ein Fitness-Tracker. Deine Daten bleiben auf deinem Gerät.
              </div>
            </div>
          </div>
          <div className="reveal reveal-delay-2" style={{ border: '2px dashed #BDB5A6', borderRadius: 6, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, minHeight: 240 }}>
            <LogoMark size={40} />
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22 }}>Nächstes Projekt</div>
            <div style={{ fontSize: 16, lineHeight: 1.5, color: '#4A463F' }}>Hier landet, was als Nächstes aus der Reihe tanzt.</div>
          </div>
        </div>
      </section>

      <section id="studio" style={{ background: 'var(--paper-light)', borderTop: '1px solid var(--line)' }}>
        <div className="container reveal" style={{ paddingTop: 80, paddingBottom: 80, display: 'flex', flexWrap: 'wrap', gap: 48 }}>
          <h2 style={{ margin: 0, flex: '1 1 280px', fontFamily: 'var(--font-display)', fontSize: 36 }}>Das Studio</h2>
          <p style={{ margin: 0, flex: '999 1 480px', fontSize: 18, lineHeight: 1.7, color: 'var(--muted)' }}>
            OffPath Production ist ein Ein-Mann-Studio aus Niedersachsen. Hier entstehen Spiele und Apps, die fair bezahlt werden, ohne Mikrotransaktionen, mit Geschichten zum Selbsterleben.
          </p>
        </div>
      </section>
    </>
  )
}
