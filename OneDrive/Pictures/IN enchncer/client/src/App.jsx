import React from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CanvasBackground from './components/CanvasBackground';
import CollaboratorCursors from './components/CollaboratorCursors';

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <div className="relative min-h-screen bg-white">
        <CanvasBackground />
        <CollaboratorCursors />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>

          <footer className="py-12 border-t border-zinc-100 text-center text-zinc-400 text-sm">
            <p>© {new Date().getFullYear()} Harsh Kushwaha. Built with Figma-canvas aesthetics.</p>
          </footer>
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
