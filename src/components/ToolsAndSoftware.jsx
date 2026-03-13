/* ============================================================
   Section 9: Big Data Tools and Software
   Glowing 3D tech stack wall with hover details
   ============================================================ */
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, RoundedBox } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

const TOOLS = [
  {
    name: 'Hadoop',
    icon: '🐘',
    color: '#ffd700',
    category: 'Distributed Processing',
    desc: 'An open-source framework for distributed storage and processing of large datasets across clusters of commodity hardware using MapReduce.',
    features: ['HDFS distributed storage', 'MapReduce processing', 'Horizontal scalability', 'Fault tolerance'],
  },
  {
    name: 'Apache Spark',
    icon: '⚡',
    color: '#ff6b35',
    category: 'In-Memory Computing',
    desc: 'A unified analytics engine for large-scale data processing with built-in modules for SQL, streaming, machine learning, and graph processing.',
    features: ['100x faster than MapReduce', 'In-memory processing', 'Real-time streaming', 'ML libraries'],
  },
  {
    name: 'NoSQL Databases',
    icon: '🗃️',
    color: '#00ff88',
    category: 'Non-Relational Storage',
    desc: 'Database systems designed for unstructured and semi-structured data — including MongoDB, Cassandra, Redis, and Neo4j.',
    features: ['Flexible schemas', 'Horizontal scaling', 'High availability', 'Document/Key-value/Graph'],
  },
  {
    name: 'Cloud Platforms',
    icon: '☁️',
    color: '#00f0ff',
    category: 'Infrastructure',
    desc: 'Major cloud providers (AWS, Azure, GCP) offer managed Big Data services — from storage to analytics to machine learning pipelines.',
    features: ['Elastic scaling', 'Managed services', 'Pay-per-use', 'Global infrastructure'],
  },
  {
    name: 'Analytics Tools',
    icon: '📊',
    color: '#ff00ff',
    category: 'Visualization & Analysis',
    desc: 'Tools like Tableau, Power BI, and Apache Superset transform raw data into visual insights through dashboards, reports, and interactive charts.',
    features: ['Interactive dashboards', 'Real-time analytics', 'Drag-and-drop UI', 'AI-powered insights'],
  },
];

/* 3D Tech Wall - floating blocks */
function ToolBlock({ tool, index, total, active, onClick }) {
  const ref = useRef();
  // Circular arrangement sized to fit all 5 tools in view
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const radius = 3.2;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.4 + index * 0.9) * 0.2;
    ref.current.rotation.y = active ? t * 0.5 : Math.sin(t * 0.2 + index) * 0.1;
    const s = active ? 1.3 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.06);
  });

  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  return (
    <group ref={ref} position={[x, 0, z]} onClick={onClick}>
      <RoundedBox args={[1.4, 1.4, 0.25]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color={tool.color}
          emissive={tool.color}
          emissiveIntensity={active ? 0.6 : 0.15}
          metalness={0.7}
          roughness={0.3}
          transparent
          opacity={active ? 0.8 : 0.4}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.15]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {tool.icon}
      </Text>
      <Text
        position={[0, -1.05, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="top"
      >
        {tool.name}
      </Text>
      <pointLight color={tool.color} intensity={active ? 2 : 0.3} distance={4} />
    </group>
  );
}

function ToolsScene({ activeIndex, onSelect }) {
  return (
    <>
      {TOOLS.map((tool, i) => (
        <ToolBlock
          key={tool.name}
          tool={tool}
          index={i}
          total={TOOLS.length}
          active={activeIndex === i}
          onClick={() => onSelect(i)}
        />
      ))}
      <ambientLight intensity={0.25} />
      <pointLight position={[0, 5, 5]} color="#ffffff" intensity={0.3} />
    </>
  );
}

export default function ToolsAndSoftware() {
  const [ref, inView] = useInView(0.15);
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="tools"
      data-section="9"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Technology
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Big Data{' '}
            <span className="gradient-text">Tools & Software</span>
          </h2>
          <p className="text-white/30 mt-4 text-sm font-mono">
            Click on any tool to explore its capabilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* 3D Tech Wall */}
          <motion.div
            className="w-full h-[400px] md:h-[500px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [0, 1.5, 10], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <ToolsScene activeIndex={activeIndex} onSelect={setActiveIndex} />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Info panel */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {activeIndex !== null ? (
                <motion.div
                  key={activeIndex}
                  className="glass glass-interactive tilt-hover rounded-2xl p-8 neon-border"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-3xl">{TOOLS[activeIndex].icon}</span>
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: TOOLS[activeIndex].color + '15',
                        color: TOOLS[activeIndex].color,
                      }}
                    >
                      {TOOLS[activeIndex].category}
                    </span>
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-display font-bold mb-3"
                    style={{ color: TOOLS[activeIndex].color }}
                  >
                    {TOOLS[activeIndex].name}
                  </h3>
                  <p className="text-white/50 leading-relaxed mb-4">{TOOLS[activeIndex].desc}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-white/25 tracking-wider">KEY FEATURES</p>
                    {TOOLS[activeIndex].features.map((f, i) => (
                      <motion.div
                        key={f}
                        className="flex items-center gap-2 text-sm text-white/40"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: TOOLS[activeIndex].color }}
                        />
                        {f}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="glass rounded-2xl p-8 neon-border text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-5xl mb-4">🛠️</div>
                  <p className="text-white/30 text-sm font-mono">Click a tool block to see details</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tool quick list */}
            <div className="flex flex-wrap gap-2">
              {TOOLS.map((t, i) => (
                <motion.button
                  key={t.name}
                  onClick={() => setActiveIndex(i)}
                  className={`
                    flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono
                    transition-all duration-300
                    ${activeIndex === i ? 'glass-strong' : 'glass hover:bg-white/5'}
                  `}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08 }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: t.color,
                      boxShadow: activeIndex === i ? `0 0 6px ${t.color}` : 'none',
                    }}
                  />
                  <span className={activeIndex === i ? 'text-white' : 'text-white/30'}>
                    {t.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
