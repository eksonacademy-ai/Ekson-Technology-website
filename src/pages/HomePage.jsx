import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { CLIENTS, INDUSTRIES, EXTREME_RISK_SCENARIOS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const WHY_PILLARS = [
  {
    num: '01',
    title: 'Up to 90% Retention',
    desc: 'Hands-on simulation produces up to 90% knowledge retention and 95% richer interaction compared with passive slide decks.'
  },
  {
    num: '02',
    title: 'End-to-End In-House',
    desc: '3D engineering, VR software, electric motion platforms, and analytics software—designed and delivered by one accountable team.'
  },
  {
    num: '03',
    title: 'Adaptive AI Coaching',
    desc: 'Scenarios adapt pace, fault injection, and real-time guidance to close each operator’s individual competency gaps.'
  },
  {
    num: '04',
    title: 'Standards Compliant',
    desc: 'Industrial, electrical, and clinical procedures aligned to international safety protocols and audit-ready checklists.'
  }
];

const COMPLEX_BOTTLENECKS = [
  {
    before: 'Months-long waitlists for live aircraft, surgical suites, or heavy machinery stall cohorts.',
    after: 'On-demand VR and electric motion rigs enable 24/7 repeatable practice with zero downtime.'
  },
  {
    before: 'Dense 300-page SOP manuals fail to build muscle memory for cascading multi-step faults.',
    after: 'Interactive 3D workflows and motion feedback turn procedures into instinct under pressure.'
  },
  {
    before: 'Fragmented PDFs, paper rubrics, and spreadsheets obscure true readiness across branches.',
    after: 'One Training Management Platform unifies VR media, checklists, and live cohort analytics.'
  },
  {
    before: 'Multi-site teams receive uneven coaching and inconsistent pass/fail evaluations.',
    after: 'Standardized XR assessments enforce identical safety rubrics and audit trails everywhere.'
  }
];

const CORE_SERVICES = [
  {
    slug: 'custom-vr',
    idx: '01',
    title: 'Custom XR & VR Development',
    desc: 'Bespoke VR, AR, and MR simulations replicating high-voltage, subsea, fire, and clinical environments.',
    img: './assets/ekson/services/hero-hv-tower-vr.jpg'
  },
  {
    slug: 'motion-simulators',
    idx: '02',
    title: 'Motion Simulators',
    desc: 'All-electric 2DOF, 3DOF tripod, cockpit, and multi-seat crew platforms engineered for daily duty.',
    img: './assets/ekson/simulators/ekson-pro-cockpit.jpg'
  },
  {
    slug: 'training-platform',
    idx: '03',
    title: 'Training Management Platform',
    desc: 'Centralized hub connecting VR modules, reference PDFs, trainers, checklists, and readiness metrics.',
    img: './assets/ekson/services/svc-platform-studio.jpg'
  }
];

export default function HomePage() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Full-Bleed Editorial Hero */}
        <section className="relative bg-ekson-navy text-white overflow-hidden">
          <div className="absolute inset-0">
            <img
              data-gsap="parallax"
              src="./assets/ekson/services/hero-hv-tower-vr.jpg"
              alt="Electrical technician repairing a high-voltage transmission tower insulator while wearing a VR headset"
              className="w-full h-full object-cover object-[72%_20%] lg:object-[68%_18%]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0c2028]/95 via-[#183b48]/76 to-[#183b48]/18"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0c2028]/88 via-transparent to-[#0c2028]/25 lg:hidden"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-12 lg:pt-28 lg:pb-16 min-h-[600px] lg:min-h-[700px] flex flex-col justify-between">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end my-auto">
              <div className="lg:col-span-7 max-w-2xl">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[11px] font-bold uppercase tracking-[0.24em] text-ekson-cyan mb-6 flex items-center gap-3"
                >
                  <span className="w-8 h-[1px] bg-ekson-cyan inline-block" aria-hidden="true" />
                  Almotahida Group &middot; Immersive Simulation
                </motion.p>

                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl sm:text-5xl xl:text-[3.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-white"
                  >
                    Train for Extreme Risks
                  </motion.h1>
                </div>
                <div className="overflow-hidden mb-6">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-4xl sm:text-5xl xl:text-[3.85rem] font-bold tracking-[-0.03em] leading-[1.06] text-ekson-cyan"
                  >
                    Without Risking a Life
                  </motion.span>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24 }}
                  className="text-base md:text-lg text-white/82 leading-relaxed max-w-xl mb-10"
                >
                  Custom VR training for high-voltage, subsea, fire, and clinical teams—paired with
                  electric motion simulators and a unified assessment platform.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.32 }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <Link
                    to="/services/custom-vr"
                    className="group inline-flex items-center gap-2.5 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                  >
                    Explore VR Training
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-2 border border-white/45 bg-[#0c2028]/35 backdrop-blur-sm text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-ekson-navy transition-colors"
                  >
                    View Case Studies
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.36 }}
                className="lg:col-span-5 hidden lg:flex justify-end"
              >
                <div className="bg-[#0c2028]/72 backdrop-blur-md border-l-2 border-l-ekson-cyan px-5 py-4 max-w-xs">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-1">
                    400kV Transmission Simulation
                  </p>
                  <p className="text-sm font-semibold text-white leading-snug">
                    Insulator maintenance &amp; arc-flash clearance rehearsed before field deployment.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Integrated animated KPI strip */}
            <div className="mt-16 pt-7 border-t border-white/18 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                { target: 25, suffix: '+', label: 'Enterprise Clients' },
                { target: 250, suffix: '+', label: 'Trainings Delivered' },
                { target: 100, suffix: 'k+', label: 'Engineering Hours' },
                { target: 2018, suffix: '', label: 'Cairo & United States' }
              ].map((m) => (
                <div key={m.label}>
                  <div
                    data-gsap="count"
                    data-target={m.target}
                    data-suffix={m.suffix}
                    className="text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums"
                  >
                    {m.target}
                    {m.suffix}
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/65 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted By Logo-Only Slider */}
        <section className="py-9 bg-white border-b border-ekson-border" aria-label="Trusted by Clients">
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
                  className="flex items-center justify-center h-11 min-w-[130px] px-3"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-9 max-w-[140px] w-auto object-contain grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why EKSON — Clean Swiss Editorial Grid */}
        <section className="py-24 bg-white border-b border-ekson-border" id="why-ekson">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
              <div data-gsap="fade-up" className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
                  Why EKSON Technology
                </p>
                <h2 className="text-3xl md:text-[2.6rem] font-bold tracking-[-0.028em] text-ekson-navy leading-[1.12]">
                  Built in-house for measurable safety and operational impact.
                </h2>
              </div>
              <div data-gsap="fade-up" className="lg:col-span-5">
                <p className="text-base text-ekson-muted leading-relaxed">
                  Since 2018, our software engineers, 3D artists, instructional designers, and motion
                  hardware specialists have delivered simulation systems across MENA and the US.
                </p>
              </div>
            </div>

            <div data-gsap="line-reveal" className="h-[1px] bg-ekson-border mb-12" />

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16"
            >
              {WHY_PILLARS.map((item) => (
                <article key={item.num} data-gsap="stagger-item">
                  <span className="text-xs font-bold tracking-[0.18em] text-ekson-blue block mb-4">
                    {item.num}
                  </span>
                  <h3 className="text-lg font-bold text-ekson-navy tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-ekson-border"
            >
              <div data-gsap="stagger-item">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                  Vision
                </span>
                <p className="text-lg font-medium text-ekson-navy leading-relaxed">
                  To redefine how people learn, practice, and perform by making immersive technology
                  intuitive, inclusive, and impactful.
                </p>
              </div>
              <div data-gsap="stagger-item">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                  Mission
                </span>
                <p className="text-lg font-medium text-ekson-navy leading-relaxed">
                  To innovate, educate, and empower through simulation that turns complex procedures
                  into memorable, repeatable readiness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Extreme-Risk Training Scenarios — Clean Editorial 2x2 Showcase */}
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
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
                  High-Risk Operations
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
                  Rehearse Ultra-Hazardous Scenarios Safely in VR
                </h2>
              </div>
              <Link
                to="/contact?subject=Extreme-Risk%20VR%20Training%20Demo"
                className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy shrink-0 pb-1"
              >
                Book a Safety Demo
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
              {EXTREME_RISK_SCENARIOS.map((sc) => (
                <article key={sc.id} className="group flex flex-col">
                  <div
                    data-gsap="curtain"
                    className="relative aspect-[16/9] overflow-hidden bg-ekson-navy mb-5"
                  >
                    <img
                      src={sc.image}
                      alt={sc.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-ekson-blue mb-2">
                    <span>{sc.riskLevel}</span>
                    <span className="text-ekson-muted">{sc.idx}</span>
                  </div>
                  <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-2.5">
                    {sc.title}
                  </h3>
                  <p className="text-sm text-ekson-muted leading-relaxed mb-4 flex-1">
                    {sc.summary}
                  </p>
                  <Link
                    to={`/industries/${sc.industrySlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy group-hover:text-ekson-blue transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Motion Simulators Feature Band — Bright Studio Aesthetic */}
        <section className="py-24 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div data-gsap="fade-up" className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
                  Electric Motion Platforms
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight mb-5">
                  Precision Simulators Built for Continuous Training
                </h2>
                <p className="text-base text-ekson-muted leading-relaxed mb-8">
                  From compact 2DOF classroom decks and 3DOF heavy-equipment tripods to four-seat
                  crew theaters—every platform runs on clean, maintenance-free electric actuators.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/services/motion-simulators"
                    className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                  >
                    Configure Simulators
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div data-gsap="curtain" className="sm:col-span-2 aspect-[16/9] overflow-hidden bg-ekson-surface border border-ekson-border">
                  <img
                    src="./assets/ekson/simulators/ekson-pro-cockpit.jpg"
                    alt="EKSON Apex full-motion simulator cockpit"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div data-gsap="curtain" className="aspect-[16/10] overflow-hidden bg-ekson-surface border border-ekson-border">
                  <img
                    src="./assets/ekson/simulators/ekson-3dof-tripod.jpg"
                    alt="EKSON Industrial 3DOF tripod motion simulator"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div data-gsap="curtain" className="aspect-[16/10] overflow-hidden bg-ekson-surface border border-ekson-border">
                  <img
                    src="./assets/ekson/simulators/ekson-multi-crew.jpg"
                    alt="EKSON Multi-seat crew simulation theater"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solving Long & Complex Training */}
        <section className="ekson-brand-ribbon py-24 bg-ekson-navy text-white" id="complex-training">
          <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div data-gsap="curtain" className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden bg-ekson-ink">
                <img
                  data-gsap="parallax"
                  src="./assets/ekson/services/complex-lab.jpg"
                  alt="Instructors monitoring VR training cohort analytics in control center"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="fade-up" className="lg:col-span-7 order-1 lg:order-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-3">
                Training Bottlenecks
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-tight mb-4">
                Compress Months of Complex Training Into Repeatable Mastery
              </h2>
              <p className="text-base text-white/75 leading-relaxed mb-8 max-w-xl">
                Replace equipment waitlists, static manuals, and uneven grading with one integrated
                simulation and analytics stack.
              </p>

              <div className="divide-y divide-white/15 border-y border-white/15 mb-9">
                {COMPLEX_BOTTLENECKS.map((row, idx) => (
                  <div
                    key={idx}
                    className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8"
                  >
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <p className="text-sm text-white/72 leading-relaxed">{row.before}</p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                      <p className="text-sm text-white leading-relaxed">{row.after}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/contact?subject=Complex%20Training%20Consultation"
                className="group inline-flex items-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Discuss Your Training Program
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <section className="py-24 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="fade-up"
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
                  Core Capabilities
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
                  One Partner From 3D Content to Hardware
                </h2>
              </div>
              <Link
                to="/services"
                className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
              >
                All Services
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CORE_SERVICES.map((svc) => (
                <article key={svc.slug} data-gsap="stagger-item" className="group flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-ekson-surface mb-5">
                    <img
                      src={svc.img}
                      alt={svc.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-ekson-blue mb-2">
                    {svc.idx}
                  </span>
                  <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">{svc.desc}</p>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy group-hover:text-ekson-blue transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Industries We Serve — Balanced 2x2 Editorial Grid */}
        <section className="py-24 bg-ekson-surface" id="industries">
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="fade-up"
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue mb-3">
                  Industries &amp; Case Studies
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
                  Applied Solutions Across Four Core Sectors
                </h2>
              </div>
              <Link
                to="/industries"
                className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
              >
                All Industries
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="group flex flex-col"
                >
                  <div
                    data-gsap="curtain"
                    className="aspect-[16/10] overflow-hidden bg-ekson-navy mb-5"
                  >
                    <img
                      src={ind.heroImage}
                      alt={ind.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-ekson-border group-hover:border-ekson-blue transition-colors">
                    <h3 className="text-xl font-bold text-ekson-navy tracking-tight">
                      {ind.title}
                    </h3>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ekson-blue shrink-0">
                      {ind.useCases.length} Case Studies
                    </span>
                  </div>
                  <p className="text-sm text-ekson-muted leading-relaxed mt-3">{ind.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
      </div>
    </PageTransition>
  );
}
