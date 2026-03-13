/* ============================================================
   3D Component: Globe (kept for compatibility)
   ============================================================ */
import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Text, Line } from '@react-three/drei';
import * as THREE from 'three';

const SOURCES = [
  { label: 'Media', color: '#ff00ff', angle: 0, desc: 'Social media, news, streaming platforms.' },
  { label: 'Cloud', color: '#00f0ff', angle: 1.26, desc: 'Cloud services for distributed datasets.' },
  { label: 'Web', color: '#ffd700', angle: 2.51, desc: 'Web traffic, e-commerce, search engines.' },
  { label: 'IoT', color: '#00ff88', angle: 3.77, desc: 'Sensors, devices, smart systems.' },
  { label: 'Databases', color: '#ff6b35', angle: 5.03, desc: 'Enterprise databases and transaction systems.' },
];

export default function Globe({ onSelectSource }) {
  return (
    <group>
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial color="#0a1628" emissive="#00f0ff" emissiveIntensity={0.05} transparent opacity={0.3} />
      </Sphere>
      <ambientLight intensity={0.2} />
    </group>
  );
}
