/* ============================================================
   Section 1: HERO — Enter the Data Universe
   Full-screen 3D environment with scroll-triggered camera
   ============================================================ */
import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import DataUniverse from '../three/DataUniverse';

export default function Hero({ scrollProgress = 0 }) {
  return (
    <section
      id="hero"
      data-section="0"
      className="relative w-full h-screen"
      style={{ scrollSnapAlign: 'center', scrollSnapStop: 'always' }}
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Canvas
          camera={{ position: [0, 0, 20], fov: 60, near: 0.1, far: 200 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <DataUniverse scrollProgress={scrollProgress} />
          </Suspense>
        </Canvas>

        {/* Overlay text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1 - scrollProgress * 2, y: scrollProgress * -60 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.h1
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight leading-none mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <span className="gradient-text">BIG DATA</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-white/50 font-light tracking-[0.2em] max-w-lg mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              Massive Data. Infinite Possibilities.
            </motion.p>

            {/* Scroll hint */}
            <motion.div
              className="mt-12"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-6 h-10 border border-white/20 rounded-full mx-auto flex items-start justify-center p-1.5">
                <motion.div
                  className="w-1.5 h-1.5 bg-cyber-neon rounded-full"
                  animate={{ y: [0, 16, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <p className="text-[10px] font-mono text-white/20 mt-2 tracking-widest">SCROLL TO EXPLORE</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[rgba(3,0,20,0.6)] to-transparent" />
      </div>
    </section>
  );
}
