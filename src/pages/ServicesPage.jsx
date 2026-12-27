import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Cpu, Gauge, ShieldCheck, Activity, Plug, RefreshCw } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { SIMULATORS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const CORE_SERVICES = [
  {
    idx: '01',
    id: 'service-vr',
    title: 'Custom XR & VR Development',
    desc: 'Tailor-made VR, AR, and MR experiences that recreate complex industrial plants, medical procedures, and hazardous environments for repeatable, risk-free hands-on practice.',
    tags: 'Safety Training · Technical Skills · Custom Scenarios',
    img: './assets/ekson/services/highrisk-vr.jpg'
  },
  {
    idx: '02',
    id: 'service-simulators',
    title: 'Motion Simulators',
    desc: 'High-fidelity 2DOF, 3DOF, and Multi-Seater electric motion platforms built for driving, aviation, heavy equipment training, and inclusive adaptive accessibility.',
    tags: 'Physical Controls · Motion Feedback · Simulation',
    img: './assets/ekson/simulators/maverick-studio.jpg'
  },
  {
    idx: '03',
    id: 'service-platform',
    title: 'Training Management Platform',
    desc: 'A unified digital environment for managing VR videos, PDFs, trainers, trainees, checklist-based competency assessments, and longitudinal cohort analytics.',
    tags: 'Content Library · Training Delivery · Analytics',
    img: './assets/ekson/services/svc-platform-studio.jpg'
  }
];

const SIM_FEATURES = [
  { icon: Plug, label: 'Plug-and-play application & rapid site commissioning' },
  { icon: Gauge, label: 'Three impact & vibration modes with nausea calibration' },
  { icon: RefreshCw, label: 'Error detection & diagnostics with auto-recovery' },
  { icon: Cpu, label: 'Energy-efficient electric actuators & optimized power draw' },
  { icon: Activity, label: 'Motion recording & telemetry replay for instructor review' },
  { icon: ShieldCheck, label: 'Compatible with major training & racing simulation titles' }
];

export default function ServicesPage() {
  const pageRef = useRef(null);
  const [activeId, setActiveId] = useState(SIMULATORS[0].id);
  const [viewMode, setViewMode] = useState('studio'); // 'studio' | 'reference'

  useGsapScroll(pageRef, []);

  const activeSim = SIMULATORS.find((s) => s.id === activeId) || SIMULATORS[0];
  const imgSrc = viewMode === 'reference' ? activeSim.referenceImage : activeSim.studioImage;

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Page Banner */}
        <section className="bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-ink">Services &amp; Motion Simulators</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-4">
              Core Services &amp; Advanced Motion Simulators
            </h1>
            <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
              Three integrated capabilities designed to prepare people for real-world operations,
              modernize training delivery, and deliver measurable workforce readiness.
            </p>
          </div>
        </section>

        {/* Core Services */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_SERVICES.map((svc) => (
                <article
                  key={svc.idx}
                  id={svc.id}
                  data-gsap="stagger-item"
                  className="border border-ekson-border bg-white flex flex-col scroll-mt-24"
                >
                  <div className="relative aspect-[16/10] bg-ekson-ink overflow-hidden">
                    <img
                      src={svc.img}
                      alt={svc.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-ekson-ink text-ekson-cyan text-[11px] font-extrabold tracking-widest px-2.5 py-1">
                      {svc.idx}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h2 className="text-xl font-bold text-ekson-ink tracking-tight mb-3">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                      {svc.desc}
                    </p>
                    <div className="pt-4 border-t border-ekson-border text-xs font-bold text-ekson-blue">
                      {svc.tags}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hyper-Realistic Motion Simulators */}
        <section className="py-24 bg-ekson-ink text-white scroll-mt-20" id="simulators">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="max-w-2xl mb-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan block mb-3">
                EKSON Technology Advanced Systems
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.025em] mb-4">
                Hyper-Realistic Motion Simulators
              </h2>
              <p className="text-sm md:text-base text-white/70 leading-relaxed">
                Every studio photograph below was grounded directly in EKSON’s real engineered
                simulator hardware—toggle freely between the studio render and the original hardware
                reference photograph.
              </p>
            </div>

            {/* Animated Tabs */}
            <div
              role="tablist"
              aria-label="Simulator configurations"
              className="flex flex-wrap gap-2 mb-8 border-b border-white/15 pb-4"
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
                    className={`relative px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      active ? 'text-ekson-ink' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sim-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-ekson-cyan"
                      />
                    )}
                    <span className="relative z-10">{sim.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Configurator Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-white/15 bg-black/25 p-6 md:p-8">
              <div className="lg:col-span-7">
                <div
                  className={`relative aspect-[16/10] overflow-hidden border border-white/10 ${
                    viewMode === 'reference' && activeSim.whiteBackdrop
                      ? 'bg-white p-4'
                      : 'bg-[#0e1b22]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${activeSim.id}-${viewMode}`}
                      src={imgSrc}
                      alt={`${activeSim.title} — ${
                        viewMode === 'reference'
                          ? 'Real Hardware Reference'
                          : 'Hyper-Realistic Studio'
                      }`}
                      initial={{ opacity: 0.25, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.28 }}
                      className={`w-full h-full ${
                        viewMode === 'reference' && activeSim.whiteBackdrop
                          ? 'object-contain'
                          : 'object-cover object-top'
                      }`}
                    />
                  </AnimatePresence>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="inline-flex border border-white/20 p-1">
                    {[
                      { id: 'studio', label: 'Hyper-Realistic Studio' },
                      { id: 'reference', label: 'Real Hardware Reference' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setViewMode(opt.id)}
                        className={`px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                          viewMode === opt.id
                            ? 'bg-ekson-blue text-white'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-white/60">
                    {viewMode === 'reference'
                      ? 'Original EKSON hardware reference photograph'
                      : activeSim.referenceNote}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-ekson-cyan mb-2">
                    {activeSim.subtitle}
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight mb-3">
                    {activeSim.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mb-6">
                    {activeSim.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {activeSim.specs.map((sp) => (
                      <div key={sp.label} className="border border-white/15 p-3.5 bg-white/[0.03]">
                        <div className="text-[10px] font-semibold uppercase tracking-widest text-white/55 mb-1">
                          {sp.label}
                        </div>
                        <div className="text-sm font-bold text-white">{sp.value}</div>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2.5 mb-8">
                    {activeSim.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?subject=${encodeURIComponent(activeSim.title + ' Specification')}`}
                  className="group inline-flex items-center justify-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Request Specification
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Features Grid */}
            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15 mt-10"
            >
              {SIM_FEATURES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  data-gsap="stagger-item"
                  className="p-5 border-r border-b border-white/15 flex items-center gap-3.5 text-sm font-semibold text-white/90"
                >
                  <Icon className="w-5 h-5 text-ekson-cyan shrink-0 stroke-[1.75]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
      </div>
    </PageTransition>
  );
}
