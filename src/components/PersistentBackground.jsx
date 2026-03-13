/* ============================================================
   Persistent 3D Background System
   Always-on 3D environment that runs behind all sections.
   - Multi-layer floating particles (cyan / magenta / gold)
   - Network connection lines
   - Fog for depth
   - Scroll-driven camera drift
   - Section-aware accent lighting
   ============================================================ */
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Floating Particle Layer ────────────────────────────── */
function Particles({ count, color, spread, speed, size, opacity }) {
  const ref = useRef();

  const [positions, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return [pos, ph];
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const p = phases[i];
      arr[i * 3 + 1] += Math.sin(t * speed + p) * 0.002;
      arr[i * 3]     += Math.cos(t * speed * 0.7 + p) * 0.001;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = t * 0.006 * speed;
    ref.current.rotation.x = Math.sin(t * 0.004) * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Network Connection Lines ───────────────────────────── */
function ConnectionLines({ nodeCount, spread }) {
  const ref = useRef();

  const { positions, colors } = useMemo(() => {
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread * 0.4
        )
      );
    }
    const lines = [];
    const cols = [];
    const maxDist = spread * 0.35;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = nodes[i].distanceTo(nodes[j]);
        if (d < maxDist) {
          lines.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z
          );
          const a = (1 - d / maxDist) * 0.5;
          cols.push(0, 0.94 * a, a, 0, 0.94 * a, a);
        }
      }
    }
    return {
      positions: new Float32Array(lines),
      colors: new Float32Array(cols),
    };
  }, [nodeCount, spread]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.012;
    ref.current.rotation.x = Math.sin(t * 0.008) * 0.025;
  });

  if (positions.length === 0) return null;

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.07}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

/* ── Star Field (lightweight points) ────────────────────── */
function StarField({ count }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 60 + Math.random() * 80;
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── Ambient Camera Controller ──────────────────────────── */
function AmbientCamera({ scrollProgress }) {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    // Slow continuous drift
    camera.position.x = Math.sin(t * 0.04) * 3;
    camera.position.y = Math.cos(t * 0.025) * 2;
    // Scroll pushes depth and slightly shifts Y
    camera.position.z = 28 - scrollProgress * 10;
    camera.rotation.z = Math.sin(t * 0.015) * 0.008;
  });
  return null;
}

/* ── Dynamic Accent Light ───────────────────────────────── */
function AccentLight({ scrollProgress }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const hue = (0.52 + scrollProgress * 0.35) % 1; // cyan → magenta shift
    ref.current.color.setHSL(hue, 0.7, 0.5);
    ref.current.intensity = 0.25 + Math.sin(clock.getElapsedTime() * 0.4) * 0.08;
  });
  return <pointLight ref={ref} position={[6, 4, 15]} distance={55} />;
}

/* ── Floating Geometric Debris ──────────────────────────── */
function FloatingDebris() {
  const groupRef = useRef();
  const debris = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      pos: [
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 15 - 5,
      ],
      size: 0.15 + Math.random() * 0.25,
      speed: 0.1 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
    })),
  []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const d = debris[i];
      child.rotation.x = t * d.speed;
      child.rotation.z = t * d.speed * 0.7;
      child.position.y = d.pos[1] + Math.sin(t * 0.3 + d.phase) * 0.8;
    });
  });

  return (
    <group ref={groupRef}>
      {debris.map((d, i) => (
        <mesh key={i} position={d.pos}>
          <boxGeometry args={[d.size, d.size, d.size]} />
          <meshBasicMaterial
            color={['#00f0ff', '#ff00ff', '#ffd700'][i % 3]}
            transparent
            opacity={0.08}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Main Background Component ──────────────────────────── */
export default function PersistentBackground({ scrollProgress = 0 }) {
  return (
    <div className="fixed inset-0 z-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 28], fov: 60, near: 0.1, far: 200 }}
        dpr={[1, 1]}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
      >
        <color attach="background" args={['#030014']} />
        <fog attach="fog" args={['#030014', 12, 65]} />

        <AmbientCamera scrollProgress={scrollProgress} />

        {/* Star layer (far background) */}
        <StarField count={1500} />

        {/* Data particles — 3 layers */}
        <Particles count={200} color="#00f0ff" spread={55} speed={0.25} size={0.07} opacity={0.35} />
        <Particles count={150} color="#ff00ff" spread={50} speed={0.18} size={0.055} opacity={0.28} />
        <Particles count={80}  color="#ffd700" spread={40} speed={0.12} size={0.08}  opacity={0.22} />

        {/* Network mesh */}
        <ConnectionLines nodeCount={30} spread={35} />

        {/* Floating wireframe cubes */}
        <FloatingDebris />

        {/* Lighting */}
        <AccentLight scrollProgress={scrollProgress} />
        <ambientLight intensity={0.04} />
        <pointLight position={[-8, -5, 10]} color="#ff00ff" intensity={0.1} distance={40} />
      </Canvas>
    </div>
  );
}
