# OffPath Design-System

## Marke
- **Logo:** drei Quadrate, das dritte rot und nach unten verrutscht („aus der Reihe tanzen“). Wortmarke `OFFPATH` in Großbuchstaben, das **A rot und nach unten versetzt**. Zusatz `PRODUCTION` klein, gesperrt.
- Logo-Dateien: `public/brand/` (SVG mit Schrift als Pfade, PNG). Im Code: `src/components/Logo.tsx`.
- Bewusst **kein** Krimi-Motiv im Studio-Logo: OffPath ist das Dach für Spiele *und* Apps.

## Farben
| Name | Wert | Einsatz |
|---|---|---|
| Ink | `#141414` | Text hell, dunkle Flächen |
| Paper | `#EDE8DD` | Hintergrund Studio-Seiten |
| Paper light | `#FBF8F1` | Karten auf hell |
| Cream | `#F3EEE3` | Text auf dunkel |
| Line | `#D6CFBF` | Rahmen hell |
| Rot | `#C8102E` | Akzent, Hauptbuttons, Logo |
| Rot auf dunkel | `#E2384D` | Akzent auf dunklem Grund (Kontrast) |
| Night | `#121110` | Hintergrund Krimi-Bereich und Spiel |
| Night card | `#1D1B19` | Panels im Spiel |
| Night line | `#2E2A26` | Rahmen dunkel |
| Muted dunkel | `#BDB5A8` | Nebentext auf dunkel |

**Regel:** Studio-Seiten sind hell (Papier), alles rund um Fälle und das Spiel ist dunkel (Nacht). Rot ist die einzige Akzentfarbe.

### Spielerfarben (nur im Spiel, nie Rot)
Gold `#D9A441`, Blau `#5B8DEF`, Türkis `#4FB39A`, Violett `#B98BEA`, Orange `#E07A5F`.

## Schriften
- **Space Grotesk** 500/700: Überschriften, Logo
- **Inter** 400/600: Fließtext, UI
- **IBM Plex Mono** 500: kleine Labels in Großbuchstaben mit Sperrung (`.eyebrow`), Timer
- **Special Elite**: nur für Dokumente im Spiel (Schreibmaschinen-Look)

## Komponenten (siehe `src/index.css`)
- `.btn` + `.btn-red` / `.btn-outline` / `.btn-ink`, Mindesthöhe 44–48 px
- `.eyebrow` – Mono-Label
- `.input` – Formularfeld mit rotem Fokus
- `.lift` – Karte hebt sich beim Hover
- `.feature-card` – große Kachel Bild links / Text rechts, mobil untereinander

## Animationen
- Dezent, nie Selbstzweck. Alles aus bei `prefers-reduced-motion`.
- `.intro` – gestaffeltes Einblenden beim Seitenstart
- `.reveal` + `useReveal()` – Einblenden beim Scrollen
- Logo: das rote A fällt beim Laden in seine Position (`.logo-a`), Block federt mit (`.logo-block`)
- Ermittlungswand: rote Fäden ziehen sich beim Einblenden (`.faden`)

## Bildstil
- Ziel: **gezeichnet, Stop-Motion-/Scherenschnitt-Look**, von Melvin selbst (Krita, Zeichenpad). Abpausen nur von **eigenen** Fotos oder frei lizenzierten Vorlagen.
- Animation sparsam: Blinzeln, Atmen, Parallax, nur Schlüsselszenen voll animiert.
- Bis dahin: einfache SVG-Platzhalter (z. B. `src/components/Ermittlungswand.tsx`).
