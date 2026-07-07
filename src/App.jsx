import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Timeline from './components/Timeline.jsx';
import GitHubStats from './components/GitHubStats.jsx';
import Services from './components/Services.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { Volume2, VolumeX, Code2 } from 'lucide-react';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Global mouse coordinates monitoring
  useEffect(() => {
    const updateMousePos = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePos);
    return () => window.removeEventListener('mousemove', updateMousePos);
  }, []);

  // Web Audio Synth for premium interactions
  const playHoverSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime); // Standard high frequency ping
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.04);
      
      gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
      console.warn('Audio context blocked or unsupported', e);
    }
  };

  // Add audio hooks to elements with interactive classes
  useEffect(() => {
    if (!soundEnabled) return;
    
    const handleHover = () => playHoverSound();
    const elements = document.querySelectorAll('a, button, input, textarea, .glass-card');
    
    elements.forEach((el) => {
      el.addEventListener('mouseenter', handleHover);
    });

    return () => {
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHover);
      });
    };
  }, [soundEnabled]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] selection:bg-indigo-500/30 selection:text-white relative">
      
      {/* Dynamic Cursor Spotlight Trail */}
      <div
        className="cursor-glow hidden md:block"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      />

      {/* Floating Animated Ambient Blobs */}
      <div className="ambient-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Main Section Content Wrapper */}
      <main className="relative z-10 px-6 max-w-7xl mx-auto">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <GitHubStats />
        <Services />
        <Achievements />
        <Contact />
      </main>

      {/* Global Interactive Synth Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
            soundEnabled
              ? 'bg-indigo-600 border-indigo-400/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]'
              : 'bg-zinc-900 border-white/5 text-zinc-500 hover:text-zinc-300'
          }`}
          title={soundEnabled ? 'Disable UI sound' : 'Enable premium UI audio'}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
