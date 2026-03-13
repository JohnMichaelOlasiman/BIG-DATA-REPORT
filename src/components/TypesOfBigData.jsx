/* ============================================================
   Section 5: Types of Big Data — 3D 3×3 Cube Visualization
   Shows Unstructured, Semi-Structured, Structured via 3D cubes
   + Test Your Knowledge classifier game below
   ============================================================ */
import { Suspense, useState, useCallback, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, RoundedBox } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import * as THREE from 'three';

/* ── Type Definitions ────────────────────────────────────── */
const TYPES = [
  {
    id: 'unstructured',
    label: 'Unstructured',
    color: '#ff00ff',
    desc: 'Data with no predefined format or organization — images, videos, social media posts, audio files.',
    arrangement: 'scattered',
  },
  {
    id: 'semi-structured',
    label: 'Semi-Structured',
    color: '#ffd700',
    desc: 'Data with some organizational properties but no rigid schema — JSON, XML, emails, log files.',
    arrangement: 'partial',
  },
  {
    id: 'structured',
    label: 'Structured',
    color: '#00f0ff',
    desc: 'Data organized in a fixed format (rows & columns) — SQL databases, spreadsheets, CSV files.',
    arrangement: 'ordered',
  },
];

/* ── 3D Cube Arrangement ─────────────────────────────────── */
function CubeBlock({ position, color, opacity, isHighlight }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.scale.setScalar(0.9 + Math.sin(t * 1.5 + position[0] + position[1]) * 0.05);
  });

  return (
    <group ref={ref} position={position}>
      <RoundedBox args={[0.85, 0.85, 0.85]} radius={0.08} smoothness={4}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHighlight ? 0.5 : 0.15}
          metalness={0.7}
          roughness={0.3}
          transparent
          opacity={opacity}
        />
      </RoundedBox>
    </group>
  );
}

/* Unstructured: cubes scattered randomly */
function UnstructuredCubes() {
  const groupRef = useRef();
  const positions = useMemo(() => {
    const rng = (seed) => {
      let s = seed;
      return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    };
    const r = rng(42);
    return Array.from({ length: 27 }, () => [
      (r() - 0.5) * 5,
      (r() - 0.5) * 5,
      (r() - 0.5) * 5,
    ]);
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    }
  });

  const colors = ['#ff00ff', '#cc44ff', '#ff66cc', '#aa22dd'];

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <CubeBlock key={i} position={pos} color={colors[i % colors.length]} opacity={0.5 + Math.random() * 0.3} isHighlight={i % 4 === 0} />
      ))}
    </group>
  );
}

/* Semi-Structured: partially organized 3x3 with some cubes displaced */
function SemiStructuredCubes() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    }
  });

  const cubes = useMemo(() => {
    const result = [];
    const rng = (seed) => {
      let s = seed;
      return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    };
    const r = rng(123);
    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        for (let z = 0; z < 3; z++) {
          const basePos = [(x - 1) * 1.1, (y - 1) * 1.1, (z - 1) * 1.1];
          const displaced = r() > 0.55;
          const pos = displaced
            ? [basePos[0] + (r() - 0.5) * 1.5, basePos[1] + (r() - 0.5) * 1.5, basePos[2] + (r() - 0.5) * 1.5]
            : basePos;
          result.push({ pos, isHighlight: displaced });
        }
      }
    }
    return result;
  }, []);

  return (
    <group ref={groupRef}>
      {cubes.map((cube, i) => (
        <CubeBlock
          key={i}
          position={cube.pos}
          color={cube.isHighlight ? '#ffc800' : '#aaa8ff'}
          opacity={0.65}
          isHighlight={cube.isHighlight}
        />
      ))}
    </group>
  );
}

/* Structured: perfectly ordered 3x3 cube */
function StructuredCubes() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    }
  });

  const cubes = useMemo(() => {
    const result = [];
    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        for (let z = 0; z < 3; z++) {
          result.push([(x - 1) * 1.1, (y - 1) * 1.1, (z - 1) * 1.1]);
        }
      }
    }
    return result;
  }, []);

  return (
    <group ref={groupRef}>
      {cubes.map((pos, i) => (
        <CubeBlock
          key={i}
          position={pos}
          color={i % 3 === 0 ? '#ffc800' : '#8888ff'}
          opacity={0.7}
          isHighlight={i % 3 === 0}
        />
      ))}
    </group>
  );
}

function TypeScene({ activeType }) {
  return (
    <>
      {activeType === 'unstructured' && <UnstructuredCubes />}
      {activeType === 'semi-structured' && <SemiStructuredCubes />}
      {activeType === 'structured' && <StructuredCubes />}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} />
    </>
  );
}

/* ── Test Your Knowledge (Classifier) ───────────────────── */
const DATA_ITEMS = [
  { id: 1, label: 'Database Table', icon: '📊', type: 'structured', hint: 'Rows & columns' },
  { id: 2, label: 'XML Document', icon: '📝', type: 'semi-structured', hint: 'Tags but flexible' },
  { id: 3, label: 'Social Media Post', icon: '💬', type: 'unstructured', hint: 'Free-form text' },
  { id: 4, label: 'Spreadsheet', icon: '📈', type: 'structured', hint: 'Fixed schema' },
  { id: 5, label: 'Image File', icon: '🖼️', type: 'unstructured', hint: 'Binary media' },
  { id: 6, label: 'JSON API', icon: '🔗', type: 'semi-structured', hint: 'Key-value nested' },
  { id: 7, label: 'Video Stream', icon: '🎬', type: 'unstructured', hint: 'Continuous media' },
  { id: 8, label: 'Email (HTML)', icon: '📧', type: 'semi-structured', hint: 'Structured + free text' },
  { id: 9, label: 'SQL Database', icon: '🗄️', type: 'structured', hint: 'Relational data' },
];

const CATEGORIES = [
  { id: 'structured', label: 'Structured', color: '#00f0ff' },
  { id: 'semi-structured', label: 'Semi-Structured', color: '#ffd700' },
  { id: 'unstructured', label: 'Unstructured', color: '#ff00ff' },
];

export default function TypesOfBigData() {
  const [ref, inView] = useInView(0.1);
  const [activeType, setActiveType] = useState('unstructured');

  // Classifier state
  const [remaining, setRemaining] = useState(DATA_ITEMS);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const isComplete = remaining.length === 0;

  const handleClickClassify = useCallback((itemId, categoryId) => {
    const item = remaining.find((i) => i.id === itemId);
    if (!item) return;
    const correct = item.type === categoryId;
    setScore((s) => s + (correct ? 1 : 0));
    setTotal((t) => t + 1);
    setRemaining((r) => r.filter((i) => i.id !== itemId));
    setFeedback({ correct, item, categoryId });
    setSelectedItem(null);
    setTimeout(() => setFeedback(null), 1200);
  }, [remaining]);

  return (
    <section
      id="types"
      data-section="6"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Section 06 — Classification
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Types of{' '}
            <span className="gradient-text">Big Data</span>
          </h2>
        </motion.div>

        {/* Type Selector + 3D Cube View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Type Selector Cards */}
          <div className="space-y-3">
            {TYPES.map((type, i) => (
              <motion.button
                key={type.id}
                onClick={() => setActiveType(type.id)}
                className={`w-full text-left glass rounded-xl p-5 transition-all duration-300 border ${
                  activeType === type.id
                    ? 'border-opacity-40 scale-[1.02]'
                    : 'border-white/5 hover:border-white/10'
                }`}
                style={{
                  borderColor: activeType === type.id ? type.color + '60' : undefined,
                  boxShadow: activeType === type.id ? `0 0 25px ${type.color}15` : 'none',
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <h4 className="text-lg font-display font-bold" style={{ color: type.color }}>
                  {type.label}
                </h4>
                <p className="text-[11px] text-white/40 leading-relaxed mt-1">{type.desc}</p>
              </motion.button>
            ))}
          </div>

          {/* 3D Cube Visualization */}
          <motion.div
            className="lg:col-span-2 w-full h-[350px] md:h-[400px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Canvas camera={{ position: [4, 3, 5], fov: 45 }} dpr={[1, 1.5]}>
              <Suspense fallback={null}>
                <TypeScene activeType={activeType} />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
              </Suspense>
            </Canvas>
          </motion.div>
        </div>

        {/* ── Test Your Knowledge Section ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl md:text-3xl font-display font-bold">
              CHECK DAW NATO BI KUNG <span className='gradient-text'>NAMINAW</span> BA
            </h3>
            <p className="text-white/30 mt-2 text-sm font-mono">
              Select a data item, then click the correct category
            </p>
          </div>

          {/* Score */}
          <div className="flex justify-center gap-6 mb-6">
            <div className="glass rounded-xl px-5 py-2 neon-border text-center">
              <span className="text-xl font-mono text-cyber-neon font-bold">{score}</span>
              <span className="text-[10px] text-white/30 block">Correct</span>
            </div>
            <div className="glass rounded-xl px-5 py-2 neon-border text-center">
              <span className="text-xl font-mono text-white/60 font-bold">{total}</span>
              <span className="text-[10px] text-white/30 block">Attempted</span>
            </div>
            <div className="glass rounded-xl px-5 py-2 neon-border text-center">
              <span className="text-xl font-mono text-cyber-pink font-bold">{remaining.length}</span>
              <span className="text-[10px] text-white/30 block">Remaining</span>
            </div>
          </div>

          {/* Feedback toast */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full font-mono text-sm ${
                  feedback.correct
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {feedback.correct ? '✓ Correct!' : `✗ Wrong — "${feedback.item.label}" is ${feedback.item.type}`}
              </motion.div>
            )}
          </AnimatePresence>

          {!isComplete ? (
            <div className="space-y-6">
              {/* Data items */}
              <div className="flex flex-wrap justify-center gap-3">
                {remaining.map((item, i) => (
                  <motion.button
                    key={item.id}
                    onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                    className={`glass rounded-xl px-4 py-2.5 cursor-pointer transition-all duration-300 flex items-center gap-2 ${
                      selectedItem === item.id
                        ? 'neon-border ring-1 ring-cyber-neon/40 scale-105'
                        : 'hover:bg-white/5'
                    }`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i }}
                    whileHover={{ scale: selectedItem === item.id ? 1.05 : 1.02 }}
                    layout
                  >
                    <span className="text-xl">{item.icon}</span>
                    <div className="text-left">
                      <span className="text-xs text-white/80 block">{item.label}</span>
                      <span className="text-[9px] text-white/30 font-mono">{item.hint}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Category portals */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {CATEGORIES.map((cat) => (
                  <motion.button
                    key={cat.id}
                    onClick={() => {
                      if (selectedItem !== null) {
                        handleClickClassify(selectedItem, cat.id);
                      }
                    }}
                    className={`glass-strong rounded-2xl p-5 text-center transition-all duration-300 border-2 border-dashed ${
                      selectedItem !== null ? 'cursor-pointer hover:scale-[1.02]' : 'cursor-default opacity-50'
                    }`}
                    style={{
                      borderColor: selectedItem !== null ? cat.color + '40' : 'rgba(255,255,255,0.05)',
                    }}
                    whileHover={selectedItem !== null ? { boxShadow: `0 0 30px ${cat.color}20` } : {}}
                  >
                    <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: cat.color, boxShadow: `0 0 15px ${cat.color}60` }} />
                    <h4 className="text-base font-display font-bold" style={{ color: cat.color }}>{cat.label}</h4>
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              className="text-center glass rounded-3xl p-10 max-w-lg mx-auto neon-border"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
            >
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="text-2xl font-display font-bold gradient-text mb-2">Challenge Complete!</h3>
              <p className="text-lg font-mono text-cyber-neon">{score}/{total} Correct</p>
              <p className="text-white/30 text-sm mt-2">
                {score === total ? 'Perfect score!' : score >= total * 0.7 ? 'Great job!' : 'Keep studying!'}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
