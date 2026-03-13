/* ============================================================
   Component: Navigation — macOS Dock-style
   Vertical dock with fisheye magnification effect on hover
   ============================================================ */
import { useRef, useState, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';

const SECTIONS = [
  { id: 'hero',            label: 'Intro',              icon: '🏠' },
  { id: 'what',            label: 'What is Big Data',   icon: '📊' },
  { id: 'examples',        label: 'Examples',           icon: '🌍' },
  { id: 'importance',      label: 'Importance',         icon: '⭐' },
  { id: 'analytics',       label: 'Analytics',          icon: '📈' },
  { id: 'benefits',        label: 'Benefits',           icon: '✅' },
  { id: 'types',           label: 'Types',              icon: '🧩' },
  { id: 'characteristics', label: 'Characteristics',    icon: '🔷' },
  { id: 'sources',         label: 'Sources',            icon: '📡' },
  { id: 'tools',           label: 'Tools',              icon: '🛠️' },
  { id: 'mining',          label: 'Mining',             icon: '⛏️' },
  { id: 'trends',          label: 'Trends',             icon: '🚀' },
  { id: 'quiz',            label: 'Quiz',               icon: '❓' },
];

const BASE_SIZE = 52;   // Default icon size in px
const MAX_SIZE = 74;     // Magnified icon size
const MAGNIFY_RANGE = 150; // Distance in px over which magnification applies

function DockItem({ section, index, activeSection, mouseY, scrollToSection }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const isActive = activeSection === index;

  // Calculate distance from mouse to this item's center
  const distance = useTransform(mouseY, (val) => {
    if (!ref.current || val === -1) return MAGNIFY_RANGE + 1;
    const rect = ref.current.getBoundingClientRect();
    const itemCenterY = rect.top + rect.height / 2;
    return Math.abs(val - itemCenterY);
  });

  // Map distance to size: closer = larger
  const sizeRaw = useTransform(distance, [0, MAGNIFY_RANGE], [MAX_SIZE, BASE_SIZE]);
  const size = useSpring(sizeRaw, { mass: 0.3, stiffness: 300, damping: 20 });

  return (
    <motion.button
      ref={ref}
      onClick={() => scrollToSection(section.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      aria-label={section.label}
    >
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            className="absolute right-full mr-4 px-3 py-1.5 rounded-lg text-xs font-mono text-white whitespace-nowrap pointer-events-none"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0, x: 8, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            {section.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Icon container */}
      <motion.div
        className="w-full h-full rounded-xl flex items-center justify-center transition-colors duration-200"
        style={{
          backgroundColor: isActive
            ? 'rgba(0, 240, 255, 0.15)'
            : hovered
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(255, 255, 255, 0.04)',
          border: isActive
            ? '1px solid rgba(0, 240, 255, 0.35)'
            : '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: isActive
            ? '0 0 12px rgba(0, 240, 255, 0.25), inset 0 0 8px rgba(0, 240, 255, 0.08)'
            : 'none',
        }}
      >
        <motion.span
          className="select-none"
          style={{ fontSize: useTransform(size, (s) => `${s * 0.42}px`) }}
        >
          {section.icon}
        </motion.span>
      </motion.div>

      {/* Active indicator dot */}
      {isActive && (
        <motion.span
          className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-cyber-neon"
          layoutId="dock-indicator"
          style={{ boxShadow: '0 0 6px rgba(0, 240, 255, 0.8)' }}
        />
      )}
    </motion.button>
  );
}

export default function Navigation({ activeSection = 0 }) {
  const mouseY = useMotionValue(-1);
  const dockRef = useRef(null);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleMouseMove = useCallback((e) => {
    mouseY.set(e.clientY);
  }, [mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseY.set(-1);
  }, [mouseY]);

  return (
    <motion.nav
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="fixed right-4 md:right-8 top-[5%] -translate-y-1/2 z-50 flex flex-col items-center gap-1 p-2 rounded-3xl max-h-[92vh]"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
      }}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
    >
      {SECTIONS.map((s, i) => (
        <DockItem
          key={s.id}
          section={s}
          index={i}
          activeSection={activeSection}
          mouseY={mouseY}
          scrollToSection={scrollToSection}
        />
      ))}
    </motion.nav>
  );
}
