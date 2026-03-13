/* ============================================================
   Section Transition Wrapper
   Provides unique entrance animations per section to prevent
   visual repetition. Wraps section content with motion.
   ============================================================ */
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/* Different entrance animation variants keyed by type */
const VARIANTS = {
  'fade-up': {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  'fade-left': {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 },
  },
  'fade-right': {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0 },
  },
  'scale-up': {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  'zoom-in': {
    hidden: { opacity: 0, scale: 1.15, filter: 'blur(8px)' },
    visible: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  },
  'rotate-in': {
    hidden: { opacity: 0, rotateY: -12, scale: 0.92 },
    visible: { opacity: 1, rotateY: 0, scale: 1 },
  },
  'expand': {
    hidden: { opacity: 0, scaleX: 0.8, scaleY: 0.9 },
    visible: { opacity: 1, scaleX: 1, scaleY: 1 },
  },
};

/* Light flash overlay for "wow" moments */
function FlashOverlay({ trigger, color = '#00f0ff' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShow(true);
      const t = setTimeout(() => setShow(false), 600);
      return () => clearTimeout(t);
    }
  }, [trigger]);

  if (!show) return null;

  return (
    <motion.div
      className="absolute inset-0 z-20 pointer-events-none"
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        background: `radial-gradient(circle at center, ${color}30 0%, transparent 70%)`,
      }}
    />
  );
}

/* Particle burst effect that plays once on section enter */
function ParticleBurst({ trigger, color = '#00f0ff' }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (trigger) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: 50 + (Math.random() - 0.5) * 30,
        y: 50 + (Math.random() - 0.5) * 30,
        angle: (i / 20) * 360,
        distance: 80 + Math.random() * 120,
        size: 2 + Math.random() * 4,
        duration: 0.6 + Math.random() * 0.8,
      }));
      setParticles(newParticles);
      const t = setTimeout(() => setParticles([]), 2000);
      return () => clearTimeout(t);
    }
  }, [trigger]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: color,
            boxShadow: `0 0 6px ${color}`,
          }}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{
            opacity: 0,
            x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
            y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
            scale: 0.2,
          }}
          transition={{ duration: p.duration, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

export default function SectionTransition({
  children,
  variant = 'fade-up',
  flash = false,
  flashColor = '#00f0ff',
  burst = false,
  burstColor = '#00f0ff',
  className = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const v = VARIANTS[variant] || VARIANTS['fade-up'];

  return (
    <div ref={ref} className={`relative ${className}`} style={{ perspective: '1200px' }}>
      {flash && <FlashOverlay trigger={isVisible} color={flashColor} />}
      {burst && <ParticleBurst trigger={isVisible} color={burstColor} />}
      <motion.div
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={v}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export { FlashOverlay, ParticleBurst };
