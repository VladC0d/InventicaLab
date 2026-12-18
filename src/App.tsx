import { Route, Routes } from 'react-router'
import { MotionConfig } from 'framer-motion'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import Competitions from './pages/Competitions'
import Gallery from './pages/Gallery'
import Events from './pages/Events'
import Partners from './pages/Partners'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  )
}
