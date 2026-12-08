# offpath-web

Website von **OffPath Production** – Studio-Seite und Plattform für die Krimi-Fälle.

## Stack
- Vite + React + TypeScript
- React Router
- Hosting: Netlify (`netlify.toml`)
- Später: Supabase (Login, Käufe, Lobby), Resend (E-Mails)

## Lokal starten
```bash
npm install
npm run dev
```

## Wichtig
- **Keine Fall-Inhalte (Geschichten, Auflösungen, Akten) in dieses Repo.** Es ist öffentlich. Bezahlte Inhalte liegen in Supabase Storage hinter dem Login.
- **Keine Schlüssel oder Secrets committen.** Die gehören in die Umgebungsvariablen von Netlify.

## Struktur
- `src/pages` – Seiten (Start, Fälle, Rechtliches)
- `src/components` – Header, Footer, Logo
- `public/brand` – Logo-Dateien (SVG/PNG), Favicon
