import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import MagneticButton from '../components/MagneticButton';
import SimulatorConfigurator from '../components/SimulatorConfigurator';
import Newsletter from '../components/Newsletter';
import { SERVICES, INDUSTRIES, EXTREME_RISK_SCENARIOS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const SERVICE_STORIES = {
  'custom-vr': {
    challenge:
      'High-stakes procedures on live grids, rigs, and operating rooms cannot be paused for novice trial-and-error, leaving crews under-prepared when rare emergencies strike.',
    solution:
      'EKSON converts your exact SOPs and CAD/BIM facility twins into repeatable VR, AR, and MR scenarios—letting teams drill complex failures safely until execution becomes instinct.',
    metric: 'Zero',
    metricLabel: 'live-equipment risk during emergency rehearsal'
  },
  'motion-simulators': {
    challenge:
      'Static screens fail to teach braking transfer, turbulence, or crane sway—while legacy hydraulic platforms suffer fluid leaks, noise, and costly downtime.',
    solution:
      'Our all-electric servo motion platforms synchronize heave, pitch, and roll directly with VR telemetry and physical controls for clean, quiet, multi-shift training.',
    metric: '100%',
    metricLabel: 'electric actuator drive with zero hydraulics'
  },
  'training-platform': {
    challenge:
      'When programs scatter 360° videos, PDF manuals, VR headsets, and paper rubrics across separate tools, instructors lose visibility into who is actually cleared for duty.',
    solution:
      'One browser-accessible Training Management Platform unifies immersive modules, live headset monitoring, digital checklists, and audit-ready cohort readiness reports.',
    metric: '1 Hub',
    metricLabel: 'for content, trainers, trainees & compliance logs'
  }
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const story = SERVICE_STORIES[service.slug] || SERVICE_STORIES['custom-vr'];

  useGsapScroll(pageRef, [service.slug]);

  useEffect(() => {
    document.title = `${service.title} | EKSON Technology`;
  }, [service.title]);

  const related = INDUSTRIES.filter((i) => service.relatedIndustries.includes(i.slug));

  return (
    <PageTransition key={service.slug}>
      <div ref={pageRef}>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-ekson-blue transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">{service.shortTitle}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4"
            >
              {service.title}
            </motion.h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              {service.tagline}
            </p>
          </div>
        </section>

        <StoryArc
          challenge={story.challenge}
          solution={story.solution}
          metric={story.metric}
          metricLabel={story.metricLabel}
        />

        {/* Overview Split */}
        <section className="py-22 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-gsap="fade-up" className="lg:col-span-6">
              <p className="text-base md:text-lg text-ekson-navy leading-relaxed mb-6">
                {service.overview}
              </p>
              <div className="text-xs font-semibold text-ekson-blue mb-8">{service.tags}</div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(service.title + ' Inquiry')}`}
                    className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                  >
                    Request a Proposal
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </MagneticButton>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-ekson-border text-ekson-navy px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:border-ekson-navy transition-colors"
                >
                  All Services
                </Link>
              </div>
            </div>
            <div data-gsap="curtain" className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden bg-ekson-surface">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities & Workflow */}
        <section className="py-22 bg-ekson-surface border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <h2
              data-gsap="fade-up"
              className="text-3xl font-bold tracking-[-0.025em] text-ekson-navy mb-10"
            >
              Key Capabilities
            </h2>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pb-16 mb-16 border-b border-ekson-border"
            >
              {service.capabilities.map((cap) => (
                <div key={cap.title} data-gsap="stagger-item" className="flex items-start gap-4">
                  <Check className="w-5 h-5 text-ekson-blue shrink-0 mt-0.5 stroke-[2.2]" />
                  <div>
                    <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{cap.title}</h3>
                    <p className="text-sm text-ekson-muted leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2
              data-gsap="fade-up"
              className="text-3xl font-bold tracking-[-0.025em] text-ekson-navy mb-10"
            >
              From Concept to Live Deployment
            </h2>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {service.workflow.map((w) => (
                <div key={w.step} data-gsap="stagger-item" className="border-t-2 border-t-ekson-cyan pt-5">
                  <div className="text-xs font-bold tracking-[0.16em] text-ekson-blue mb-2.5">
                    {w.step}
                  </div>
                  <h3 className="text-base font-bold text-ekson-navy mb-2">{w.title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {service.slug === 'motion-simulators' && <SimulatorConfigurator />}

        {service.slug === 'custom-vr' && (
          <section className="ekson-brand-ribbon py-24 bg-ekson-navy text-white">
            <div className="relative z-10 mx-auto max-w-7xl px-6">
              <div data-gsap="fade-up" className="max-w-2xl mb-14">
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] mb-3">
                  Built for the World&apos;s Most Dangerous Jobs
                </h2>
                <p className="text-sm md:text-base text-white/75 leading-relaxed">
                  Prepare crews to execute split-second survival and maintenance protocols in lethal
                  environments—with zero physical exposure.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {EXTREME_RISK_SCENARIOS.map((sc) => (
                  <article key={sc.id} className="group flex flex-col">
                    <div
                      data-gsap="curtain"
                      className="aspect-[16/9] overflow-hidden bg-ekson-ink mb-5"
                    >
                      <img
                        src={sc.image}
                        alt={sc.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{sc.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed flex-1 mb-4">
                      {sc.summary}
                    </p>
                    <Link
                      to={`/industries/${sc.industrySlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-cyan hover:text-white transition-colors"
                    >
                      See Industry Case Studies <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Industries */}
        <section className="py-22 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-[-0.02em]">
                Where {service.shortTitle} Delivers Impact
              </h2>
              <Link
                to="/industries"
                className="ekson-link-line text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1"
              >
                All Industries &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((ind) => (
                <Link key={ind.slug} to={`/industries/${ind.slug}`} className="group flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-ekson-surface mb-4">
                    <img
                      src={ind.heroImage}
                      alt={ind.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{ind.title}</h3>
                  <p className="text-sm text-ekson-muted mb-3">{ind.tagline}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue">
                    Explore Case Studies <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-14 pt-8 border-t border-ekson-border flex flex-wrap gap-x-8 gap-y-3">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                    s.slug === service.slug
                      ? 'border-ekson-blue text-ekson-navy'
                      : 'border-transparent text-ekson-muted hover:text-ekson-navy'
                  }`}
                >
                  {s.shortTitle}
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
