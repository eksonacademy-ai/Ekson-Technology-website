import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SIMULATORS } from '../data/eksonData';

const PLATFORM_STANDARDS = [
  { title: 'All-Electric Drive', desc: 'Clean servo actuators with zero hydraulic hoses, leaks, or fluid disposal.' },
  { title: 'Calibrated Cueing', desc: 'Three selectable motion intensity presets tailored to trainee comfort.' },
  { title: 'Telemetry & Replay', desc: 'Full motion and control input recording for objective instructor debriefs.' }
];

export default function SimulatorConfigurator() {
  const [activeId, setActiveId] = useState(SIMULATORS[0].id);
  const activeSim = SIMULATORS.find((s) => s.id === activeId) || SIMULATORS[0];

  return (
    <section
      className="py-24 bg-ekson-surface border-y border-ekson-border scroll-mt-20"
      id="simulators"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
              Motion Systems Lineup
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
              Engineered Electric Motion Platforms
            </h2>
          </div>
          <p className="text-sm text-ekson-muted max-w-md leading-relaxed">
            Precision steel and aluminum systems configurable for driving, crane operation, heavy
            equipment, aviation, and synchronized crew drills.
          </p>
        </div>

        {/* Clean architectural underline tabs */}
        <div
          role="tablist"
          aria-label="Simulator configurations"
          className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ekson-border mb-12"
        >
          {SIMULATORS.map((sim) => {
            const active = sim.id === activeId;
            return (
              <button
                key={sim.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(sim.id)}
                className={`relative pb-4 text-sm font-bold tracking-tight cursor-pointer transition-colors ${
                  active ? 'text-ekson-navy' : 'text-ekson-muted hover:text-ekson-navy'
                }`}
              >
                {sim.tabLabel}
                {active && (
                  <motion.span
                    layoutId="sim-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-ekson-blue"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean gallery showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] bg-white border border-ekson-border overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSim.id}
                  src={activeSim.image}
                  alt={activeSim.alt}
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSim.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ekson-blue mb-2">
                  {activeSim.subtitle}
                </p>
                <h3 className="text-2xl md:text-[1.7rem] font-bold text-ekson-navy tracking-[-0.02em] leading-snug mb-4">
                  {activeSim.title}
                </h3>
                <p className="text-sm text-ekson-muted leading-relaxed mb-7">
                  {activeSim.description}
                </p>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 border-y border-ekson-border mb-6">
                  {activeSim.specs.map((sp) => (
                    <div key={sp.label}>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ekson-muted mb-1">
                        {sp.label}
                      </dt>
                      <dd className="text-sm font-bold text-ekson-navy">{sp.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="space-y-2.5 mb-8">
                  {activeSim.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-ekson-navy/90">
                      <Check className="w-4 h-4 text-ekson-blue shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?subject=${encodeURIComponent(activeSim.title + ' Specification')}`}
                  className="group inline-flex items-center gap-2.5 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                >
                  Request Specification Sheet
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Minimal 3-column engineering strip */}
        <div className="mt-16 pt-10 border-t border-ekson-border grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLATFORM_STANDARDS.map((item) => (
            <div key={item.title}>
              <h4 className="text-sm font-bold text-ekson-navy mb-1.5">{item.title}</h4>
              <p className="text-sm text-ekson-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
