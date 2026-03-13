/* ============================================================
   Section 3: Real-World Examples — 3D Interactive Objects
   Stock Market, Facebook Logo, Jet Plane
   ============================================================ */
import { Suspense, useState, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

const EXAMPLES = [
  {
    title: 'Stock Exchange',
    subtitle: 'New York Stock Exchange',
    stat: '~1 TB',
    statLabel: 'of new trade data per day',
    desc: 'The NYSE generates about 1 terabyte of new trade data every single day — stock prices, transaction records, order books, and market sentiment analyzed in real-time.',
    color: '#00f0ff',
    shape: 'stock',
  },
  {
    title: 'Social Media',
    subtitle: 'Facebook & Social Platforms',
    stat: '500+ TB',
    statLabel: 'of data ingested daily',
    desc: 'Facebook alone ingests more than 500 terabytes of new data every day — posts, photos, videos, messages, likes, and interaction metadata from billions of users worldwide.',
    color: '#4267B2',
    shape: 'facebook',
  },
  {
    title: 'Jet Engine',
    subtitle: 'Aviation & IoT Sensors',
    stat: '10+ TB',
    statLabel: 'of data in 30 min of flight',
    desc: 'A single jet engine generates over 10 terabytes of data in just 30 minutes of flight time — thousands of sensors streaming temperature, pressure, vibration, and performance data.',
    color: '#ffd700',
    shape: 'jet',
  },
];

/* ── 3D Stock Market Chart ─────────────────────────────── */
function StockMarket({ isActive }) {
  const groupRef = useRef();
  const barsRef = useRef([]);

  const barData = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      height: 0.3 + Math.random() * 2,
      x: (i - 10) * 0.35,
      green: Math.random() > 0.4,
    }));
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.15;

    barsRef.current.forEach((bar, i) => {
      if (!bar) return;
      const wave = Math.sin(t * 1.5 + i * 0.4) * 0.3;
      const baseH = barData[i].height;
      bar.scale.y = baseH + wave;
      bar.position.y = (baseH + wave) / 2;
    });
  });

  const linePoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const x = (i - 20) * 0.18;
      const y = Math.sin(i * 0.3) * 0.5 + Math.cos(i * 0.15) * 0.8 + 1.5;
      pts.push(new THREE.Vector3(x, y, 0.5));
    }
    return pts;
  }, []);

  const lineCurve = useMemo(() => new THREE.CatmullRomCurve3(linePoints), [linePoints]);
  const lineGeometry = useMemo(() => {
    const pts = lineCurve.getPoints(80);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [lineCurve]);

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Base grid */}
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[8, 4]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.03} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`grid-h-${i}`} position={[0, i * 0.6, -0.1]}>
            <boxGeometry args={[8, 0.005, 0.005]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.1} />
          </mesh>
        ))}
        {/* Candlestick bars */}
        {barData.map((bar, i) => (
          <mesh key={i} ref={(el) => (barsRef.current[i] = el)} position={[bar.x, bar.height / 2, 0]}>
            <boxGeometry args={[0.15, 1, 0.15]} />
            <meshStandardMaterial
              color={bar.green ? '#00ff88' : '#ff4444'}
              emissive={bar.green ? '#00ff88' : '#ff4444'}
              emissiveIntensity={isActive ? 0.6 : 0.2}
              metalness={0.6}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
        {/* Moving line chart */}
        <line geometry={lineGeometry}>
          <lineBasicMaterial color="#00f0ff" transparent opacity={0.7} />
        </line>
        <Text position={[-3.5, -0.3, 0]} fontSize={0.15} color="#00f0ff" anchorX="center">
          TIME →
        </Text>
        <pointLight color="#00f0ff" intensity={isActive ? 3 : 1} distance={8} />
      </group>
    </Float>
  );
}

/* ── 3D Facebook Logo ──────────────────────────────────── */
function FacebookLogo({ isActive }) {
  const groupRef = useRef();
  const particlesRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.3;
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(t * 2 + i) * 0.002;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const fShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.4, -1.2);
    shape.lineTo(-0.05, -1.2);
    shape.lineTo(-0.05, -0.15);
    shape.lineTo(0.5, -0.15);
    shape.lineTo(0.5, 0.15);
    shape.lineTo(-0.05, 0.15);
    shape.lineTo(-0.05, 0.8);
    shape.lineTo(0.5, 0.8);
    shape.lineTo(0.5, 1.1);
    shape.lineTo(-0.05, 1.1);
    shape.lineTo(-0.15, 1.2);
    shape.lineTo(-0.4, 1.2);
    shape.lineTo(-0.4, -1.2);
    return shape;
  }, []);

  const particlePositions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < 100; i++) {
      pos.push((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5);
    }
    return new Float32Array(pos);
  }, []);

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef}>
        <mesh position={[0, 0, -0.2]}>
          <boxGeometry args={[2.8, 2.8, 0.3]} />
          <meshStandardMaterial
            color="#4267B2"
            emissive="#4267B2"
            emissiveIntensity={isActive ? 0.5 : 0.2}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh position={[0.1, 0, 0]}>
          <extrudeGeometry args={[fShape, { depth: 0.35, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03 }]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={isActive ? 0.3 : 0.1} metalness={0.5} roughness={0.3} />
        </mesh>
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={100} array={particlePositions} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial color="#4267B2" size={0.04} transparent opacity={0.4} />
        </points>
        <pointLight color="#4267B2" intensity={isActive ? 3 : 1} distance={8} />
      </group>
    </Float>
  );
}

/* ── 3D Jet Plane ──────────────────────────────────────── */
function DataStreamParticle({ index, isActive }) {
  const ref = useRef();
  const side = index % 2 === 0 ? -0.8 : 0.8;
  const offset = index * 0.3;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const progress = ((t * 1.5 + offset) % 2);
    ref.current.position.y = -0.8 - progress;
    ref.current.position.x = side + Math.sin(t * 3 + index) * 0.1;
    ref.current.position.z = 0.15;
    ref.current.material.opacity = isActive ? Math.max(0, 0.6 - progress * 0.3) : 0.1;
    const s = 0.03 + (1 - progress / 2) * 0.03;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#ffd700" transparent opacity={0.3} />
    </mesh>
  );
}

function JetPlane({ isActive }) {
  const groupRef = useRef();
  const trailRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.4;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.1;
    if (trailRef.current) {
      trailRef.current.material.opacity = 0.15 + Math.sin(t * 3) * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef}>
        {/* Fuselage */}
        <mesh>
          <cylinderGeometry args={[0.15, 0.25, 3, 12]} />
          <meshStandardMaterial color="#c0c0c0" emissive="#ffd700" emissiveIntensity={isActive ? 0.2 : 0.05} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Nose cone */}
        <mesh position={[0, 1.7, 0]}>
          <coneGeometry args={[0.15, 0.6, 12]} />
          <meshStandardMaterial color="#e0e0e0" emissive="#ffd700" emissiveIntensity={0.1} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Wings */}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[3.5, 0.06, 0.7]} />
          <meshStandardMaterial color="#b0b0b0" emissive="#ffd700" emissiveIntensity={isActive ? 0.15 : 0.05} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Tail horizontal */}
        <mesh position={[0, -1.3, 0]}>
          <boxGeometry args={[1.4, 0.04, 0.35]} />
          <meshStandardMaterial color="#b0b0b0" emissive="#ffd700" emissiveIntensity={0.1} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Tail vertical */}
        <mesh position={[0, -1, 0]}>
          <boxGeometry args={[0.04, 0.8, 0.6]} />
          <meshStandardMaterial color="#b0b0b0" emissive="#ffd700" emissiveIntensity={0.1} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Engine L */}
        <mesh position={[-0.8, 0, 0.15]}>
          <cylinderGeometry args={[0.12, 0.12, 0.5, 8]} />
          <meshStandardMaterial color="#888" emissive="#ff6600" emissiveIntensity={isActive ? 0.5 : 0.2} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Engine R */}
        <mesh position={[0.8, 0, 0.15]}>
          <cylinderGeometry args={[0.12, 0.12, 0.5, 8]} />
          <meshStandardMaterial color="#888" emissive="#ff6600" emissiveIntensity={isActive ? 0.5 : 0.2} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Engine glow */}
        <mesh ref={trailRef} position={[-0.8, -0.5, 0.15]}>
          <coneGeometry args={[0.1, 0.8, 8]} />
          <meshBasicMaterial color="#ff6600" transparent opacity={0.2} />
        </mesh>
        <mesh position={[0.8, -0.5, 0.15]}>
          <coneGeometry args={[0.1, 0.8, 8]} />
          <meshBasicMaterial color="#ff6600" transparent opacity={0.2} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => (
          <DataStreamParticle key={i} index={i} isActive={isActive} />
        ))}
        <pointLight color="#ffd700" intensity={isActive ? 3 : 1} distance={8} />
      </group>
    </Float>
  );
}

/* ── Model Switcher ────────────────────────────────────── */
function ExampleModel({ example, isActive }) {
  return (
    <group>
      {example.shape === 'stock' && <StockMarket isActive={isActive} />}
      {example.shape === 'facebook' && <FacebookLogo isActive={isActive} />}
      {example.shape === 'jet' && <JetPlane isActive={isActive} />}
    </group>
  );
}

export default function RealWorldExamples() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, inView] = useInView(0.2);
  const active = EXAMPLES[activeIndex];

  return (
    <section
      id="examples"
      data-section="2"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Section 02 — Applications
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Examples of{' '}
            <span className="gradient-text">Big Data</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="w-full h-[400px] md:h-[500px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <ExampleModel example={active} isActive={true} />
                <ambientLight intensity={0.3} />
                <directionalLight position={[3, 3, 3]} intensity={0.5} />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
              </Suspense>
            </Canvas>
          </motion.div>

          <div className="space-y-6">
            <div className="flex gap-3 flex-wrap">
              {EXAMPLES.map((ex, i) => (
                <motion.button
                  key={ex.title}
                  onClick={() => setActiveIndex(i)}
                  className={`px-4 py-2 rounded-full text-sm font-mono transition-all duration-300 ${activeIndex === i ? 'glass-strong neon-border text-white' : 'glass text-white/40 hover:text-white/60'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  {ex.title}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.title}
                className="glass glass-interactive tilt-hover rounded-2xl p-8 neon-border"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-xs font-mono tracking-wider" style={{ color: active.color + '99' }}>
                  {active.subtitle}
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-bold mt-1 mb-4">{active.title}</h3>
                <div className="mb-6">
                  <span className="text-3xl md:text-4xl font-mono font-bold" style={{ color: active.color }}>
                    {active.stat}
                  </span>
                  <span className="text-sm text-white/30 ml-2">{active.statLabel}</span>
                </div>
                <p className="text-white/40 leading-relaxed">{active.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
