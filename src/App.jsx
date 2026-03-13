/* ============================================================
   App.jsx — Main Application Shell
   Orchestrates all sections, scroll engine, and global state
   ============================================================ */
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

import { useScrollProgress } from './hooks/useScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import PersistentBackground from './components/PersistentBackground';
import DataStreamOverlay from './components/DataStreamOverlay';
import CursorEffect from './components/CursorEffect';
import Hero from './components/Hero';
import WhatIsBigData from './components/WhatIsBigData';
import RealWorldExamples from './components/RealWorldExamples';
import WhyImportant from './components/WhyImportant';
import BigDataAnalytics from './components/BigDataAnalytics';
import BenefitsOfAnalytics from './components/BenefitsOfAnalytics';
import TypesOfBigData from './components/TypesOfBigData';
import FiveVs from './components/FiveVs';
import PrimarySources from './components/PrimarySources';
import ToolsAndSoftware from './components/ToolsAndSoftware';
import BigDataMining from './components/BigDataMining';
import FutureTrends from './components/FutureTrends';
import Quiz from './components/Quiz';

/* ── Footer ─────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative z-10 py-16 text-center min-h-screen flex items-center justify-center" style={{ scrollSnapAlign: 'center' }}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
            Inside the World of Big Data
          </h2>
          <p className="text-white/20 text-sm font-mono mb-8">
            An immersive exploration of massive data, infinite possibilities.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <div className="glass glow-hover rounded-full px-4 py-2 text-xs font-mono text-white/30">
              React + Three.js
            </div>
            <div className="glass glow-hover rounded-full px-4 py-2 text-xs font-mono text-white/30">
              Framer Motion
            </div>
            <div className="glass glow-hover rounded-full px-4 py-2 text-xs font-mono text-white/30">
              Tailwind CSS
            </div>
          </div>
          <p className="text-[11px] text-white/10 font-mono">
            Built with ♥ for Big Data Presentation
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

/* ── Main App ───────────────────────────────────────────── */
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const { progress, section } = useScrollProgress();

  /* Re-enable scrolling after load */
  useEffect(() => {
    if (!loaded) return;
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';
  }, [loaded]);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Persistent 3D background — always-on data universe */}
      <PersistentBackground scrollProgress={progress} />

      {/* Data stream CSS overlay — binary rain, code fragments, scanline */}
      <DataStreamOverlay />

      {/* Custom cursor glow (desktop only) */}
      <CursorEffect />

      {/* Navigation */}
      {loaded && <Navigation activeSection={section} />}

      {/* Content */}
      <main className="relative z-10">
        <Hero scrollProgress={Math.min(1, progress * 13)} />
        <WhatIsBigData />
        <RealWorldExamples />
        <WhyImportant />
        <BigDataAnalytics />
        <BenefitsOfAnalytics />
        <TypesOfBigData />
        <FiveVs />
        <PrimarySources />
        <ToolsAndSoftware />
        <BigDataMining />
        <FutureTrends />
        <Quiz />
        <Footer />
      </main>
    </>
  );
}
