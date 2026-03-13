/* ============================================================
   Section 7: Characteristics of Big Data (5 Vs)
   ============================================================ */
import { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import SectionTransition from './SectionTransition';
import FiveVsRing from '../three/FiveVsRing';

const V_COLORS = {
  Volume: '#00f0ff',
  Velocity: '#ff00ff',
  Variety: '#ffd700',
  Veracity: '#00ff88',
  Value: '#ff6b35',
};

export default function FiveVs() {
  const [ref, inView] = useInView(0.2);
  const [selectedV, setSelectedV] = useState(null);
  const [description, setDescription] = useState('');

  const handleSelectV = useCallback((label, desc) => {
    setSelectedV(label);
    setDescription(desc);
  }, []);

  return (
    <section
      id="characteristics"
      data-section="7"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        <SectionTransition variant="zoom-in" flash={true} flashColor="#00f0ff" burst={true} burstColor="#00f0ff">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Section 07 — Core Concepts
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Characteristics of{' '}
            <span className="gradient-text">Big Data</span>
          </h2>
          <p className="text-white/40 mt-4 text-sm max-w-2xl mx-auto">
            Big Data is defined by five key characteristics known as the <span className="text-cyber-neon font-semibold">5 Vs</span>.
            Each V describes a unique dimension of the data challenge.
          </p>
          <p className="text-white/30 mt-2 text-sm font-mono">Click on the orbiting nodes to explore each V</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* 3D Ring — spans 3 cols */}
          <motion.div
            className="lg:col-span-3 w-full h-[450px] md:h-[550px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [0, 3, 8], fov: 50 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <FiveVsRing onSelectV={handleSelectV} />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  maxPolarAngle={Math.PI / 1.8}
                  minPolarAngle={Math.PI / 4}
                />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Info panel — spans 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="wait">
              {selectedV ? (
                <motion.div
                  key={selectedV}
                  className="glass glass-interactive tilt-hover rounded-2xl p-8 neon-border"
                  initial={{ opacity: 0, x: 30, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -30, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <div
                    className="w-3 h-3 rounded-full mb-4"
                    style={{
                      backgroundColor: V_COLORS[selectedV],
                      boxShadow: `0 0 20px ${V_COLORS[selectedV]}80`,
                    }}
                  />
                  <h3
                    className="text-3xl md:text-4xl font-display font-bold mb-4"
                    style={{ color: V_COLORS[selectedV] }}
                  >
                    {selectedV}
                  </h3>
                  <p className="text-white/50 leading-relaxed text-base">
                    {description}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  className="glass rounded-2xl p-8 neon-border text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-5xl mb-4">🎯</div>
                  <p className="text-white/30 text-sm font-mono">
                    Click any node in the 3D scene to discover the 5 Vs
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* V indicators */}
            <div className="flex flex-wrap gap-2 mt-4">
              {Object.entries(V_COLORS).map(([label, color]) => (
                <motion.div
                  key={label}
                  className={`
                    flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono
                    transition-all duration-300
                    ${selectedV === label ? 'glass-strong' : 'glass'}
                  `}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: color,
                      boxShadow: selectedV === label ? `0 0 8px ${color}` : 'none',
                    }}
                  />
                  <span className={selectedV === label ? 'text-white' : 'text-white/30'}>
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        </SectionTransition>
      </div>
    </section>
  );
}
