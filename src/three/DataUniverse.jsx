/* ============================================================
   3D Component: Data Universe — Full hero scene
   ============================================================ */
import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';
import ParticleField from './ParticleField';
import NetworkGraph from './NetworkGraph';

export default function DataUniverse({ scrollProgress = 0 }) {
  const groupRef = useRef();

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();

    // Camera zoom-in based on scroll
    camera.position.z = 20 - scrollProgress * 35;
    camera.position.y = scrollProgress * -5;
    camera.rotation.x = scrollProgress * -0.2;

    // Subtle orbit
    camera.position.x = Math.sin(t * 0.1) * 2 * (1 - scrollProgress);

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.015;
    }
  });

  return (
    <>
      {/* Ambient stars background */}
      <Stars
        radius={100}
        depth={80}
        count={3000}
        factor={3}
        saturation={0.1}
        fade
        speed={0.5}
      />

      {/* Main data universe group */}
      <group ref={groupRef}>
        <ParticleField count={400} radius={25} color="#00f0ff" />
        <ParticleField count={200} radius={20} color="#ff00ff" />
        <ParticleField count={100} radius={15} color="#ffd700" />
        <NetworkGraph nodeCount={50} radius={12} />
      </group>

      {/* Central glowing orb */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1.5, 64, 64]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={0.5}
            transparent
            opacity={0.3}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        {/* Outer glow shell */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[2.0, 32, 32]} />
          <meshBasicMaterial
            color="#00f0ff"
            transparent
            opacity={0.05}
            side={THREE.BackSide}
          />
        </mesh>
      </Float>

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} color="#00f0ff" intensity={3} distance={30} />
      <pointLight position={[10, 5, -10]} color="#ff00ff" intensity={1} distance={40} />
      <pointLight position={[-10, -5, 10]} color="#ffd700" intensity={0.5} distance={40} />
    </>
  );
}
