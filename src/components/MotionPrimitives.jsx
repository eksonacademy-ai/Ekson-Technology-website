import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, animate } from 'framer-motion';
import {
  Zap,
  Waves,
  Flame,
  ShieldAlert,
  RectangleGoggles,
  Gauge,
  LayoutDashboard,
  Globe,
  BrainCircuit,
  Languages,
  Layers
} from 'lucide-react';
import { cn } from '../utils/cn';

const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Unmistakable scroll-triggered entrance powered by Framer Motion whileInView.
 * Works deterministically across HashRouter + AnimatePresence transitions.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 40,
  duration = 0.65
}) {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
      ? { y: -distance, x: 0 }
      : direction === 'left'
      ? { x: distance, y: 0 }
      : direction === 'right'
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial image curtain wipe + zoom settle on scroll entry.
 */
export function ImageReveal({ src, alt, className = '', imgClassName = '', loading = 'lazy' }) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(14% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.82, ease: EASE_OUT }}
      className={cn('overflow-hidden bg-ekson-navy', className)}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.05, ease: EASE_OUT }}
        className={cn('w-full h-full object-cover object-top transition-transform duration-700', imgClassName)}
      />
    </motion.div>
  );
}

/**
 * Tactile lifted card container for hover feedback.
 */
export function HoverCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.58, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Live scroll-linked vertical parallax image frame.
 */
export function ParallaxFrame({ src, alt, className = '', imgClassName = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-ekson-navy', className)}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale: 1.16 }}
        className={cn('w-full h-full object-cover object-top will-change-transform', imgClassName)}
      />
    </div>
  );
}

/**
 * Animated KPI counter that rolls up smoothly once scrolled into view.
 */
export function AnimatedCounter({ target, suffix = '', prefix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(target >= 1900 ? target - 18 : 0);

  useEffect(() => {
    if (!inView) return;
    const startVal = target >= 1900 ? target - 18 : 0;
    const controls = animate(startVal, target, {
      duration: 1.45,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(Math.round(v))
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

const TICKER_ITEMS = [
  { icon: Globe, label: 'Web & Browser Platforms' },
  { icon: BrainCircuit, label: 'AI Coaching & SOPs' },
  { icon: LayoutDashboard, label: 'Digital Learning Platforms' },
  { icon: Layers, label: 'SCORM / xAPI / SSO Ready' },
  { icon: Languages, label: 'Bilingual EN / AR' },
  { icon: RectangleGoggles, label: 'Custom XR & WebXR' },
  { icon: Zap, label: '400 kV Live-Line VR' },
  { icon: Waves, label: 'Subsea Welding Sim' },
  { icon: Flame, label: 'Fire & Blocked-Exit Drills' },
  { icon: ShieldAlert, label: 'Confined-Space Safety' },
  { icon: Gauge, label: '2DOF & 3DOF Motion Simulators' }
];

/**
 * Continuous kinetic capability ticker marquee with Lucide icons.
 */
export function CapabilityTicker() {
  return (
    <div
      className="bg-ekson-navy border-y border-white/10 py-4 overflow-hidden select-none"
      aria-label="EKSON Capabilities Ticker"
    >
      <div className="ekson-marquee-track gap-10">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map(({ icon: Icon, label }, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 whitespace-nowrap"
          >
            <Icon className="w-4 h-4 text-ekson-cyan shrink-0 stroke-[1.9]" />
            <span>{label}</span>
            <span className="ml-6 w-1 h-1 rounded-full bg-ekson-cyan/60" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
