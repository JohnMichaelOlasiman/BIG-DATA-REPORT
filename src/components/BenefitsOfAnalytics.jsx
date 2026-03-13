/* ============================================================
   Section 5: Benefits of Big Data Analytics
   Interactive holographic benefit cards orbiting in 3D space
   ============================================================ */
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, MeshDistortMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

const BENEFITS = [
  {
    title: 'Real-Time Forecasting & Monitoring',
    icon: '📡',
    color: '#00f0ff',
    desc: 'Continuously monitor operations and predict outcomes using streaming data analysis, enabling proactive responses before issues escalate.',
  },
  {
    title: 'Identify Crucial Decision Points',
    icon: '🎯',
    color: '#ff00ff',
    desc: 'Pinpoint pivotal moments in business processes where decisions have the greatest impact on outcomes and profitability.',
  },
  {
    title: 'Detect System Issues in Real-Time',
    icon: '🛡️',
    color: '#ff6b35',
    desc: 'Instant anomaly detection in systems, infrastructure, and networks — preventing failures, downtime, and security breaches.',
  },
  {
    title: 'Tailor-Made Products & Services',
    icon: '🎨',
    color: '#ffd700',
    desc: 'Leverage customer behavior data to create hyper-personalized products and services that precisely match individual needs.',
  },
  {
    title: 'Faster Delivery Meeting Expectations',
    icon: '🚀',
    color: '#00ff88',
    desc: 'Optimize supply chains, logistics, and delivery pipelines using predictive analytics to meet and exceed customer expectations.',
  },
];

/* ── 3D Orbiting Benefit Nodes ───────────────────────────── */
function BenefitNode({ index, total, color, active, onClick }) {
  const ref = useRef();
  const angle = (index / total) * Math.PI * 2;
  const radius = 3.5;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const a = angle + t * 0.15;
    ref.current.position.x = Math.cos(a) * radius;
    ref.current.position.z = Math.sin(a) * radius;
    ref.current.position.y = Math.sin(t * 0.4 + index * 1.2) * 0.6;
    const s = active ? 1.4 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.05);
  });

  return (
    <group ref={ref} onClick={onClick}>
      <mesh>
        <dodecahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 0.8 : 0.3}
          metalness={0.7}
          roughness={0.2}
          transparent
          opacity={active ? 0.9 : 0.6}
        />
      </mesh>
      <pointLight color={color} intensity={active ? 2.5 : 0.5} distance={4} />
    </group>
  );
}

function BenefitsScene({ activeIndex, onSelect }) {
  return (
    <>
      {/* Central holographic core */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.8, 1]} />
          <MeshDistortMaterial
            color="#0a1628"
            emissive="#00f0ff"
            emissiveIntensity={0.2}
            metalness={0.9}
            roughness={0.1}
            distort={0.2}
            speed={2}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>

      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.5, 0.008, 16, 100]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.12} />
      </mesh>

      {/* Benefit nodes */}
      {BENEFITS.map((b, i) => (
        <BenefitNode
          key={b.title}
          index={i}
          total={BENEFITS.length}
          color={b.color}
          active={activeIndex === i}
          onClick={() => onSelect(i)}
        />
      ))}

      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} color="#00f0ff" intensity={1} distance={8} />
    </>
  );
}

export default function BenefitsOfAnalytics() {
  const [ref, inView] = useInView(0.15);
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="benefits"
      data-section="5"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Value
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Benefits of{' '}
            <span className="gradient-text">Big Data Analytics</span>
          </h2>
          <p className="text-white/30 mt-4 text-sm font-mono">
            Click the orbiting nodes to explore each benefit
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* 3D Scene */}
          <motion.div
            className="w-full h-[400px] md:h-[500px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [0, 3, 7], fov: 50 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <BenefitsScene activeIndex={activeIndex} onSelect={setActiveIndex} />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Info panel */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {activeIndex !== null ? (
                <motion.div
                  key={activeIndex}
                  className="glass glass-interactive tilt-hover rounded-2xl p-8 neon-border"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="text-4xl">{BENEFITS[activeIndex].icon}</span>
                  <h3
                    className="text-2xl md:text-3xl font-display font-bold mt-3 mb-3"
                    style={{ color: BENEFITS[activeIndex].color }}
                  >
                    {BENEFITS[activeIndex].title}
                  </h3>
                  <p className="text-white/50 leading-relaxed">{BENEFITS[activeIndex].desc}</p>
                </motion.div>
              ) : (
                <motion.div
                  className="glass rounded-2xl p-8 neon-border text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-5xl mb-4">✨</div>
                  <p className="text-white/30 text-sm font-mono">Click a node to explore benefits</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Benefit list indicators */}
            <div className="space-y-2">
              {BENEFITS.map((b, i) => (
                <motion.button
                  key={b.title}
                  onClick={() => setActiveIndex(i)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-all duration-300
                    ${activeIndex === i ? 'glass-strong neon-border' : 'glass hover:bg-white/5'}
                  `}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08 }}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: b.color,
                      boxShadow: activeIndex === i ? `0 0 8px ${b.color}` : 'none',
                    }}
                  />
                  <span className={`text-sm font-mono ${activeIndex === i ? 'text-white' : 'text-white/35'}`}>
                    {b.title}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
