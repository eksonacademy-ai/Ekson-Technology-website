import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  Check,
  Clock,
  Droplets,
  Eye,
  Flame,
  Gauge,
  GraduationCap,
  HardHat,
  RectangleGoggles,
  HeartPulse,
  Layers,
  LayoutDashboard,
  ShieldAlert,
  Target,
  Waves,
  Zap
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import ProgramWorkflow from '../components/ProgramWorkflow';
import PlatformPreview from '../components/PlatformPreview';
import EnterpriseReadiness from '../components/EnterpriseReadiness';
import FirefightingSlider from '../components/FirefightingSlider';
import FaqSection from '../components/FaqSection';
import Newsletter from '../components/Newsletter';
import {
  AnimatedCounter,
  CapabilityTicker,
  HoverCard,
  ImageReveal,
  ParallaxFrame,
  Reveal
} from '../components/MotionPrimitives';
import { CLIENTS, INDUSTRIES, SOLUTIONS, EXTREME_RISK_SCENARIOS } from '../data/eksonData';

const WHY_PILLARS = [
  {
    icon: Award,
    title: 'Higher Knowledge Retention',
    desc: 'Interactive digital workflows and simulation deliver higher knowledge retention than passive slide decks or static manuals.'
  },
  {
    icon: Layers,
    title: 'In-House Engineering',
    desc: 'Web platforms, AI tools, 3D development, VR software, and electric motion simulators, all built and supported by one team.'
  },
  {
    icon: BrainCircuit,
    title: 'Adaptive AI & Digital UX',
    desc: 'Guided SOP search, AI coaching, bilingual EN/AR portals, and smart fault injection adapt to every learner’s pace.'
  },
  {
    icon: BadgeCheck,
    title: 'Standards-Aligned',
    desc: 'Industrial, electrical, and clinical procedures aligned to international safety protocols and audit-ready checklists.'
  }
];

const SCENARIO_ICONS = {
  'hv-tower-vr': Zap,
  'underwater-welding': Waves,
  'fire-blocked-exit': Flame,
  'confined-space': ShieldAlert
};

const COMPLEX_BOTTLENECKS = [
  {
    before: 'Months-long waitlists for live aircraft, surgical suites, or heavy machinery stall cohorts.',
    after: 'On-demand web, VR, and electric motion simulators enable 24/7 repeatable practice with zero downtime.'
  },
  {
    before: 'Dense 300-page SOP manuals fail to build muscle memory for cascading multi-step faults.',
    after: 'Interactive digital guides, 3D workflows, and motion feedback turn procedures into instinct.'
  },
  {
    before: 'Fragmented PDFs, paper rubrics, and spreadsheets obscure true readiness across branches.',
    after: 'One Digital Learning Platform unifies web modules, VR media, checklists, and live cohort analytics.'
  },
  {
    before: 'Multi-site teams receive uneven coaching and inconsistent pass/fail evaluations.',
    after: 'Standardized digital and XR assessments enforce identical rubrics and audit trails everywhere.'
  }
];

const CORE_SERVICES = [
  {
    slug: 'training-platform',
    icon: LayoutDashboard,
    title: 'Digital Learning Platforms',
    desc: 'Custom web portals, AI knowledge tools, interactive checklists, WebXR modules, and LMS-ready analytics.',
    img: './assets/ekson/services/svc-platform-studio.jpg'
  },
  {
    slug: 'custom-vr',
    icon: RectangleGoggles,
    title: 'Custom XR & VR Development',
    desc: 'Custom VR, AR, and MR simulations replicating high-voltage, subsea, fire, and clinical environments.',
    img: './assets/ekson/industries/edu-robotics-vr.jpg'
  },
  {
    slug: 'motion-simulators',
    icon: Gauge,
    title: 'Motion Simulators',
    desc: 'All-electric 2DOF, 3DOF tripod, cockpit, and multi-seat crew motion simulators engineered for daily duty.',
    img: './assets/ekson/simulators/ekson-pro-cockpit.jpg'
  }
];

const INDUSTRY_ICONS = {
  'oil-gas': Droplets,
  healthcare: HeartPulse,
  construction: HardHat,
  education: GraduationCap
};

export default function HomePage() {
  const heroRef = useRef(null);
  const { hash } = useLocation();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroTextY = useTransform(heroProgress, [0, 1], ['0%', '14%']);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.18]);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
    return () => clearTimeout(t);
  }, [hash]);

  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageTransition>
      {/* Full-Bleed Animated Hero */}
      <section ref={heroRef} className="relative bg-ekson-navy text-white overflow-hidden">
        <motion.div style={{ y: heroImgY }} className="absolute inset-0 will-change-transform">
          <img
            src="./assets/ekson/services/hero-hv-tower-vr.jpg"
            alt="Electrical technician repairing a high-voltage transmission tower insulator while wearing a VR headset"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[72%_20%] lg:object-[68%_18%] ekson-ken-burns"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0c2028]/95 via-[#183b48]/74 to-[#183b48]/18"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0c2028]/88 via-transparent to-[#0c2028]/25 lg:hidden"
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto max-w-7xl px-6 pt-22 pb-14 lg:pt-30 lg:pb-14 min-h-[620px] lg:min-h-[720px] flex flex-col justify-between will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end my-auto">
            <div className="lg:col-span-8 max-w-2xl">
              <h1 className="mb-7 text-4xl sm:text-5xl xl:text-[4rem] font-bold tracking-[-0.032em] leading-[1.04]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-white"
                  >
                    Digital Solutions &amp;
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.78, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-ekson-cyan"
                  >
                    Real-World Simulation
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.24 }}
                className="text-base md:text-lg text-white/82 leading-relaxed max-w-xl mb-10"
              >
                Web training platforms, AI workflows, custom VR safety simulations, and electric
                motion simulators, all engineered in-house for high-impact learning and operations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="flex flex-wrap items-center gap-4"
              >
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => scrollToId('platform-preview')}
                    className="group inline-flex items-center gap-2.5 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
                  >
                    <Layers className="w-4 h-4" />
                    Explore Digital &amp; VR
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </MagneticButton>
                <Link
                  to="/contact?subject=Live%20Demo%20Request"
                  className="inline-flex items-center gap-2 border border-white/45 bg-[#0c2028]/35 backdrop-blur-sm text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-ekson-navy transition-colors"
                >
                  Book a Demo
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Integrated animated KPI strip + floating scroll cue */}
          <div className="mt-16 pt-7 border-t border-white/18 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 flex-1">
              {[
                { target: 25, suffix: '+', label: 'Enterprise Clients' },
                { target: 250, suffix: '+', label: 'Training Programs Delivered' },
                { target: 100, suffix: 'k+', label: 'Engineering Hours' },
                { target: 2018, suffix: '', label: 'Founded in Cairo' }
              ].map((m) => (
                <div key={m.label}>
                  <div className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    <AnimatedCounter target={m.target} suffix={m.suffix} />
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/65 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToId('why-ekson')}
              className="hidden lg:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70 hover:text-ekson-cyan transition-colors ekson-float-slow cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown className="w-4 h-4 text-ekson-cyan" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Trusted By Logo-Only Slider */}
      <section className="py-9 bg-white border-b border-ekson-border" aria-label="Trusted by Clients">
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

      {/* Why EKSON */}
      <section className="py-24 bg-white border-b border-ekson-border" id="why-ekson">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <Reveal className="lg:col-span-7">
              <h2 className="text-3xl md:text-[2.6rem] font-bold tracking-[-0.028em] text-ekson-navy leading-[1.12]">
                Built In-House for Measurable Safety and Operational Impact
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-base text-ekson-muted leading-relaxed">
                Since 2018, our software engineers, 3D artists, instructional designers, and motion
                hardware specialists have delivered simulation systems across MENA and the US.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {WHY_PILLARS.map(({ icon: Icon, title, desc }, i) => (
              <HoverCard
                key={title}
                delay={i * 0.08}
                className="group p-7 bg-ekson-surface/55 border border-ekson-border hover:bg-white hover:border-ekson-blue hover:shadow-[0_14px_34px_rgba(24,59,72,0.08)] transition-all"
              >
                <div className="w-11 h-11 bg-white border border-ekson-border text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <h3 className="text-lg font-bold text-ekson-navy tracking-tight mb-2.5">
                  {title}
                </h3>
                <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
              </HoverCard>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <HoverCard className="ekson-brand-ribbon bg-ekson-navy text-white p-8 flex items-start gap-5">
              <div className="relative z-10 w-11 h-11 shrink-0 bg-white/10 text-ekson-cyan flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <div className="relative z-10">
                <h3 className="text-base font-bold text-ekson-cyan mb-2">Vision</h3>
                <p className="text-base text-white/90 leading-relaxed">
                  To be a leading technology partner in immersive learning, transforming how people
                  learn, train, and perform through accessible and practical innovation.
                </p>
              </div>
            </HoverCard>
            <HoverCard delay={0.1} className="bg-ekson-blue text-white p-8 flex items-start gap-5">
              <div className="w-11 h-11 shrink-0 bg-white/12 text-white flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-cyan-200 mb-2">Mission</h3>
                <p className="text-base text-white/90 leading-relaxed">
                  To design and deliver reliable digital platforms, immersive simulations, and
                  motion systems that help organizations build safer, more capable, and job-ready
                  teams.
                </p>
              </div>
            </HoverCard>
          </div>
        </div>
      </section>

      <ProgramWorkflow />
      <PlatformPreview />
      <CapabilityTicker />

      {/* Extreme-Risk Training Scenarios */}
      <section
        className="py-24 bg-ekson-surface border-b border-ekson-border"
        id="extreme-risk-scenarios"
      >
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight max-w-2xl">
              Rehearse High-Risk Scenarios Safely in VR
            </h2>
            <Link
              to="/contact?subject=Extreme-Risk%20VR%20Training%20Demo"
              className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy shrink-0 pb-1"
            >
              Book a Demo
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
            {EXTREME_RISK_SCENARIOS.map((sc, i) => {
              const Icon = SCENARIO_ICONS[sc.id] || ShieldAlert;
              return (
                <Reveal key={sc.id} delay={i * 0.08} className="group flex flex-col">
                  <div className="relative mb-5">
                    <ImageReveal
                      src={sc.image}
                      alt={sc.alt}
                      className="aspect-[16/9]"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 w-10 h-10 bg-ekson-navy/90 backdrop-blur-sm text-ekson-cyan flex items-center justify-center border border-white/15">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-2.5 flex items-center gap-2.5">
                    <span>{sc.title}</span>
                  </h3>
                  <p className="text-sm text-ekson-muted leading-relaxed mb-4 flex-1">
                    {sc.summary}
                  </p>
                  <Link
                    to={`/industries/${sc.industrySlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy group-hover:text-ekson-blue transition-colors"
                  >
                    <span>View Use Cases</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FirefightingSlider />

      {/* Motion Simulators Feature Band */}
      <section className="py-24 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="right" className="lg:col-span-5">
              <div className="w-12 h-12 bg-ekson-surface border border-ekson-border text-ekson-blue flex items-center justify-center mb-6">
                <Gauge className="w-6 h-6 stroke-[1.8]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight mb-5">
                Heavy Machinery Simulators Built for Real-World Training
              </h2>
              <p className="text-base text-ekson-muted leading-relaxed mb-8">
                From dual-joystick tower crane cabs and heavy oilfield truck simulators to 3DOF
                tripod trainers, every unit runs on clean, low-maintenance electric actuators.
              </p>
              <MagneticButton>
                <Link
                  to="/services/motion-simulators"
                  className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                >
                  View Simulators
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </MagneticButton>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ImageReveal
                src="./assets/ekson/industries/const-crane-sim.jpg"
                alt="Tower crane operator training inside a dual-joystick simulator cabin overlooking high-rise construction"
                className="sm:col-span-2 aspect-[16/9] border border-ekson-border bg-ekson-surface"
                imgClassName="hover:scale-105"
              />
              <ImageReveal
                src="./assets/ekson/industries/oilgas-fleet-sim.jpg"
                alt="Driver training inside a heavy oilfield truck motion simulator facing desert haul roads"
                className="aspect-[16/10] border border-ekson-border bg-ekson-surface"
                imgClassName="hover:scale-105"
              />
              <ImageReveal
                src="./assets/ekson/simulators/ekson-3dof-tripod.jpg"
                alt="EKSON Industrial 3DOF tripod motion simulator with dual joysticks and VR mount"
                className="aspect-[16/10] border border-ekson-border bg-ekson-surface"
                imgClassName="hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solving Long & Complex Training */}
      <section className="ekson-brand-ribbon py-24 bg-ekson-navy text-white" id="complex-training">
        <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ParallaxFrame
              src="./assets/ekson/services/complex-lab.jpg"
              alt="Instructors monitoring VR training cohort analytics in control center"
              className="aspect-[4/3] border border-white/15"
            />
          </div>

          <Reveal direction="left" className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-tight mb-4">
              Compress Months of Complex Training Into Repeatable Mastery
            </h2>
            <p className="text-base text-white/75 leading-relaxed mb-8 max-w-xl">
              Replace equipment waitlists, static manuals, and uneven grading with one integrated
              simulation and analytics stack.
            </p>

            <div className="divide-y divide-white/15 border-y border-white/15 mb-9">
              {COMPLEX_BOTTLENECKS.map((row, idx) => (
                <Reveal key={idx} delay={idx * 0.06} className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                    <p className="text-sm text-white/72 leading-relaxed">{row.before}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                    <p className="text-sm text-white leading-relaxed">{row.after}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <MagneticButton>
              <Link
                to="/contact?subject=Complex%20Training%20Consultation"
                className="group inline-flex items-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Discuss Your Training Program
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
          </Reveal>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight max-w-xl">
              One Engineering Team From Software to Simulators
            </h2>
            <Link
              to="/services"
              className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
            >
              All Services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_SERVICES.map(({ slug, icon: Icon, title, desc, img }, i) => (
              <HoverCard key={slug} delay={i * 0.08} className="group flex flex-col">
                <div className="relative mb-5">
                  <ImageReveal src={img} alt={title} className="aspect-[16/10]" imgClassName="group-hover:scale-105" />
                  <div className="absolute bottom-3 left-3 w-10 h-10 bg-white text-ekson-blue shadow-sm flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-2">{title}</h3>
                <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">{desc}</p>
                <Link
                  to={`/services/${slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy group-hover:text-ekson-blue transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </HoverCard>
            ))}
          </div>

          <Reveal className="mt-14 pt-8 border-t border-ekson-border flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-ekson-muted">
              Solutions
            </span>
            <div className="flex flex-wrap gap-3">
              {SOLUTIONS.map((sol) => (
                <Link
                  key={sol.slug}
                  to={`/solutions/${sol.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-ekson-surface border border-ekson-border text-xs font-bold text-ekson-navy hover:border-ekson-blue hover:text-ekson-blue transition-colors"
                >
                  <span>{sol.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ekson-blue" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 bg-ekson-surface border-b border-ekson-border" id="industries">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight max-w-xl">
              Use Cases Across Four Core Sectors
            </h2>
            <Link
              to="/industries"
              className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
            >
              All Use Cases
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {INDUSTRIES.map((ind, i) => {
              const Icon = INDUSTRY_ICONS[ind.slug] || ShieldAlert;
              return (
                <HoverCard key={ind.slug} delay={i * 0.08}>
                  <Link to={`/industries/${ind.slug}`} className="group flex flex-col">
                    <ImageReveal
                      src={ind.heroImage}
                      alt={ind.title}
                      className="aspect-[16/10] mb-5"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-ekson-border group-hover:border-ekson-blue transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white border border-ekson-border text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4 stroke-[1.9]" />
                        </div>
                        <h3 className="text-xl font-bold text-ekson-navy tracking-tight">
                          {ind.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ekson-blue shrink-0">
                        {ind.useCases.length} Use Cases
                      </span>
                    </div>
                    <p className="text-sm text-ekson-muted leading-relaxed mt-3">{ind.tagline}</p>
                  </Link>
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      <EnterpriseReadiness />
      <FaqSection />
      <Newsletter />
    </PageTransition>
  );
}
