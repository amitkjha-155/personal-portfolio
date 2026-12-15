// src/App.tsx
import { Hero } from './components/hero';
import { Projects } from './components/projects';
import { Skills } from './components/skills';
import { Experience } from './components/experience';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
// import './App.css'; // Keeping default App.css disabled to avoid conflicts with Tailwind

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-purple-500/30 selection:text-purple-100 antialiased font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Footer />
    </div>
  )
}

export default App
