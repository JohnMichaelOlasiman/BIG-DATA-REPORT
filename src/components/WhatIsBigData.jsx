/* ============================================================
   Section 1: What Is Big Data — 3D Exponential Growth Sphere
   Minimal text, 3D visualization of data growing exponentially
   ============================================================ */
import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

/* ── 3D Data Growth Sphere ──────────────────────────────── */
/* Particles start clustered at center then expand outward
   over time, visualizing exponential data growth */

function GrowingParticle({ index, total, active }) {
  const ref = useRef();
  const startTime = useRef(null);
  const speed = useMemo(() => 0.3 + Math.random() * 0.7, []);
  const axis = useMemo(() => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    return new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta),
      Math.sin(phi) * Math.sin(theta),
      Math.cos(phi)
    );
  }, []);
  const hue = useMemo(() => (index / total) * 0.5 + 0.45, [index, total]);

  useFrame(({ clock }) => {
    if (!ref.current || !active) return;
    const t = clock.getElapsedTime();
    if (!startTime.current) startTime.current = t;
    const elapsed = t - startTime.current;

    // Exponential growth: particles expand outward exponentially then loop
    const cycle = (elapsed * speed * 0.15) % 1;
    const radius = Math.pow(cycle, 2) * 4; // exponential feel
    ref.current.position.copy(axis.clone().multiplyScalar(radius));

    // Pulse size
    const s = 0.03 + cycle * 0.06;
    ref.current.scale.setScalar(s);

    // Color shifts as it moves outward
    ref.current.material.color.setHSL(hue, 0.8, 0.4 + cycle * 0.3);
    ref.current.material.emissive.setHSL(hue, 0.9, 0.2 + cycle * 0.3);
    ref.current.material.opacity = 0.9 - cycle * 0.6;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial
        color="#00f0ff"
        emissive="#00f0ff"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

/* Outer shell rings showing scale */
function ExpansionRing({ radius, speed }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = t * speed * 0.5;
    ref.current.rotation.z = t * speed * 0.3;
    ref.current.material.opacity = 0.06 + Math.sin(t * speed) * 0.04;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.01, 16, 64]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.08} />
    </mesh>
  );
}

function DataGrowthScene({ active }) {
  const groupRef = useRef();
  const particleCount = 200;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <>
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.2}>
        <group ref={groupRef}>
          {/* Core glow */}
          <mesh>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#00f0ff"
              emissiveIntensity={1.5}
              transparent
              opacity={0.6}
            />
          </mesh>
          <pointLight color="#00f0ff" intensity={3} distance={8} />

          {/* Growing particles */}
          {Array.from({ length: particleCount }).map((_, i) => (
            <GrowingParticle key={i} index={i} total={particleCount} active={active} />
          ))}

          {/* Expansion rings */}
          <ExpansionRing radius={1.5} speed={0.3} />
          <ExpansionRing radius={2.5} speed={-0.2} />
          <ExpansionRing radius={3.5} speed={0.15} />
        </group>
      </Float>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} color="#00f0ff" intensity={0.4} />
    </>
  );
}

export default function WhatIsBigData() {
  const [ref, inView] = useInView(0.2);

  return (
    <section
      id="what"
      data-section="1"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* 3D Exponential Growth Sphere */}
        <motion.div
          className="w-full h-[400px] md:h-[500px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
            <Suspense fallback={null}>
              <DataGrowthScene active={inView} />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Text content — minimal */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div>
            <motion.span
              className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              Section 01 — Definition
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2 leading-tight">
              What is{' '}
              <span className="gradient-text">Big Data</span>?
            </h2>
          </div>

          {/* Core definition — concise */}
          <div className="glass rounded-2xl p-6 neon-border">
            <p className="text-lg md:text-xl text-white/60 leading-relaxed">
              A{' '}
              <span className="text-white font-semibold">massive collection of data</span>{' '}
              that is{' '}
              <span className="text-cyber-pink font-semibold">growing exponentially</span>{' '}
              over time — so large and complex that{' '}
              <span className="text-yellow-400 font-semibold">traditional tools</span>{' '}
              cannot process it efficiently.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
