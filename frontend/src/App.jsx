import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import Navbar        from './components/Navigation/Navbar'
import Footer        from './components/Footer'
import Breadcrumbs   from './components/Navigation/Breadcrumbs'
import CommandPalette from './components/CommandPalette'
import ActionDrawer  from './components/Navigation/ActionDrawer'
import ScrollUtilities from './components/ScrollUtilities'

import Home        from './pages/Home'

// Note: Removing the old Mission/Initiatives routes if they aren't in nav, but keeping them registered won't hurt.
import Mission     from './pages/Mission'
import Initiatives from './pages/Initiatives'
import Internships from './pages/Internships'
import CAiSMD      from './pages/CAiSMD'

import About from './pages/About/About'
import FAQs from './pages/About/FAQs'

import ProgramsOverview from './pages/Programs/ProgramsOverview'
import LifeSciencesWing from './pages/Programs/LifeSciencesWing'
import EvinetcoWing from './pages/Programs/EvinetcoWing'
import AgriWing from './pages/Programs/AgriWing'

import CAiSMDSchedule from './pages/CAiSMD/CAiSMDSchedule'
import CAiSMDRegistration from './pages/CAiSMD/CAiSMDRegistration'
import CAiSMDSpeakers from './pages/CAiSMD/CAiSMDSpeakers'
import CAiSMDOrganizers from './pages/CAiSMD/CAiSMDOrganizers'
import CAiSMDDownloads from './pages/CAiSMD/CAiSMDDownloads'

import Archive2022 from './pages/CAiSMD/Archive2022'
import Archive2022Downloads from './pages/CAiSMD/Archive2022Downloads'
import Archive2021 from './pages/CAiSMD/Archive2021'
import Archive2021Downloads from './pages/CAiSMD/Archive2021Downloads'

import CAiSMDFlyer from './pages/CAiSMD/CAiSMDFlyer'
import CAiSMDWorkshop from './pages/CAiSMD/CAiSMDWorkshop'
import CAiSMDContact from './pages/CAiSMD/CAiSMDContact'

import NotFound from './pages/NotFound'

/* ── Scroll to top on route change ── */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/* ── Inner layout (needs Router context for useLocation) ── */
function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [drawerOpen,  setDrawerOpen]  = useState(false)

  /* Global Ctrl+K / Cmd+K shortcut */
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setPaletteOpen(v => !v)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  /* Prevent body scroll when an overlay is open */
  useEffect(() => {
    document.body.style.overflow = (paletteOpen || drawerOpen) ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [paletteOpen, drawerOpen])

  return (
    <>
      {/* ── Global overlays ── */}
      <ScrollUtilities />
      <CommandPalette  open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <ActionDrawer    open={drawerOpen}  onClose={() => setDrawerOpen(false)}  />

      {/* ── App shell ── */}
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
        <Breadcrumbs />

        <main className="flex-grow">
          <Routes>
            <Route path="/"            element={<Home />}        />
            
            {/* Kept existing valid routes */}
            <Route path="/mission"     element={<Mission />}     />
            <Route path="/initiatives" element={<Initiatives />} />
            <Route path="/internships" element={<Internships />} />
            
            {/* About Routes */}
            <Route path="/about" element={<About />} />
            <Route path="/about/faqs" element={<FAQs />} />
            
            {/* Programs Routes */}
            <Route path="/our-programs" element={<ProgramsOverview />} />
            <Route path="/our-programs/life-sciences-wing" element={<LifeSciencesWing />} />
            <Route path="/our-programs/evinetco-wing" element={<EvinetcoWing />} />
            <Route path="/our-programs/agri-wing" element={<AgriWing />} />
            
            {/* CAiSMD Hub & Sub-pages */}
            <Route path="/caismd"      element={<CAiSMD />}      />
            <Route path="/caismd/flyer" element={<CAiSMDFlyer />} />
            <Route path="/caismd/workshop" element={<CAiSMDWorkshop />} />
            <Route path="/caismd/contact" element={<CAiSMDContact />} />
            <Route path="/caismd/schedule" element={<CAiSMDSchedule />} />
            <Route path="/caismd/registration-form-2024" element={<CAiSMDRegistration />} />
            <Route path="/caismd/speakers2024" element={<CAiSMDSpeakers />} />
            <Route path="/caismd/organizers" element={<CAiSMDOrganizers />} />
            <Route path="/caismd/downloads" element={<CAiSMDDownloads />} />
            
            {/* CAiSMD Archives */}
            <Route path="/caismd/caismd2022" element={<Archive2022 />} />
            <Route path="/caismd/caismd2022/downloads" element={<Archive2022Downloads />} />
            <Route path="/caismd/caismd2021" element={<Archive2021 />} />
            <Route path="/caismd/caismd2021/downloads" element={<Archive2021Downloads />} />
            
            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  )
}

/* ── Root ── */
export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout />
      </Router>
    </HelmetProvider>
  )
}
