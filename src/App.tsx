import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { MotionConfig } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Paginile în afară de Acasă se încarcă doar când sunt deschise, ca prima vizită să descarce mai puțin cod.
const About = lazy(() => import('./pages/About'))
const Programs = lazy(() => import('./pages/Programs'))
const Competitions = lazy(() => import('./pages/Competitions'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Events = lazy(() => import('./pages/Events'))
const Partners = lazy(() => import('./pages/Partners'))
const Faq = lazy(() => import('./pages/Faq'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="despre" element={<About />} />
            <Route path="programe" element={<Programs />} />
            <Route path="competitii" element={<Competitions />} />
            <Route path="galerie" element={<Gallery />} />
            <Route path="evenimente" element={<Events />} />
            <Route path="parteneri" element={<Partners />} />
            <Route path="intrebari" element={<Faq />} />
            <Route path="contact" element={<Contact />} />
            <Route path="confidentialitate" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}
