/* ============================================================
   3D Component: Five Vs Ring
   Five orbiting nodes around a central core
   ============================================================ */
import { useRef, useState, useCallback, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const VS_DATA = [
  { label: 'Volume',   color: '#00f0ff', icon: '📦' },
  { label: 'Velocity', color: '#ff00ff', icon: '⚡' },
  { label: 'Variety',  color: '#ffd700', icon: '🎨' },
  { label: 'Veracity', color: '#00ff88', icon: '✓' },
  { label: 'Value',    color: '#ff6b35', icon: '💎' },
];

const DESCRIPTIONS = {
  Volume: 'The sheer amount of data generated every second — from terabytes to exabytes and beyond.',
  Velocity: 'The incredible speed at which data is created, collected, and processed in real-time.',
  Variety: 'Data comes in many forms — structured tables, unstructured text, images, video, and more.',
  Veracity: 'The trustworthiness and accuracy of data — filtering noise from signal.',
  Value: 'Transforming raw data into actionable insights that drive real business decisions.',
};

function VNode({ index, total, color, label, isActive, onClick }) {
  const meshRef = useRef();
  const angle = (index / total) * Math.PI * 2;
  const radius = 4;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const a = angle + t * 0.2;
    meshRef.current.position.x = Math.cos(a) * radius;
    meshRef.current.position.z = Math.sin(a) * radius;
    meshRef.current.position.y = Math.sin(t * 0.5 + index) * 0.5;

    // Dramatic expand when active, shrink when another is active
    const targetScale = isActive ? 2.0 : 0.85;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.07
    );
  });

  return (
    <group ref={meshRef} onClick={onClick}>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 1.2 : 0.4}
          transparent
          opacity={isActive ? 0.95 : 0.65}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      {/* Glow shell for better visibility */}
      <mesh>
        <sphereGeometry args={[0.65, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isActive ? 0.15 : 0.05}
          side={THREE.BackSide}
        />
      </mesh>
      <pointLight color={color} intensity={isActive ? 4 : 0.8} distance={6} />
      <Text
        position={[0, 1, 0]}
        fontSize={isActive ? 0.45 : 0.35}
        color="white"
        anchorX="center"
        anchorY="bottom"
      >
        {label}
      </Text>
    </group>
  );
}

export default function FiveVsRing({ onSelectV }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const coreRef = useRef();

  const handleClick = useCallback((index) => {
    setActiveIndex(index);
    if (onSelectV) onSelectV(VS_DATA[index].label, DESCRIPTIONS[VS_DATA[index].label]);
  }, [onSelectV]);

  useFrame(({ clock }) => {
    if (coreRef.current) {
      const t = clock.getElapsedTime();
      coreRef.current.rotation.y = t * 0.3;
      coreRef.current.rotation.x = t * 0.1;
    }
  });

  return (
    <group>
      {/* Central core */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.2, 1]} />
          <MeshDistortMaterial
            color="#1a0a2e"
            emissive="#00f0ff"
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.1}
            distort={0.3}
            speed={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>
      <pointLight color="#00f0ff" intensity={2} distance={10} />

      {/* Orbiting V nodes */}
      {VS_DATA.map((v, i) => (
        <VNode
          key={v.label}
          index={i}
          total={VS_DATA.length}
          color={v.color}
          label={v.label}
          isActive={activeIndex === i}
          onClick={() => handleClick(i)}
        />
      ))}

      {/* Ring path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4, 0.01, 16, 100]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.15} />
      </mesh>

      <ambientLight intensity={0.2} />
    </group>
  );
}
