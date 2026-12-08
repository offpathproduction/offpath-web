import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Start from './pages/Start'
import Faelle from './pages/Faelle'
import Rechtliches from './pages/Rechtliches'
import NichtGefunden from './pages/NichtGefunden'
import Anmelden from './pages/Anmelden'
import Konto from './pages/Konto'

export default function App() {
  const { pathname } = useLocation()
  const dark = pathname.startsWith('/faelle')

  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0) }, [pathname])

  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header dark={dark} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/faelle" element={<Faelle />} />
          <Route path="/anmelden" element={<Anmelden />} />
          <Route path="/konto" element={<Konto />} />
          <Route path="/impressum" element={<Rechtliches seite="impressum" />} />
          <Route path="/datenschutz" element={<Rechtliches seite="datenschutz" />} />
          <Route path="/agb" element={<Rechtliches seite="agb" />} />
          <Route path="*" element={<NichtGefunden />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
