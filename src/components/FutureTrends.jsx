/* ============================================================
   Section 11: Top Trends in Big Data
   Holographic floating cards with futuristic aesthetics
   ============================================================ */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';
import SectionTransition from './SectionTransition';

const TRENDS = [
  {
    title: 'Edge Computing',
    icon: '🌐',
    color: '#00f0ff',
    desc: 'Processing data closer to the source — at the edge of the network — reducing latency and bandwidth usage. Critical for IoT, autonomous systems, and real-time analytics.',
    stat: '75%',
    statLabel: 'of enterprise data will be processed at the edge by 2025',
  },
  {
    title: 'Cloud & Hybrid Cloud Computing',
    icon: '☁️',
    color: '#ffd700',
    desc: 'Combining private and public cloud infrastructure for optimal flexibility, security, and cost efficiency in Big Data management. Enables scalable storage and processing.',
    stat: '82%',
    statLabel: 'of enterprises adopt hybrid cloud strategies',
  },
  {
    title: 'Data Lakes',
    icon: '🏊',
    color: '#00ff88',
    desc: 'Centralized repositories storing vast amounts of raw data in native format. Enables flexible analytics without predefined schemas, supporting diverse data workloads.',
    stat: '$20B+',
    statLabel: 'projected market size by 2026',
  },
  {
    title: 'Machine Learning & AI Technologies',
    icon: '🧠',
    color: '#ff00ff',
    desc: 'Machine Learning and Artificial Intelligence transform how we analyze, predict, and automate insights from massive datasets. Powering next-gen analytics and automation.',
    stat: '$190B',
    statLabel: 'global AI market value by 2025',
  },
];

function TrendCard({ trend, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 40, rotateY: -10 }}
      animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.15, duration: 0.8, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="glass-strong glass-interactive tilt-hover rounded-2xl p-8 h-full relative overflow-hidden cursor-pointer"
        whileHover={{
          rotateY: 5,
          rotateX: -3,
          scale: 1.02,
          transition: { duration: 0.3 },
        }}
        style={{
          boxShadow: hovered
            ? `0 0 40px ${trend.color}15, inset 0 0 30px ${trend.color}05`
            : 'none',
          borderColor: hovered ? trend.color + '30' : 'rgba(255,255,255,0.06)',
          borderWidth: '1px',
          borderStyle: 'solid',
        }}
      >
        {/* Glow effect */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{ backgroundColor: trend.color }}
        />

        {/* Content */}
        <div className="relative z-10">
          <span className="text-4xl">{trend.icon}</span>

          <h3
            className="text-xl md:text-2xl font-display font-bold mt-4 mb-3"
            style={{ color: trend.color }}
          >
            {trend.title}
          </h3>

          <p className="text-sm text-white/40 leading-relaxed mb-6">{trend.desc}</p>

          {/* Stat */}
          <div className="border-t border-white/5 pt-4">
            <span className="text-2xl font-mono font-bold" style={{ color: trend.color }}>
              {trend.stat}
            </span>
            <p className="text-[11px] text-white/25 mt-1 font-mono">{trend.statLabel}</p>
          </div>
        </div>

        {/* Card number */}
        <span className="absolute bottom-4 right-6 text-6xl font-display font-bold text-white/[0.02]">
          0{index + 1}
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function FutureTrends() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="trends"
      data-section="11"
      ref={ref}
      className="section-container min-h-screen relative"
      style={{
        background: 'linear-gradient(180deg, rgba(3,0,20,0.5) 0%, rgba(13,0,48,0.6) 30%, rgba(26,0,64,0.6) 60%, rgba(13,0,48,0.5) 90%, rgba(3,0,20,0.5) 100%)',
      }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <SectionTransition variant="scale-up" flash={true} flashColor="#ff00ff" burst={true} burstColor="#ff00ff">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-pink/60 tracking-[0.3em] uppercase">
            Section 11 — What's Next
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Top Trends in{' '}
            <span className="neon-text-pink" style={{ color: '#ff00ff' }}>Big Data</span>
          </h2>
          <p className="text-white/30 mt-4 text-sm font-mono max-w-lg mx-auto">
            The technologies shaping the next generation of Big Data
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TRENDS.map((trend, i) => (
            <TrendCard key={trend.title} trend={trend} index={i} inView={inView} />
          ))}
        </div>
        </SectionTransition>
      </div>
    </section>
  );
}
