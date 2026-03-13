/* ============================================================
   3D Component: Expanding Cube
   Cube that grows from small cubes to visualize data expansion
   ============================================================ */
import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function SmallCube({ position, delay, active }) {
  const ref = useRef();
  const [scale, setScale] = useState(0);

  useFrame(({ clock }) => {
    if (!active) return;
    const t = clock.getElapsedTime();
    const progress = Math.min(1, Math.max(0, (t - delay) * 0.8));
    const eased = 1 - Math.pow(1 - progress, 3);
    setScale(eased);

    if (ref.current) {
      ref.current.scale.setScalar(eased * 0.9);
      ref.current.material.opacity = 0.4 + eased * 0.4;
      ref.current.material.emissiveIntensity = 0.3 + Math.sin(t * 2 + delay) * 0.2;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[0.45, 0.45, 0.45]} />
      <meshStandardMaterial
        color="#00f0ff"
        emissive="#00f0ff"
        emissiveIntensity={0.3}
        transparent
        opacity={0.5}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

export default function ExpandingCube({ active = false }) {
  const groupRef = useRef();
  const size = 4; // 4x4x4 grid

  const cubes = useMemo(() => {
    const arr = [];
    const offset = (size - 1) / 2;
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        for (let z = 0; z < size; z++) {
          const dist = Math.sqrt(
            Math.pow(x - offset, 2) +
            Math.pow(y - offset, 2) +
            Math.pow(z - offset, 2)
          );
          arr.push({
            position: [(x - offset) * 0.55, (y - offset) * 0.55, (z - offset) * 0.55],
            delay: dist * 0.3,
          });
        }
      }
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.15;
      groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.2;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef}>
        {cubes.map((cube, i) => (
          <SmallCube
            key={i}
            position={cube.position}
            delay={cube.delay}
            active={active}
          />
        ))}
        {/* Core glow */}
        <pointLight color="#00f0ff" intensity={2} distance={5} />
      </group>
    </Float>
  );
}
