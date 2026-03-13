/* ============================================================
   Section 3: Why is Big Data Important?
   Animated cards with staggered entrance & hover effects
   ============================================================ */
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';

const REASONS = [
  {
    title: 'Improves Operations',
    icon: '⚙️',
    color: '#00f0ff',
    gradient: 'from-cyan-500/10 to-transparent',
  },
  {
    title: 'Better Customer Service',
    icon: '🤝',
    color: '#ff00ff',
    gradient: 'from-fuchsia-500/10 to-transparent',
  },
  {
    title: 'Personalized Marketing',
    icon: '🎯',
    color: '#ffd700',
    gradient: 'from-yellow-500/10 to-transparent',
  },
  {
    title: 'Increased Revenue',
    icon: '📈',
    color: '#00ff88',
    gradient: 'from-green-500/10 to-transparent',
  },
  {
    title: 'Medical Research',
    icon: '🧬',
    color: '#ff6b35',
    gradient: 'from-orange-500/10 to-transparent',
  },
  {
    title: 'Disease Tracking',
    icon: '🏥',
    color: '#a855f7',
    gradient: 'from-purple-500/10 to-transparent',
  },
];

/* Animated floating particles background */
function FloatingParticles({ color }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{ backgroundColor: color, left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* Animated icon with pulse */
function AnimatedIcon({ icon, color, inView }) {
  return (
    <motion.div
      className="relative"
      animate={inView ? {
        scale: [1, 1.1, 1],
      } : {}}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="text-4xl relative z-10">{icon}</span>
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{ backgroundColor: color }}
        animate={inView ? { opacity: [0.1, 0.3, 0.1], scale: [0.8, 1.5, 0.8] } : {}}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}

export default function WhyImportant() {
  const [ref, inView] = useInView(0.15);

  return (
    <section
      id="importance"
      data-section="3"
      ref={ref}
      className="section-container min-h-screen bg-ambient"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Impact
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Why is Big Data{' '}
            <span className="gradient-text">Important</span>?
          </h2>
          <p className="text-white/30 mt-4 text-sm max-w-2xl mx-auto leading-relaxed">
            Big Data drives innovation across every industry — from business operations to life-saving medical research.
          </p>
        </motion.div>

        {/* Reason cards — 3x2 grid, full width */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              className="glass glass-interactive rounded-2xl p-8 relative overflow-hidden group cursor-default"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6, type: 'spring', stiffness: 100 }}
              whileHover={{
                scale: 1.04,
                y: -8,
                transition: { duration: 0.3 },
              }}
              style={{
                borderLeft: `3px solid ${reason.color}50`,
                boxShadow: `inset 0 0 40px ${reason.color}05`,
              }}
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Floating particles on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <FloatingParticles color={reason.color} />
              </div>

              {/* Top glow */}
              <motion.div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{ backgroundColor: reason.color }}
              />

              {/* Bottom line accent */}
              <motion.div
                className="absolute bottom-0 left-0 h-[2px]"
                style={{ backgroundColor: reason.color }}
                initial={{ width: '0%' }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.5 }}
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <AnimatedIcon icon={reason.icon} color={reason.color} inView={inView} />

                <h4
                  className="text-xl font-display font-bold mt-5"
                  style={{ color: reason.color }}
                >
                  {reason.title}
                </h4>
              </div>

              {/* Number watermark */}
              <motion.span
                className="absolute bottom-2 right-4 text-5xl font-display font-bold text-white/[0.03]"
                animate={inView ? { opacity: [0, 0.03] } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                0{i + 1}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Animated connecting line between cards */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="h-[1px] w-full max-w-3xl bg-gradient-to-r from-transparent via-cyber-neon/20 to-transparent" />
        </motion.div>

        {/* Summary stat */}
        <motion.div
          className="flex justify-center gap-8 mt-8 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {[
            { label: 'Industries Impacted', value: '150+' },
            { label: 'Global Data Growth', value: '2.5 QB/day' },
            { label: 'Decisions Improved', value: '95%' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-xl px-6 py-4 text-center"
              whileHover={{ scale: 1.05, y: -3 }}
            >
              <motion.span
                className="text-2xl font-mono font-bold gradient-text block"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.4 + i * 0.15, type: 'spring' }}
              >
                {stat.value}
              </motion.span>
              <span className="text-[11px] text-white/30 font-mono">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
