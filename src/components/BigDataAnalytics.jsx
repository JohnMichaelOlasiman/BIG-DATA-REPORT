/* ============================================================
   Section 4: Big Data Analytics
   3D animated analytics chart with floating data particles
   ============================================================ */
import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

/* ── 3D Bar Chart ────────────────────────────────────────── */
const BAR_DATA = [
  { label: 'Q1', value: 0.4, color: '#00f0ff' },
  { label: 'Q2', value: 0.65, color: '#00d4ff' },
  { label: 'Q3', value: 0.55, color: '#ff00ff' },
  { label: 'Q4', value: 0.85, color: '#ff00dd' },
  { label: 'Q5', value: 0.7, color: '#ffd700' },
  { label: 'Q6', value: 0.95, color: '#ffcc00' },
  { label: 'Q7', value: 0.6, color: '#00ff88' },
  { label: 'Q8', value: 1.0, color: '#00ff66' },
];

function AnimatedBar({ x, value, color, index, active }) {
  const ref = useRef();
  const targetHeight = value * 3;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    // Animate height with a wave
    const wave = Math.sin(t * 0.8 + index * 0.5) * 0.15;
    const h = active ? targetHeight + wave : 0.01;
    ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, h, 0.04);
    ref.current.position.y = ref.current.scale.y / 2;
  });

  return (
    <group position={[x, 0, 0]}>
      <mesh ref={ref} scale={[1, 0.01, 1]}>
        <boxGeometry args={[0.35, 1, 0.35]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.6}
          roughness={0.3}
          transparent
          opacity={0.75}
        />
      </mesh>
      <Text position={[0, -0.3, 0]} fontSize={0.18} color="white" anchorX="center" anchorY="top" fillOpacity={0.4}>
        {BAR_DATA[index].label}
      </Text>
      <pointLight color={color} intensity={0.5} distance={2} position={[0, targetHeight, 0]} />
    </group>
  );
}

/* ── Animated Line Graph overlaid ────────────────────────── */
function LineGraph({ active }) {
  const ref = useRef();
  const points = useMemo(() => {
    return BAR_DATA.map((d, i) => {
      const x = -2.8 + i * 0.8;
      const y = d.value * 3 + 0.2;
      return new THREE.Vector3(x, y, 0.3);
    });
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const positions = ref.current.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const baseY = BAR_DATA[i].value * 3 + 0.2;
      const wave = Math.sin(t * 0.8 + i * 0.5) * 0.15;
      positions.setY(i, active ? baseY + wave : 0);
    }
    positions.needsUpdate = true;
  });

  const lineGeom = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    return geom;
  }, [points]);

  return (
    <line ref={ref} geometry={lineGeom}>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.35} linewidth={1} />
    </line>
  );
}

/* ── Floating data particles ─────────────────────────────── */
function DataParticle({ delay, active }) {
  const ref = useRef();
  const speed = useMemo(() => 0.5 + Math.random() * 0.5, []);
  const offsetY = useMemo(() => Math.random() * 3, []);
  const offsetX = useMemo(() => (Math.random() - 0.5) * 8, []);
  const offsetZ = useMemo(() => (Math.random() - 0.5) * 4, []);

  useFrame(({ clock }) => {
    if (!ref.current || !active) return;
    const t = clock.getElapsedTime();
    const cycle = ((t * speed * 0.1 + delay) % 1);
    ref.current.position.set(
      offsetX + Math.sin(t * 0.3 + delay) * 0.5,
      offsetY + cycle * 4,
      offsetZ
    );
    ref.current.material.opacity = 0.6 - cycle * 0.5;
    const s = 0.02 + (1 - cycle) * 0.03;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial
        color="#00f0ff"
        emissive="#00f0ff"
        emissiveIntensity={0.5}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

/* ── Grid floor ──────────────────────────────────────────── */
function GridFloor() {
  return (
    <gridHelper args={[8, 16, '#00f0ff', '#00f0ff']} position={[0, -0.01, 0]} material-opacity={0.06} material-transparent={true} />
  );
}

function AnalyticsScene({ active }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.1) * 0.15;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {/* 3D Bar chart */}
        {BAR_DATA.map((d, i) => (
          <AnimatedBar
            key={d.label}
            x={-2.8 + i * 0.8}
            value={d.value}
            color={d.color}
            index={i}
            active={active}
          />
        ))}

        {/* Line graph overlay */}
        <LineGraph active={active} />

        {/* Grid floor */}
        <GridFloor />

        {/* Floating particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <DataParticle key={i} delay={i * 0.15} active={active} />
        ))}
      </group>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 6, 4]} color="#ffffff" intensity={0.3} />
    </>
  );
}

export default function BigDataAnalytics() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="analytics"
      data-section="4"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Analysis
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Big Data{' '}
            <span className="gradient-text">Analytics</span>
          </h2>
        </motion.div>

        {/* Definition */}
        <motion.div
          className="glass rounded-2xl p-8 neon-border max-w-4xl mx-auto mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <p className="text-lg md:text-xl text-white/60 leading-relaxed">
            <span className="text-cyber-neon font-semibold">Big Data Analytics</span> examines large
            amounts of data to uncover{' '}
            <span className="text-cyber-pink font-semibold">hidden patterns</span>,{' '}
            <span className="text-yellow-400 font-semibold">correlations</span>, and{' '}
            <span className="text-green-400 font-semibold">actionable insights</span>{' '}
            that enable smarter decision-making.
          </p>
        </motion.div>

        {/* 3D Analytics Chart */}
        <motion.div
          className="w-full h-[400px] md:h-[500px]"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Canvas camera={{ position: [0, 3, 7], fov: 50 }} dpr={[1, 1.5]}>
            <Suspense fallback={null}>
              <AnalyticsScene active={inView} />
            </Suspense>
          </Canvas>
        </motion.div>
      </div>
    </section>
  );
}
