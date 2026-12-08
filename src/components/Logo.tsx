type Props = { dark?: boolean; size?: number; animate?: boolean }

/** Bildmarke: drei Blöcke, der dritte rutscht rot aus der Reihe. */
export function LogoMark({ dark = false, size = 36, animate = false }: Props) {
  const ink = dark ? '#F3EEE3' : '#141414'
  const red = dark ? '#E2384D' : '#C8102E'
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" style={{ overflow: 'visible' }}>
      <rect x="5" y="17" width="11" height="11" fill={ink} />
      <rect x="19" y="17" width="11" height="11" fill={ink} />
      <rect x="33" y="25" width="11" height="11" fill={red} className={animate ? 'logo-block' : undefined} />
    </svg>
  )
}

/** Wortmarke OFFPATH mit verrutschtem A. */
export function LogoWord({ dark = false, size = 24, animate = false }: Props) {
  const red = dark ? '#E2384D' : '#C8102E'
  const drop = Math.round(size * 0.17)
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size, lineHeight: 1 }}>
      OFFP
      <span style={{ color: red, position: 'relative', top: drop, display: 'inline-block' }}>
        <span className={animate ? 'logo-a' : undefined} style={{ ['--drop' as string]: `${drop}px` }}>A</span>
      </span>
      TH
    </span>
  )
}
