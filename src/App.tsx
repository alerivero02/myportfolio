import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechCarousel from './components/TechCarousel'
import Contact from './components/Contact'
import NeonSphere from './components/NeonSphere'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] relative">
      <NeonSphere />
      <Navbar />
      <Hero />
      <TechCarousel />
      <Contact />
    </div>
  )
}

export default App
