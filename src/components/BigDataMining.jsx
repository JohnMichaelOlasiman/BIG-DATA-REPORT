/* ============================================================
   Section 7: Big Data Mining
   Visual emphasis on "Mining" with pickaxe/gem icons,
   data extraction pipeline, and mining-themed visuals
   ============================================================ */
import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text, RoundedBox } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

const STEPS = [
  { label: 'Collect', icon: '⛏️', desc: 'Gather massive raw data from various sources.', color: '#ffd700' },
  { label: 'Clean', icon: '🧹', desc: 'Remove noise, errors, and duplicates from datasets.', color: '#00f0ff' },
  { label: 'Analyze', icon: '🔬', desc: 'Apply algorithms to detect patterns and anomalies.', color: '#ff00ff' },
  { label: 'Extract', icon: '💎', desc: 'Uncover actionable insights and hidden knowledge.', color: '#00ff88' },
];

/* ── 3D Mining Scene ─────────────────────────────────────── */
function DataGem({ position, color, size, delay }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + delay;
    ref.current.rotation.y = t * 0.5;
    ref.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[size, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

/* Floating data particles that get "mined" */
function MiningParticle({ index }) {
  const ref = useRef();
  const speed = 0.3 + Math.random() * 0.3;
  const radius = 3 + Math.random() * 2;
  const offset = index * 1.2;
  const yOffset = (Math.random() - 0.5) * 3;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const angle = t * speed + offset;
    ref.current.position.x = Math.cos(angle) * radius;
    ref.current.position.z = Math.sin(angle) * radius;
    ref.current.position.y = yOffset + Math.sin(t * 0.5 + index) * 0.5;
    ref.current.material.opacity = 0.3 + Math.sin(t * 2 + index) * 0.2;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.12, 0.12, 0.12]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.3} />
    </mesh>
  );
}

/* Pickaxe shape */
function Pickaxe() {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = Math.sin(t * 1.5) * 0.3 - 0.5;
  });

  return (
    <group ref={ref} position={[0, 0.5, 0]}>
      {/* Handle */}
      <mesh position={[0, -0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2, 8]} />
        <meshStandardMaterial color="#8B4513" emissive="#8B4513" emissiveIntensity={0.1} metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.2, 1.2, 4]} />
        <meshStandardMaterial color="#aaa" emissive="#ffd700" emissiveIntensity={0.2} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function MiningScene() {
  return (
    <>
      {/* Central mining area - large glowing data gem */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
        <DataGem position={[0, 0, 0]} color="#ffd700" size={0.8} delay={0} />
      </Float>

      {/* Surrounding smaller gems */}
      <DataGem position={[-2, 1, 1]} color="#00f0ff" size={0.35} delay={1} />
      <DataGem position={[2.5, -0.5, -1]} color="#ff00ff" size={0.4} delay={2} />
      <DataGem position={[-1.5, -1, -2]} color="#00ff88" size={0.3} delay={3} />
      <DataGem position={[1, 1.5, 2]} color="#ff6b35" size={0.25} delay={4} />
      <DataGem position={[2, 0.5, 1.5]} color="#a855f7" size={0.3} delay={5} />

      {/* Animated pickaxe */}
      <Pickaxe />

      {/* Orbiting data particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <MiningParticle key={i} index={i} />
      ))}

      {/* Mining text labels */}
      <Text position={[0, -2.2, 0]} fontSize={0.35} color="#ffd700" anchorX="center" anchorY="top" fontWeight="bold">
        BIG DATA MINING
      </Text>

      <ambientLight intensity={0.25} />
      <pointLight position={[0, 0, 0]} color="#ffd700" intensity={2} distance={8} />
      <pointLight position={[3, 3, 3]} color="#00f0ff" intensity={0.5} distance={10} />
      <pointLight position={[-3, -2, 2]} color="#ff00ff" intensity={0.3} distance={8} />
    </>
  );
}

export default function BigDataMining() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="mining"
      data-section="10"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header with mining themed visuals */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Section 10 — Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            <span className="inline-flex items-center gap-3">
              <motion.span
                animate={inView ? { rotate: [0, -20, 0] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⛏️
              </motion.span>
              Big Data{' '}
              <span className="gradient-text">Mining</span>
              <motion.span
                animate={inView ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💎
              </motion.span>
            </span>
          </h2>
        </motion.div>

        {/* Definition */}
        <motion.div
          className="glass rounded-2xl p-6 neon-border max-w-3xl mx-auto mb-10 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {/* Animated accent bars */}
          <motion.div
            className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-yellow-400 via-purple-500 to-cyan-400"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-yellow-400"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <p className="text-sm md:text-base text-white/50 leading-relaxed">
            <span className="text-cyber-neon font-semibold">Big Data Mining</span> refers to{' '}
            <span className="text-white font-semibold">extraction techniques</span> performed on
            large data sets to retrieve{' '}
            <span className="text-cyber-pink font-semibold">useful patterns and information</span>{' '}
            that would otherwise be difficult to discover.
          </p>
        </motion.div>

        {/* 3D Mining Scene */}
        <motion.div
          className="w-full h-[350px] md:h-[420px] mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Canvas camera={{ position: [0, 2, 8], fov: 50 }} dpr={[1, 1.5]}>
            <Suspense fallback={null}>
              <MiningScene />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Mining Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.label}
              className="glass glass-interactive rounded-2xl p-6 neon-border relative overflow-hidden group text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              {/* Colored top bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ backgroundColor: step.color }} />

              {/* Glow */}
              <motion.div
                className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity"
                style={{ backgroundColor: step.color }}
              />

              <span className="absolute top-3 right-4 text-4xl font-display font-bold text-white/[0.04]">
                0{i + 1}
              </span>

              <motion.span
                className="text-4xl block"
                animate={inView ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                {step.icon}
              </motion.span>

              <h4
                className="text-lg font-display font-bold mt-3 mb-2"
                style={{ color: step.color }}
              >
                {step.label}
              </h4>
              <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>

              {/* Arrow connector */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-xl z-10" style={{ color: step.color + '50' }}>
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
