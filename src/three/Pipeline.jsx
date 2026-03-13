/* ============================================================
   3D Component: Data Mining Pipeline
   Visualizes: Raw Data → Processing → Pattern Detection → Insights
   ============================================================ */
import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, MeshDistortMaterial, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const STAGES = [
  { label: 'Raw Data',          x: -6, color: '#666666' },
  { label: 'Processing',        x: -2, color: '#00f0ff' },
  { label: 'Pattern Detection', x: 2,  color: '#ff00ff' },
  { label: 'Insights',          x: 6,  color: '#ffd700' },
];

function DataCube({ startX, speed, delay, active }) {
  const ref = useRef();
  const startTime = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current || !active) return;
    const t = clock.getElapsedTime();
    if (!startTime.current) startTime.current = t;

    const elapsed = t - startTime.current - delay;
    if (elapsed < 0) {
      ref.current.visible = false;
      return;
    }
    ref.current.visible = true;

    const progress = (elapsed * speed) % 1;
    const x = -8 + progress * 16;
    ref.current.position.x = x;
    ref.current.position.y = Math.sin(elapsed * 3) * 0.2;
    ref.current.rotation.x = elapsed * 2;
    ref.current.rotation.z = elapsed * 1.5;

    // Color transition along pipeline
    const hue = progress * 0.5;
    ref.current.material.color.setHSL(hue, 0.8, 0.5);
    ref.current.material.emissive.setHSL(hue, 0.8, 0.3);
    
    // Scale: small at start → larger at end
    const s = 0.1 + progress * 0.15;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref} visible={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#666"
        emissive="#666"
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
        metalness={0.6}
        roughness={0.3}
      />
    </mesh>
  );
}

function PipelineStage({ stage, index }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.5 + index * 0.8) * 0.1;
  });

  return (
    <group ref={ref} position={[stage.x, 0, 0]}>
      {/* Stage cylinder */}
      <mesh>
        <cylinderGeometry args={[0.8, 0.8, 0.3, 32]} />
        <meshStandardMaterial
          color={stage.color}
          emissive={stage.color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Ring glow */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.02, 16, 64]} />
        <meshBasicMaterial color={stage.color} transparent opacity={0.6} />
      </mesh>

      <Text
        position={[0, -1, 0]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="top"
      >
        {stage.label}
      </Text>

      <pointLight color={stage.color} intensity={0.5} distance={3} />
    </group>
  );
}

export default function Pipeline({ active = false }) {
  // Connection beams between stages
  return (
    <group>
      {STAGES.map((stage, i) => (
        <PipelineStage key={stage.label} stage={stage} index={i} />
      ))}

      {/* Connection lines */}
      {STAGES.slice(0, -1).map((stage, i) => {
        const nextStage = STAGES[i + 1];
        return (
          <mesh key={`line-${i}`} position={[(stage.x + nextStage.x) / 2, 0, 0]}>
            <boxGeometry args={[nextStage.x - stage.x - 1.6, 0.02, 0.02]} />
            <meshBasicMaterial
              color="#00f0ff"
              transparent
              opacity={0.3}
            />
          </mesh>
        );
      })}

      {/* Flowing data cubes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <DataCube
          key={i}
          startX={-8}
          speed={0.15 + Math.random() * 0.1}
          delay={i * 0.8}
          active={active}
        />
      ))}

      <ambientLight intensity={0.2} />
    </group>
  );
}
