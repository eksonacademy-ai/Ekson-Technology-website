import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  Gauge,
  Globe2,
  Headset,
  LayoutDashboard,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Rocket,
  ShieldCheck,
  PanelsTopLeft,
  Target,
  Users
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import Newsletter from '../components/Newsletter';
import {
  AnimatedCounter,
  CapabilityTicker,
  HoverCard,
  ImageReveal,
  Reveal
} from '../components/MotionPrimitives';
import { CLIENTS, COLLABORATORS } from '../data/eksonData';

const STATS = [
  { icon: Users, target: 25, suffix: '+', label: 'Enterprise Clients' },
  { icon: CheckCircle2, target: 250, suffix: '+', label: 'Trainings Delivered' },
  { icon: Clock, target: 100, suffix: 'k+', label: 'Engineering Hours' },
  { icon: Calendar, target: 2018, suffix: '', label: 'Founded in Cairo' }
];

const TIMELINE = [
  {
    year: '2018',
    icon: Flag,
    title: 'Founded Under Almotahida Group',
    desc: 'Established in Mokattam, Cairo as the dedicated technology arm focused on interactive learning and 3D simulation.'
  },
  {
    year: '2020',
    icon: Headset,
    title: 'Enterprise XR & Medical Expansion',
    desc: 'Scaled bespoke VR, AR, and MR training across university labs, healthcare suites, and industrial safety workflows.'
  },
  {
    year: '2022',
    icon: Gauge,
    title: 'Motion Hardware & Accessibility R&D',
    desc: 'Introduced electric 2DOF and 3DOF motion platforms alongside inclusive simulation and sign-language avatar initiatives.'
  },
  {
    year: '2024',
    icon: Globe2,
    title: 'Specialized Product Ecosystem & US Reach',
    desc: 'Expanded vertical platforms—CareerX, Xabilitys, EKSON Spaces, GuideSift, and Kubix—across MENA and the United States.'
  },
  {
    year: '2026',
    icon: Rocket,
    title: 'Extreme-Risk & Integrated Simulation',
    desc: 'Delivering unified VR environments, electric motion systems, and assessment platforms for high-stakes industries worldwide.'
  }
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Safety Without Compromise',
    desc: 'Every high-risk procedure is rehearsed where mistakes teach instead of harm.'
  },
  {
    icon: Lightbulb,
    title: 'Practical Innovation',
    desc: 'We apply XR, intelligent software, and motion engineering where they solve measurable operational bottlenecks.'
  },
  {
    icon: Users,
    title: 'Human-Centered & Inclusive',
    desc: 'Intuitive interfaces, calibrated motion comfort, and accessible design let every learner perform.'
  },
  {
    icon: Award,
    title: 'Accountable End-to-End',
    desc: 'Strategy, 3D modeling, simulation code, hardware commissioning, and LMS analytics live under one roof.'
  }
];

const IN_HOUSE = [
  { icon: Headset, title: 'Custom XR & VR Studio', desc: '1:1 CAD/BIM twins, interactive SOP physics, and WebXR delivery.', to: '/services/custom-vr' },
  { icon: Gauge, title: 'Motion Systems Engineering', desc: 'All-electric 2DOF, 3DOF tripod, cockpit, and crew platforms.', to: '/services/motion-simulators' },
  { icon: LayoutDashboard, title: 'Training Platform & Analytics', desc: 'Unified VR content hub, digital checklists, and readiness tracking.', to: '/services/training-platform' },
  { icon: PanelsTopLeft, title: 'Vertical Brand Solutions', desc: 'Purpose-built platforms ready to customize and deploy rapidly.', to: '/solutions' }
];

export default function AboutPage() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%']
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="ekson-brand-ribbon bg-ekson-navy text-white py-20 md:py-26">
        <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-white/60 mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-white">About Us</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.06] mb-6"
            >
              Engineering Safer, Smarter{' '}
              <span className="text-ekson-cyan">Real-World Readiness</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="text-base md:text-lg text-white/80 leading-relaxed max-w-xl mb-9"
            >
              EKSON Technology is the technology arm of Almotahida Group. Founded in Cairo in 2018,
              we design and build custom VR simulations, electric motion platforms, and unified
              training software for organizations across MENA and the United States.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap gap-3"
            >
              <MagneticButton>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Explore Capabilities
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </MagneticButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-white/40 text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-ekson-navy transition-colors"
              >
                Meet Our Team
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal
              src="./assets/ekson/services/complex-lab.jpg"
              alt="EKSON Technology team reviewing VR training cohort analytics"
              loading="eager"
              className="aspect-[16/10] border border-white/15"
            />
          </div>
        </div>
      </section>

      <CapabilityTicker />

      {/* Animated Stats */}
      <section className="py-16 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ icon: Icon, target, suffix, label }, i) => (
            <Reveal key={label} delay={i * 0.08} className="flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 bg-ekson-surface border border-ekson-border flex items-center justify-center text-ekson-blue">
                <Icon className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <div className="text-3xl font-bold tracking-tight text-ekson-navy">
                  <AnimatedCounter target={target} suffix={suffix} />
                </div>
                <div className="text-xs font-medium text-ekson-muted mt-1">{label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-ekson-surface border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="right" className="lg:col-span-6">
            <ImageReveal
              src="./assets/ekson/simulators/ekson-multi-crew.jpg"
              alt="EKSON Multi-Seat Crew Simulation Theater"
              className="aspect-[16/10] border border-ekson-border"
            />
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy mb-5">
              One Multidisciplinary Team, From Concept to Commissioning
            </h2>
            <p className="text-base text-ekson-muted leading-relaxed mb-5">
              Training high-stakes operators should never depend on scattered subcontractors. Inside
              EKSON, software engineers, 3D environment artists, instructional designers, software
              specialists, and electro-mechanical technicians work side by side.
            </p>
            <p className="text-base text-ekson-muted leading-relaxed mb-8">
              Whether recreating a 400kV transmission tower, a surgical operating room, or a
              four-seat motion simulation theater, we build reliable systems engineered for daily
              multi-shift use.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-ekson-border">
              <div className="flex items-center gap-3 text-sm font-semibold text-ekson-navy">
                <Building2 className="w-4 h-4 text-ekson-blue shrink-0" />
                <span>Part of Almotahida Group</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-ekson-navy">
                <MapPin className="w-4 h-4 text-ekson-blue shrink-0" />
                <span>Mokattam, Cairo &amp; US Operations</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Animated Journey Timeline */}
      <section className="py-24 bg-white border-b border-ekson-border" ref={timelineRef}>
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy mb-3">
              Our Journey Since 2018
            </h2>
            <p className="text-base text-ekson-muted max-w-xl">
              Steady engineering growth across simulation software, motion hardware, and intelligent software.
            </p>
          </Reveal>

          <div className="relative pl-10 md:pl-12">
            {/* Background track + scroll-drawn active spine */}
            <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-ekson-border" aria-hidden="true" />
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
              className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-ekson-cyan"
              aria-hidden="true"
            />

            <div className="space-y-12">
              {TIMELINE.map(({ year, icon: Icon, title, desc }, i) => (
                <Reveal key={year} direction="left" delay={i * 0.06} className="relative">
                  <div className="absolute -left-10 md:-left-12 top-0.5 w-8 h-8 bg-white border-2 border-ekson-blue text-ekson-blue flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.18em] text-ekson-blue block mb-1">
                    {year}
                  </span>
                  <h3 className="text-xl font-bold text-ekson-navy tracking-tight mb-1.5">{title}</h3>
                  <p className="text-sm md:text-base text-ekson-muted leading-relaxed">{desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="py-24 bg-ekson-surface border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <HoverCard className="ekson-brand-ribbon bg-ekson-navy text-white p-9">
              <div className="relative z-10">
                <div className="w-11 h-11 bg-white/10 border border-white/15 flex items-center justify-center text-ekson-cyan mb-5">
                  <Eye className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
                <p className="text-base text-white/85 leading-relaxed">
                  To redefine how people learn, practice, and perform by making immersive technology
                  intuitive, inclusive, and impactful.
                </p>
              </div>
            </HoverCard>

            <HoverCard delay={0.1} className="bg-ekson-blue text-white p-9">
              <div className="w-11 h-11 bg-white/12 border border-white/20 flex items-center justify-center text-white mb-5">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
              <p className="text-base text-white/90 leading-relaxed">
                To innovate, educate, and empower through simulation that turns complex procedures
                into memorable, repeatable readiness.
              </p>
            </HoverCard>
          </div>

          <Reveal className="mb-10">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-ekson-navy">
              What Guides Our Work
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <HoverCard
                key={title}
                delay={i * 0.07}
                className="bg-white border border-ekson-border p-7 hover:border-ekson-blue hover:shadow-[0_14px_34px_rgba(24,59,72,0.08)] transition-all"
              >
                <div className="w-10 h-10 bg-ekson-surface text-ekson-blue flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <h3 className="text-lg font-bold text-ekson-navy mb-2">{title}</h3>
                <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* What We Build In-House */}
      <section className="py-24 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy">
              What We Build In-House
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {IN_HOUSE.map(({ icon: Icon, title, desc, to }, i) => (
              <HoverCard key={title} delay={i * 0.07}>
                <Link
                  to={to}
                  className="group h-full flex flex-col border border-ekson-border p-7 hover:border-ekson-blue hover:shadow-[0_14px_34px_rgba(24,59,72,0.08)] transition-all bg-white"
                >
                  <div className="w-11 h-11 bg-ekson-navy text-ekson-cyan flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ekson-navy mb-2">{title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">{desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* Clients & Collaborators */}
      <section className="py-16 bg-ekson-surface border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6 mb-10 text-center">
          <h2 className="text-xl font-bold text-ekson-navy">Trusted by Leading Organizations</h2>
        </div>
        <div className="ekson-marquee-wrap ekson-marquee-mask overflow-hidden mb-10">
          <div className="ekson-marquee-track gap-16 md:gap-20">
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
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap justify-center gap-x-8 gap-y-2.5 text-xs font-semibold text-ekson-muted">
          {COLLABORATORS.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>

      {/* Direct Contact Strip */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-tight mb-2">
              Ready to Build With EKSON?
            </h2>
            <div className="flex flex-wrap items-center gap-6 text-sm text-ekson-muted mt-3">
              <a href="mailto:info@eksontech.com" className="inline-flex items-center gap-2 hover:text-ekson-blue transition-colors">
                <Mail className="w-4 h-4 text-ekson-blue" /> info@eksontech.com
              </a>
              <a href="tel:+201015614440" className="inline-flex items-center gap-2 hover:text-ekson-blue transition-colors">
                <Phone className="w-4 h-4 text-ekson-blue" /> +20 101 561 4440
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-ekson-blue" /> Mokattam, Cairo, Egypt
              </span>
            </div>
          </Reveal>
          <MagneticButton>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </MagneticButton>
        </div>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
