import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechCarousel from './components/TechCarousel'
import Projects from './components/Projects'
import Contact from './components/Contact'
import NeonSphere from './components/NeonSphere'

function App() {
  return (
    <div className="min-h-screen bg-background relative transition-colors duration-300">
      <NeonSphere />
      <Navbar />
      <Hero />
      <TechCarousel />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
