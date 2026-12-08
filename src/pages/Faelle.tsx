export default function Faelle() {
  return (
    <section className="container intro" style={{ paddingTop: 56, paddingBottom: 120, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="eyebrow">OFFENE FÄLLE</div>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1.02, letterSpacing: -1.5 }}>
        Die Akten sind noch versiegelt.
      </h1>
      <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, maxWidth: 640, color: 'var(--night-muted)' }}>
        Der erste Fall ist in Arbeit. Einer kauft, alle spielen: Der Gastgeber holt sich den Fall, die anderen kommen kostenlos per Link dazu.
      </p>
      <div>
        <a className="btn btn-red" href="mailto:contact@offpathproduction.com?subject=Benachrichtigt%20mich%20zum%20ersten%20Fall">Benachrichtigt mich</a>
      </div>
    </section>
  )
}
