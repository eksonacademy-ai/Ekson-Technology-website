import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Zap, Gauge, Activity, Sliders, Cpu, Layers, Monitor } from 'lucide-react';
import { Reveal, HoverCard } from './MotionPrimitives';
import MagneticButton from './MagneticButton';
import { SIMULATORS } from '../data/eksonData';

const SPEC_ICONS = [Layers, Gauge, Cpu, Monitor];

const PLATFORM_STANDARDS = [
  { icon: Zap, title: 'All-Electric Drive', desc: 'Clean servo actuators with zero hydraulic hoses, leaks, or fluid disposal.' },
  { icon: Sliders, title: 'Calibrated Cueing', desc: 'Three selectable motion intensity presets tailored to trainee comfort.' },
  { icon: Activity, title: 'Telemetry & Replay', desc: 'Full motion and control input recording for objective instructor debriefs.' }
];

export default function SimulatorConfigurator() {
  const [activeId, setActiveId] = useState(SIMULATORS[0].id);

  return (
    <section
      className="py-24 bg-ekson-surface border-y border-ekson-border scroll-mt-20"
      id="simulators"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="flex items-start gap-3.5 max-w-xl">
            <span className="hidden sm:inline-flex w-11 h-11 shrink-0 bg-ekson-navy text-ekson-cyan items-center justify-center mt-0.5">
              <Gauge className="w-5 h-5 stroke-[1.8]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
              Engineered Electric Motion Simulators
            </h2>
          </div>
          <p className="text-sm text-ekson-muted max-w-md leading-relaxed">
            Precision steel and aluminum systems configurable for driving, crane operation, heavy
            equipment, aviation, and synchronized crew drills.
          </p>
        </Reveal>

        <Tabs.Root value={activeId} onValueChange={setActiveId}>
          <Tabs.List
            aria-label="Simulator configurations"
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ekson-border mb-12"
          >
            {SIMULATORS.map((sim) => {
              const active = sim.id === activeId;
              return (
                <Tabs.Trigger
                  key={sim.id}
                  value={sim.id}
                  className={`relative pb-4 text-sm font-bold tracking-tight cursor-pointer transition-colors focus:outline-none ${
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
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          <AnimatePresence mode="wait">
            {SIMULATORS.filter((s) => s.id === activeId).map((activeSim) => (
              <Tabs.Content
                key={activeSim.id}
                value={activeSim.id}
                forceMount
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start focus:outline-none"
              >
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/9] bg-white border border-ekson-border overflow-hidden">
                    <motion.img
                      src={activeSim.image}
                      alt={activeSim.alt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <motion.div
                  className="lg:col-span-5"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl md:text-[1.75rem] font-bold text-ekson-navy tracking-[-0.02em] leading-snug mb-4">
                    {activeSim.title}
                  </h3>
                  <p className="text-sm text-ekson-muted leading-relaxed mb-7">
                    {activeSim.description}
                  </p>

                  <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 border-y border-ekson-border mb-6">
                    {activeSim.specs.map((sp, i) => {
                      const SpecIcon = SPEC_ICONS[i % SPEC_ICONS.length];
                      return (
                        <div key={sp.label} className="flex items-start gap-2.5">
                          <SpecIcon className="w-4 h-4 text-ekson-blue shrink-0 mt-0.5 stroke-[1.9]" />
                          <div>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ekson-muted mb-0.5">
                              {sp.label}
                            </dt>
                            <dd className="text-sm font-bold text-ekson-navy">{sp.value}</dd>
                          </div>
                        </div>
                      );
                    })}
                  </dl>

                  <ul className="space-y-2.5 mb-8">
                    {activeSim.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-ekson-navy/90">
                        <Check className="w-4 h-4 text-ekson-blue shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <MagneticButton>
                    <Link
                      to={`/contact?subject=${encodeURIComponent(activeSim.title + ' Specification')}`}
                      className="group inline-flex items-center gap-2.5 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                    >
                      Request Specification Sheet
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </MagneticButton>
                </motion.div>
              </Tabs.Content>
            ))}
          </AnimatePresence>
        </Tabs.Root>

        <div className="mt-16 pt-10 border-t border-ekson-border grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLATFORM_STANDARDS.map(({ icon: StdIcon, title, desc }, idx) => (
            <HoverCard key={title} delay={idx * 0.08} className="group flex items-start gap-3.5">
              <span className="w-10 h-10 shrink-0 bg-white border border-ekson-border text-ekson-blue flex items-center justify-center group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy transition-colors">
                <StdIcon className="w-4 h-4 stroke-[1.9]" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-ekson-navy mb-1.5">{title}</h4>
                <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
              </div>
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
