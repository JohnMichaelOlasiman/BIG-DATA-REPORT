/* ============================================================
   3D Component: Network Graph
   Creates animated connections between data nodes
   ============================================================ */
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NetworkGraph({ nodeCount = 60, radius = 15 }) {
  const linesRef = useRef();
  const nodesRef = useRef();

  const { nodePositions, linePositions, lineColors } = useMemo(() => {
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * radius * 2,
          (Math.random() - 0.5) * radius * 2,
          (Math.random() - 0.5) * radius * 2
        )
      );
    }

    // Connect nearby nodes
    const lines = [];
    const colors = [];
    const maxDist = radius * 0.6;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < maxDist) {
          lines.push(
            nodes[i].x, nodes[i].y, nodes[i].z,
            nodes[j].x, nodes[j].y, nodes[j].z
          );
          const alpha = 1 - dist / maxDist;
          colors.push(0, 0.9 * alpha, 1.0 * alpha, 0, 0.9 * alpha, 1.0 * alpha);
        }
      }
    }

    const nodePos = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      nodePos[i * 3] = n.x;
      nodePos[i * 3 + 1] = n.y;
      nodePos[i * 3 + 2] = n.z;
    });

    return {
      nodePositions: nodePos,
      linePositions: new Float32Array(lines),
      lineColors: new Float32Array(colors),
    };
  }, [nodeCount, radius]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.03;
      linesRef.current.rotation.x = Math.sin(t * 0.02) * 0.1;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y = t * 0.03;
      nodesRef.current.rotation.x = Math.sin(t * 0.02) * 0.1;
    }
  });

  return (
    <group>
      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={lineColors.length / 3}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Nodes */}
      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#00f0ff"
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
