import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldAlert,
  Flame,
  Zap,
  Award,
  Layers,
  BrainCircuit,
  BadgeCheck,
  Clock,
  Check,
  AlertTriangle
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { CLIENTS, INDUSTRIES, EXTREME_RISK_SCENARIOS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const WHY_ITEMS = [
  {
    num: '01',
    icon: Award,
    title: 'Up to 90% Retention',
    desc: 'Up to 90% knowledge retention and 95% richer interaction—immersive learning that measurably outperforms static slides.'
  },
  {
    num: '02',
    icon: Layers,
    title: 'End-to-End In-House',
    desc: 'Strategy, 3D modeling, custom VR development, physical simulator hardware, and LMS software—owned by one accountable team.'
  },
  {
    num: '03',
    icon: BrainCircuit,
    title: 'AI-Personalized',
    desc: 'Adaptive learning environments adjust pace, difficulty, and coaching feedback in real time to close each trainee’s skill gaps.'
  },
  {
    num: '04',
    icon: BadgeCheck,
    title: 'Standards Compliant',
    desc: 'Vocational, clinical, and industrial safety workflows built around international regulations and audit-ready checklists.'
  }
];

const RISK_ITEMS = [
  {
    icon: Zap,
    title: 'High-Voltage Towers & Live-Line Substations',
    desc: 'Practice energized insulator maintenance, grounding, and arc-flash exclusion zones at extreme altitude with zero shock risk.'
  },
  {
    icon: Flame,
    title: 'Subsea Welding, Blocked-Exit Fires & Offshore Plants',
    desc: 'Rehearse wet-arc underwater welding, fire-blocked evacuation decisions, and gas leak containment without halting operations.'
  },
  {
    icon: ShieldAlert,
    title: 'Confined Spaces, Heavy Cranes & Emergency Rescue',
    desc: 'Simulate multi-gas tank entry, crane rigging, and rapid retrieval drills under realistic time and visibility pressure.'
  }
];

const COMPLEX_SOLUTIONS = [
  {
    before: 'Waitlists for live aircraft, surgical suites, or heavy machinery stall trainee cohorts for months.',
    after: 'On-demand VR & 2DOF/3DOF motion simulators enable repeatable 24/7 practice with zero equipment downtime.'
  },
  {
    before: 'Dense 300-page SOP manuals and passive lectures leave operators unprepared for multi-step faults.',
    after: 'Interactive 3D scenarios + physical motion feedback convert theoretical steps into spatial muscle memory.'
  },
  {
    before: 'Fragmented PDFs, paper rubrics, and disconnected spreadsheets hide real trainee readiness.',
    after: 'One Training Management Platform unifies VR media, PDFs, live checklists, and cohort analytics.'
  },
  {
    before: 'Multi-branch teams receive uneven instruction and inconsistent scoring across locations.',
    after: 'Standardized XR modules guarantee identical procedures, rubrics, and audit trails at every site.'
  }
];

const SERVICES_SNAPSHOT = [
  {
    idx: '01',
    title: 'Custom VR & XR Development',
    desc: 'Tailor-made VR, AR, and MR simulations recreating extreme-risk industrial, subsea, electrical, and medical scenarios.',
    img: './assets/ekson/services/hero-hv-tower-vr.jpg',
    href: '/services/custom-vr',
    cta: 'Open Service Page'
  },
  {
    idx: '02',
    title: 'Motion Simulators',
    desc: 'Hyper-realistic 2DOF, 3DOF, and Multi-Seater platforms for driving, aviation, and heavy equipment training.',
    img: './assets/ekson/simulators/maverick-studio.jpg',
    href: '/services/motion-simulators',
    cta: 'Open Service Page'
  },
  {
    idx: '03',
    title: 'Training Management Platform',
    desc: 'Unified hub managing VR videos, PDFs, trainers, trainees, competency checklists, and real-time analytics.',
    img: './assets/ekson/services/svc-platform-studio.jpg',
    href: '/services/training-platform',
    cta: 'Open Service Page'
  }
];

export default function HomePage() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Full-Bleed Architectural Hero */}
        <section className="relative bg-ekson-navy text-white overflow-hidden border-b border-white/10">
          {/* Full-bleed background photograph */}
          <div className="absolute inset-0">
            <img
              src="./assets/ekson/services/hero-hv-tower-vr.jpg"
              alt="Electrical technician repairing a high-voltage transmission tower insulator while wearing a VR headset"
              className="w-full h-full object-cover object-[72%_20%] lg:object-[68%_18%]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0e242e]/95 via-[#183b48]/78 to-[#183b48]/22"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0e242e]/90 via-transparent to-[#0e242e]/30 lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-12 lg:pt-28 lg:pb-16 min-h-[580px] lg:min-h-[680px] flex flex-col justify-between">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end my-auto">
              <div className="lg:col-span-7 max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <span className="w-9 h-[2px] bg-ekson-cyan inline-block" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-ekson-cyan">
                    Technology for a Smarter Future &middot; Almotahida Group
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-[-0.025em] leading-[1.06] text-white mb-6"
                >
                  Train for Extreme Risks{' '}
                  <span className="text-ekson-cyan">Without Risking a Life</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="text-base md:text-lg text-white/85 leading-relaxed max-w-xl mb-9"
                >
                  Custom VR simulations for high-voltage towers, subsea welding, fire emergencies,
                  and confined spaces—paired with precision 2DOF &amp; 3DOF motion simulators and a
                  unified training platform.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22 }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <Link
                    to="/services/custom-vr"
                    className="group inline-flex items-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                  >
                    Explore Extreme-Risk VR
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-2 border border-white/50 bg-[#0e242e]/40 backdrop-blur-sm text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-ekson-navy transition-colors"
                  >
                    Explore Industries
                  </Link>
                </motion.div>
              </div>

              {/* Minimal live-scenario callout positioned cleanly over the open right bottom */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="lg:col-span-5 hidden lg:flex justify-end"
              >
                <div className="bg-[#0e242e]/78 backdrop-blur-md border border-white/20 border-l-[3px] border-l-ekson-cyan px-5 py-4 max-w-xs">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-1">
                    Scenario &middot; 400kV Transmission
                  </div>
                  <div className="text-sm font-bold text-white leading-snug mb-1">
                    High-Voltage Tower Live-Line Maintenance
                  </div>
                  <div className="text-xs text-white/70">
                    Rehearse insulator replacement &amp; arc-flash clearance at altitude in VR.
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Integrated bottom hairline KPI bar */}
            <div className="mt-14 pt-6 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { val: '25+', label: 'Satisfied Clients' },
                { val: '250+', label: 'Trainings Delivered' },
                { val: '100k+', label: 'Working Hours' },
                { val: '2018', label: 'Cairo & US' }
              ].map((m) => (
                <div key={m.label}>
                  <div className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    {m.val}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ekson-cyan/90 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted By Logo-Only Slider Directly Under Hero */}
        <section className="py-8 bg-white border-b border-ekson-border" aria-label="Trusted by Clients">
          <div className="mx-auto max-w-7xl px-6 mb-5 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-ekson-muted">
              Trusted By
            </span>
          </div>
          <div className="ekson-marquee-wrap ekson-marquee-mask overflow-hidden">
            <div className="ekson-marquee-track gap-14 md:gap-20">
              {[...CLIENTS, ...CLIENTS].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex items-center justify-center h-12 min-w-[130px] px-3"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-10 max-w-[140px] w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why EKSON */}
        <section className="py-24 bg-ekson-surface border-b border-ekson-border" id="why-ekson">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="max-w-2xl mb-14">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-3">
                Why EKSON Technology
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy leading-tight mb-4">
                Built In-House for Measurable Operational Impact
              </h2>
              <p className="text-base text-ekson-muted leading-relaxed">
                Since 2018, our software engineers, 3D artists, instructional designers, and motion
                hardware specialists have delivered training systems that outperform static methods.
              </p>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-ekson-border bg-white mb-10"
            >
              {WHY_ITEMS.map(({ num, icon: Icon, title, desc }) => (
                <article
                  key={num}
                  data-gsap="stagger-item"
                  className="p-7 border-r border-b border-ekson-border border-t-[2px] border-t-transparent hover:border-t-ekson-cyan hover:bg-ekson-surface/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold tracking-widest text-ekson-blue">
                      {num}
                    </span>
                    <Icon className="w-5 h-5 text-ekson-navy stroke-[1.75]" />
                  </div>
                  <h3 className="text-lg font-bold text-ekson-navy mb-2.5 tracking-tight">{title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
                </article>
              ))}
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div data-gsap="stagger-item" className="ekson-brand-ribbon bg-ekson-navy text-white p-8">
                <div className="relative z-10">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan block mb-2.5">
                    Our Vision
                  </span>
                  <p className="text-base text-white/90 leading-relaxed font-medium">
                    To redefine how people learn, practice, and perform by making immersive technology
                    intuitive, inclusive, and impactful.
                  </p>
                </div>
              </div>
              <div data-gsap="stagger-item" className="bg-ekson-blue text-white p-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200 block mb-2.5">
                  Our Mission
                </span>
                <p className="text-base text-white/90 leading-relaxed font-medium">
                  To innovate, educate, and empower through immersive technology that turns complex
                  concepts into memorable, actionable experiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* High-Risk Jobs */}
        <section className="py-24 bg-white border-b border-ekson-border" id="high-risk-jobs">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div data-gsap="fade-up" className="lg:col-span-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-3">
                High-Risk Jobs &amp; Zero-Hazard Practice
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy leading-tight mb-4">
                Train for High-Risk Operations Without Putting Lives at Risk
              </h2>
              <p className="text-base text-ekson-muted leading-relaxed mb-8">
                In safety-critical sectors, a single mistake on live equipment carries severe human
                and financial consequences. EKSON recreates hazardous environments at 1:1 scale so
                crews master emergency response before stepping onto the site.
              </p>

              <div className="divide-y divide-ekson-border border-y border-ekson-border mb-8">
                {RISK_ITEMS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="py-5 flex gap-4">
                    <div className="w-10 h-10 shrink-0 border border-ekson-border flex items-center justify-center text-ekson-blue">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ekson-navy mb-1">{title}</h3>
                      <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/services/custom-vr"
                className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
              >
                Explore VR &amp; Safety Specs
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div data-gsap="fade-up" className="lg:col-span-6">
              <div className="border border-ekson-border overflow-hidden aspect-[16/10] bg-ekson-navy">
                <img
                  data-gsap="parallax"
                  src="./assets/ekson/services/highrisk-vr.jpg"
                  alt="Industrial engineer practicing high-risk offshore pipeline safety in VR"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Extreme-Risk Real-World Training Scenarios */}
        <section
          className="py-24 bg-ekson-surface border-b border-ekson-border"
          id="extreme-risk-scenarios"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="fade-up"
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 mb-3">
                  <AlertTriangle className="w-4 h-4 text-ekson-blue" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue">
                    Extreme-Risk Training Scenarios
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy leading-tight mb-3">
                  Prepare Teams for Ultra-Hazardous Jobs Before Day One
                </h2>
                <p className="text-base text-ekson-muted leading-relaxed">
                  From climbing 400kV towers and subsea welding to escaping blocked-exit fires and
                  toxic confined spaces—trainees build life-saving instincts safely in VR.
                </p>
              </div>
              <Link
                to="/contact?subject=Extreme-Risk%20VR%20Training%20Demo"
                className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors shrink-0"
              >
                Book Safety Demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {EXTREME_RISK_SCENARIOS.map((sc) => (
                <article
                  key={sc.id}
                  data-gsap="stagger-item"
                  className="group border border-ekson-border bg-white flex flex-col overflow-hidden hover:border-ekson-blue transition-colors"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-ekson-navy">
                    <img
                      src={sc.image}
                      alt={sc.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0e242e]/65 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute top-3 left-3 bg-ekson-navy/92 border border-white/15 text-ekson-cyan text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                      {sc.idx} &middot; {sc.riskLevel}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-2.5">
                      {sc.title}
                    </h3>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                      {sc.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {sc.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] font-semibold bg-ekson-surface border border-ekson-border text-ekson-navy px-2.5 py-1"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/industries/${sc.industrySlug}`}
                      className="inline-flex items-center justify-between pt-4 border-t border-ekson-border text-xs font-bold uppercase tracking-wider text-ekson-blue group-hover:text-ekson-navy transition-colors"
                    >
                      <span>View Related Industry Use Cases</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Solving Very Long & Complex Training */}
        <section className="ekson-brand-ribbon py-24 bg-ekson-navy text-white" id="complex-training">
          <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div data-gsap="fade-up" className="lg:col-span-6 order-2 lg:order-1">
              <div className="border border-white/15 overflow-hidden aspect-[16/10] bg-ekson-ink">
                <img
                  data-gsap="parallax"
                  src="./assets/ekson/services/complex-lab.jpg"
                  alt="Instructors monitoring VR training cohort analytics in control center"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="fade-up" className="lg:col-span-6 order-1 lg:order-2">
              <div className="w-10 h-[1px] bg-ekson-cyan mb-4" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan block mb-3">
                Solving Long &amp; Complex Training
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-tight mb-4">
                Compress Months of Complex Training Into Repeatable Mastery
              </h2>
              <p className="text-base text-white/75 leading-relaxed mb-8">
                Long onboarding cycles, scarce physical machines, and inconsistent instructor scoring
                stall readiness. EKSON eliminates these bottlenecks in one integrated stack.
              </p>

              <div className="space-y-4 mb-8">
                {COMPLEX_SOLUTIONS.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-ekson-ink/40"
                  >
                    <div className="p-4">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-rose-300 mb-1.5">
                        <Clock className="w-3.5 h-3.5" /> Bottleneck
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{row.before}</p>
                    </div>
                    <div className="p-4 bg-white/[0.05]">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-ekson-cyan mb-1.5">
                        <Check className="w-3.5 h-3.5" /> EKSON Solution
                      </div>
                      <p className="text-xs text-white/95 leading-relaxed">{row.after}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/contact?subject=Complex%20Training%20Consultation"
                className="group inline-flex items-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Solve Your Training Bottleneck
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Core Services Snapshot */}
        <section className="py-24 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-3">
                  Core Capabilities
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy leading-tight">
                  Custom VR, Motion Simulators &amp; Training Platform
                </h2>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-blue hover:text-ekson-navy transition-colors"
              >
                All Services &amp; Hardware
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {SERVICES_SNAPSHOT.map((svc) => (
                <article
                  key={svc.idx}
                  data-gsap="stagger-item"
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-blue transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ekson-navy">
                    <img
                      src={svc.img}
                      alt={svc.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-ekson-navy text-ekson-cyan text-[11px] font-bold tracking-widest px-2.5 py-1">
                      {svc.idx}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-ekson-navy tracking-tight mb-2.5">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-6">
                      {svc.desc}
                    </p>
                    <Link
                      to={svc.href}
                      className="inline-flex items-center justify-between pt-4 border-t border-ekson-border text-xs font-bold uppercase tracking-wider text-ekson-blue group-hover:text-ekson-navy transition-colors"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-24 bg-ekson-surface" id="industries">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-3">
                  Industries &amp; Use Cases
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy leading-tight">
                  Dedicated Solutions Across Four Core Sectors
                </h2>
              </div>
              <Link
                to="/industries"
                className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-blue hover:text-ekson-navy transition-colors"
              >
                Explore All Industries
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {INDUSTRIES.map((ind) => (
                <article
                  key={ind.slug}
                  data-gsap="stagger-item"
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-blue transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ekson-navy">
                    <img
                      src={ind.heroImage}
                      alt={ind.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-ekson-navy text-ekson-cyan text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                      {ind.useCases.length} Use Cases
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-ekson-navy tracking-tight mb-2">
                      {ind.title}
                    </h3>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                      {ind.tagline}
                    </p>
                    <Link
                      to={`/industries/${ind.slug}`}
                      className="inline-flex items-center justify-between pt-4 border-t border-ekson-border text-xs font-bold uppercase tracking-wider text-ekson-blue group-hover:text-ekson-navy transition-colors"
                    >
                      <span>View Use Cases</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
      </div>
    </PageTransition>
  );
}
