/* ============================================================
   Section 8: Primary Sources — Orbiting icon nodes
   Central sphere with 5 orbiting source nodes using icons
   ============================================================ */
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Text, Line, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

const SOURCES = [
  {
    label: 'Cloud',
    icon: '☁️',
    color: '#00f0ff',
    angle: 0,
    desc: 'Cloud services storing and processing massive distributed datasets across global infrastructure.',
  },
  {
    label: 'Web',
    icon: '🌐',
    color: '#ffd700',
    angle: (2 * Math.PI) / 5,
    desc: 'Web traffic, e-commerce, search engines producing continuous data streams and user interactions.',
  },
  {
    label: 'IoT',
    icon: '📡',
    color: '#00ff88',
    angle: (4 * Math.PI) / 5,
    desc: 'Billions of sensors connected to electronic devices — medical devices, meters, and household appliances generating real-time data.',
  },
  {
    label: 'Social Media',
    icon: '💬',
    color: '#ff00ff',
    angle: (6 * Math.PI) / 5,
    desc: 'Social media platforms, news feeds, and streaming services generating petabytes of user content daily.',
  },
  {
    label: 'Databases',
    icon: '🗄️',
    color: '#ff6b35',
    angle: (8 * Math.PI) / 5,
    desc: 'Enterprise databases, data warehouses, and transaction systems storing structured business data.',
  },
];

/* Orbiting source node with icon */
function SourceNode({ source, index, active, selectedIndex, onSelect }) {
  const groupRef = useRef();
  const orbitRadius = 3.2;
  const orbitSpeed = 0.15;
  const isSelected = selectedIndex === index;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const angle = source.angle + t * orbitSpeed;
    const x = Math.cos(angle) * orbitRadius;
    const z = Math.sin(angle) * orbitRadius;
    const y = Math.sin(t * 0.5 + index * 1.2) * 0.3;
    groupRef.current.position.set(x, y, z);
  });

  return (
    <group ref={groupRef} onClick={(e) => { e.stopPropagation(); onSelect(index); }}>
      {/* Glow sphere behind icon */}
      <mesh>
        <sphereGeometry args={[isSelected ? 0.55 : 0.4, 16, 16]} />
        <meshStandardMaterial
          color={source.color}
          emissive={source.color}
          emissiveIntensity={isSelected ? 0.8 : 0.3}
          transparent
          opacity={isSelected ? 0.5 : 0.2}
        />
      </mesh>
      {/* Icon text */}
      <Text
        position={[0, 0, 0.45]}
        fontSize={0.45}
        anchorX="center"
        anchorY="middle"
      >
        {source.icon}
      </Text>
      {/* Label below */}
      <Text
        position={[0, -0.7, 0]}
        fontSize={0.18}
        color={source.color}
        anchorX="center"
        anchorY="top"
        fillOpacity={0.8}
      >
        {source.label}
      </Text>
      <pointLight color={source.color} intensity={isSelected ? 2 : 0.5} distance={3} />
    </group>
  );
}

/* Connection lines from center to nodes */
function ConnectionBeam({ source, index }) {
  const ref = useRef();
  const orbitRadius = 3.2;
  const orbitSpeed = 0.15;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const angle = source.angle + t * orbitSpeed;
    const x = Math.cos(angle) * orbitRadius;
    const z = Math.sin(angle) * orbitRadius;
    const y = Math.sin(t * 0.5 + index * 1.2) * 0.3;
    const positions = ref.current.geometry.attributes.position;
    positions.setXYZ(0, 0, 0, 0);
    positions.setXYZ(1, x, y, z);
    positions.needsUpdate = true;
  });

  const geom = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(1, 0, 0),
  ]);

  return (
    <line ref={ref} geometry={geom}>
      <lineBasicMaterial color={source.color} transparent opacity={0.12} />
    </line>
  );
}

/* Data particles flowing between center and nodes */
function FlowParticle({ source, index, particleIndex }) {
  const ref = useRef();
  const orbitRadius = 3.2;
  const orbitSpeed = 0.15;
  const speed = 0.3 + particleIndex * 0.15;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const angle = source.angle + t * orbitSpeed;
    const nx = Math.cos(angle) * orbitRadius;
    const nz = Math.sin(angle) * orbitRadius;
    const ny = Math.sin(t * 0.5 + index * 1.2) * 0.3;

    // Particle travels from node to center and back
    const progress = ((t * speed + particleIndex * 0.4) % 2);
    const p = progress < 1 ? progress : 2 - progress; // ping-pong
    ref.current.position.set(nx * (1 - p), ny * (1 - p), nz * (1 - p));
    ref.current.material.opacity = 0.6 - Math.abs(p - 0.5) * 0.8;
    ref.current.scale.setScalar(0.03);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={source.color} transparent opacity={0.4} />
    </mesh>
  );
}

function OrbitScene({ selectedIndex, onSelect }) {
  return (
    <>
      {/* Central data sphere */}
      <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.15}>
        <Sphere args={[0.8, 32, 32]} onClick={() => onSelect(null)}>
          <meshStandardMaterial
            color="#0a1628"
            emissive="#00f0ff"
            emissiveIntensity={0.15}
            transparent
            opacity={0.4}
            wireframe
          />
        </Sphere>
        <pointLight color="#00f0ff" intensity={1.5} distance={6} />
        <Text position={[0, 0, 0.85]} fontSize={0.14} color="#00f0ff" anchorX="center" anchorY="middle" fillOpacity={0.5}>
          BIG DATA
        </Text>
      </Float>

      {/* Connection lines */}
      {SOURCES.map((s, i) => (
        <ConnectionBeam key={`beam-${i}`} source={s} index={i} />
      ))}

      {/* Flow particles */}
      {SOURCES.map((s, i) =>
        [0, 1, 2].map((p) => (
          <FlowParticle key={`flow-${i}-${p}`} source={s} index={i} particleIndex={p} />
        ))
      )}

      {/* Orbiting source nodes */}
      {SOURCES.map((s, i) => (
        <SourceNode
          key={s.label}
          source={s}
          index={i}
          active
          selectedIndex={selectedIndex}
          onSelect={onSelect}
        />
      ))}

      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#ffffff" intensity={0.2} />
    </>
  );
}

export default function PrimarySources() {
  const [ref, inView] = useInView(0.15);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedSource = selectedIndex !== null ? SOURCES[selectedIndex] : null;

  return (
    <section
      id="sources"
      data-section="8"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Section 08 — Origins
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Primary{' '}
            <span className="gradient-text">Sources</span>{' '}of Big Data
          </h2>
          <p className="text-white/30 mt-4 text-sm font-mono">
            Click any orbiting node to explore its role
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* 3D Orbit Scene */}
          <motion.div
            className="w-full h-[400px] md:h-[500px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [0, 2, 8], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <OrbitScene selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Info panel */}
          <div>
            <AnimatePresence mode="wait">
              {selectedSource ? (
                <motion.div
                  key={selectedSource.label}
                  className="glass glass-interactive rounded-2xl p-8 neon-border"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.97 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl">{selectedSource.icon}</span>
                    <h3
                      className="text-2xl md:text-3xl font-display font-bold"
                      style={{ color: selectedSource.color }}
                    >
                      {selectedSource.label}
                    </h3>
                  </div>
                  <p className="text-white/50 leading-relaxed text-lg">{selectedSource.desc}</p>
                  <div className="mt-6 flex justify-start">
                    <motion.div
                      className="h-[2px] rounded-full"
                      style={{ backgroundColor: selectedSource.color + '30' }}
                      initial={{ width: 0 }}
                      animate={{ width: 120 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="glass rounded-2xl p-8 neon-border text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-5xl mb-4">🌍</div>
                  <p className="text-white/30 text-sm font-mono">
                    Click an orbiting source node to learn more
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Source quick list */}
            <div className="flex flex-wrap gap-2 mt-4">
              {SOURCES.map((s, i) => (
                <motion.button
                  key={s.label}
                  onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                    selectedIndex === i ? 'glass-strong' : 'glass hover:bg-white/5'
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08 }}
                >
                  <span className="text-sm">{s.icon}</span>
                  <span className={selectedIndex === i ? 'text-white' : 'text-white/30'}>
                    {s.label}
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
