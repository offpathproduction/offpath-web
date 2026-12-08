import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { useReveal } from '../lib/useReveal'
import Ermittlungswand from '../components/Ermittlungswand'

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
        <Link to="/faelle" className="lift reveal feature-card" style={{ ...card, background: '#141414', color: 'var(--cream)' }}>
          <div className="feature-art"><Ermittlungswand /></div>
          <div style={{ padding: 'clamp(24px, 4vw, 44px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
            <div className="eyebrow" style={{ fontSize: 12, color: 'var(--red-on-dark)' }}>SPIEL · ONLINE · 4–8 SPIELER</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(30px, 3.6vw, 44px)', lineHeight: 1.05, letterSpacing: -1 }}>Jeder ist verdächtig.</div>
            <div style={{ fontSize: 17, lineHeight: 1.6, color: '#CFC8BC', maxWidth: 440 }}>
              Interaktive Krimifälle für deinen Spieleabend: Akten lesen, Spuren verbinden, Entscheidungen treffen, die den Ausgang verändern. Gemeinsam im Browser oder am selben Tisch.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 14, color: '#BDB5A8' }}>
              <span style={{ border: '1px solid #3A3530', borderRadius: 999, padding: '6px 12px' }}>Einer kauft, alle spielen</span>
              <span style={{ border: '1px solid #3A3530', borderRadius: 999, padding: '6px 12px' }}>Mehrere Enden</span>
            </div>
            <span className="btn btn-red" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Zu den Fällen</span>
          </div>
        </Link>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          <div className="lift reveal" style={{ ...card, background: 'var(--paper-light)', border: '1px solid var(--line)' }}>
            <div style={{ ...slot, aspectRatio: 'auto', padding: '34px 24px', background: '#E2DCCF', color: 'var(--ink)', flexDirection: 'column', alignItems: 'flex-start', gap: 2, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(26px, 3vw, 34px)', lineHeight: 1.15, letterSpacing: -0.5 }}>
              <span>Zero Kosten.</span>
              <span>Zero Abos.</span>
              <span style={{ color: 'var(--red)' }}>Zero Haken.</span>
            </div>
            <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26 }}>ZeroApps</div>
              <div style={{ fontSize: 16, lineHeight: 1.5, color: '#4A463F' }}>Kostenlose Offline-Apps für Finanzen und Fitness.</div>
            </div>
          </div>
          <div className="reveal reveal-delay-1" style={{ border: '2px dashed #BDB5A6', borderRadius: 6, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, minHeight: 240 }}>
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
