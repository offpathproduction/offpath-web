# offpath-web – Arbeitsregeln

Website und Spielplattform von **OffPath Production** (Melvin). Live unter https://offpathproduction.com (Netlify, noch privat).

## Immer lesen, bevor du etwas änderst
- `docs/design-system.md` – Farben, Schriften, Komponenten, Animationsregeln
- `docs/spielkonzept.md` – wie ein Krimifall abläuft und warum (verbindliche Entscheidungen)

## Stack
Vite + React + TypeScript, React Router, Supabase (Auth per Magic Link, später DB/Storage/Realtime), Resend (SMTP über Supabase), Netlify.

## Harte Regeln
- **Repo ist öffentlich.** Keine Fall-Inhalte (Geschichten, Akten, Auflösungen, Bilder aus Fällen) hier ablegen. Fälle liegen im privaten Repo `offpath-faelle` und später in Supabase Storage hinter dem Login.
- **Keine Secrets committen** (Resend-Key, service_role-Key). Der Supabase-Publishable-Key in `src/lib/supabase.ts` ist öffentlich gedacht und okay.
- **Nicht direkt auf `main` arbeiten.** Eigener Branch → Push → Melvin erstellt den Pull Request, prüft die Netlify-Vorschau und merged.
- Commit-Messages und UI-Texte auf Deutsch.
- Animationen dezent halten und `prefers-reduced-motion` respektieren.

## Zusammenarbeit
- Melvin will, dass Ideen kritisch geprüft werden: Schwächen offen benennen, nicht schönreden.
- Entwürfe (Logo, Website, Spiel-Screens) liegen in der Design-Fläche „OffPath Production – Logo-Entwürfe“ in Claude, Seiten Logo / Website / Spiel.
