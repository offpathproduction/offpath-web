type Props = { dark?: boolean; size?: number }

/** Bildmarke: drei Blöcke, der dritte rutscht rot aus der Reihe. */
export function LogoMark({ dark = false, size = 36 }: Props) {
  const ink = dark ? '#F3EEE3' : '#141414'
  const red = dark ? '#E2384D' : '#C8102E'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect x="5" y="17" width="11" height="11" fill={ink} />
      <rect x="19" y="17" width="11" height="11" fill={ink} />
      <rect x="33" y="25" width="11" height="11" fill={red} />
    </svg>
  )
}

/** Wortmarke OFFPATH mit verrutschtem A. */
export function LogoWord({ dark = false, size = 24 }: Props) {
  const red = dark ? '#E2384D' : '#C8102E'
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size, lineHeight: 1 }}>
      OFFP<span style={{ color: red, position: 'relative', top: size * 0.17 }}>A</span>TH
    </span>
  )
}
