const inhalte = {
  impressum: {
    titel: 'Impressum',
    text: 'Angaben gemäß § 5 DDG folgen vor dem öffentlichen Start. OffPath Production, Kontakt: contact@offpathproduction.com',
  },
  datenschutz: {
    titel: 'Datenschutz',
    text: 'Die Datenschutzerklärung wird vor dem öffentlichen Start ergänzt.',
  },
  agb: {
    titel: 'AGB & Widerruf',
    text: 'AGB und Widerrufsbelehrung werden vor dem Verkauf des ersten Falls ergänzt.',
  },
} as const

export default function Rechtliches({ seite }: { seite: keyof typeof inhalte }) {
  const { titel, text } = inhalte[seite]
  return (
    <section className="container" style={{ paddingTop: 48, paddingBottom: 120, maxWidth: 800 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 44 }}>{titel}</h1>
      <p style={{ fontSize: 18, lineHeight: 1.7 }}>{text}</p>
    </section>
  )
}
