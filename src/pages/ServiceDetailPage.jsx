import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Check,
  Droplets,
  Flame,
  Gauge,
  GraduationCap,
  HardHat,
  RectangleGoggles,
  HeartPulse,
  LayoutDashboard,
  Rocket,
  Search,
  ShieldAlert,
  ShieldCheck,
  Waves,
  Zap
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import PlatformPreview from '../components/PlatformPreview';
import SimulatorConfigurator from '../components/SimulatorConfigurator';
import FirefightingSlider from '../components/FirefightingSlider';
import Newsletter from '../components/Newsletter';
import { HoverCard, ImageReveal, Reveal } from '../components/MotionPrimitives';
import { SERVICES, INDUSTRIES, EXTREME_RISK_SCENARIOS } from '../data/eksonData';
import { setPageSeo } from '../utils/seo';

const SERVICE_ICONS = {
  'custom-vr': RectangleGoggles,
  'motion-simulators': Gauge,
  'training-platform': LayoutDashboard
};

const WORKFLOW_ICONS = [Search, Box, ShieldCheck, Rocket];

const INDUSTRY_ICONS = {
  'oil-gas': Droplets,
  healthcare: HeartPulse,
  construction: HardHat,
  education: GraduationCap
};

const SCENARIO_ICONS = {
  'hv-tower-vr': Zap,
  'underwater-welding': Waves,
  'fire-blocked-exit': Flame,
  'confined-space': ShieldAlert
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const HeroIcon = SERVICE_ICONS[service.slug] || RectangleGoggles;

  useEffect(() => {
    setPageSeo({
      title: `${service.title} | EKSON Technology`,
      description: `${service.tagline} ${service.overview}`
    });
  }, [service.title, service.tagline, service.overview]);

  const related = INDUSTRIES.filter((i) => service.relatedIndustries.includes(i.slug));

  return (
    <PageTransition key={service.slug}>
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
          <Reveal className="flex items-start gap-5">
            <div className="w-13 h-13 shrink-0 bg-ekson-navy text-ekson-cyan flex items-center justify-center mt-1 hidden sm:flex">
              <HeroIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
                {service.title}
              </h1>
              <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
                {service.tagline}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview Split */}
      <section className="py-22 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="right" className="lg:col-span-6">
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
          </Reveal>
          <div className="lg:col-span-6">
            <ImageReveal
              src={service.image}
              alt={service.title}
              loading="eager"
              className="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* Capabilities & Workflow */}
      <section className="py-22 bg-ekson-surface border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-ekson-navy mb-10">
              Key Capabilities
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-16 mb-16 border-b border-ekson-border">
            {service.capabilities.map((cap, i) => (
              <HoverCard
                key={cap.title}
                delay={i * 0.06}
                className="bg-white border border-ekson-border p-7 flex items-start gap-4 hover:border-ekson-blue transition-colors"
              >
                <div className="w-9 h-9 shrink-0 bg-ekson-surface text-ekson-blue flex items-center justify-center">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{cap.title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{cap.desc}</p>
                </div>
              </HoverCard>
            ))}
          </div>

          <Reveal>
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-ekson-navy mb-10">
              From Concept to Live Deployment
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.workflow.map((w, i) => {
              const Icon = WORKFLOW_ICONS[i] || Rocket;
              return (
                <HoverCard
                  key={w.step}
                  delay={i * 0.08}
                  className="bg-white border border-ekson-border border-t-2 border-t-ekson-cyan p-6"
                >
                  <div className="w-10 h-10 bg-ekson-surface text-ekson-blue flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 stroke-[1.9]" />
                  </div>
                  <div className="text-xs font-bold tracking-[0.16em] text-ekson-blue mb-2">
                    {w.step}
                  </div>
                  <h3 className="text-base font-bold text-ekson-navy mb-2">{w.title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{w.desc}</p>
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      {service.slug === 'training-platform' && <PlatformPreview />}
      {service.slug === 'motion-simulators' && <SimulatorConfigurator />}

      {service.slug === 'custom-vr' && (
        <>
        <section className="ekson-brand-ribbon py-24 bg-ekson-navy text-white">
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <Reveal className="max-w-2xl mb-14">
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] mb-3">
                Built for the World&apos;s Most Dangerous Jobs
              </h2>
              <p className="text-sm md:text-base text-white/75 leading-relaxed">
                Prepare crews to execute split-second survival and maintenance protocols in lethal
                environments, with zero physical exposure.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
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
                      <div className="absolute top-4 left-4 w-10 h-10 bg-ekson-navy/90 text-ekson-cyan flex items-center justify-center border border-white/15">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{sc.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed flex-1 mb-4">
                      {sc.summary}
                    </p>
                    <Link
                      to={`/industries/${sc.industrySlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-cyan hover:text-white transition-colors"
                    >
                      View Use Cases <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <FirefightingSlider />
        </>
      )}

      {/* Confirmed Heavy Machinery Simulators (motion-simulators) OR Related Use Cases */}
      <section className="py-22 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          {service.slug === 'motion-simulators' ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div className="max-w-2xl">
                  <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-[-0.02em] mb-2">
                    Heavy Machinery Simulators
                  </h2>
                  <p className="text-sm md:text-base text-ekson-muted leading-relaxed">
                    Train operators on tower cranes and heavy trucks with realistic controls and
                    motion before they step into a live cab.
                  </p>
                </div>
                <Link
                  to="/contact?subject=Heavy%20Machinery%20Simulator%20Inquiry"
                  className="ekson-link-line text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
                >
                  Book a Demo &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Tower Crane Simulator',
                    desc: 'Practice load handling, swing control, wind response, and blind lifts using dual joysticks.',
                    image: './assets/ekson/industries/const-crane-sim.jpg',
                    alt: 'Tower-crane operator inside an industrial dual-joystick simulator cabin',
                    to: '/industries/construction'
                  },
                  {
                    title: 'Heavy Truck Simulator',
                    desc: 'Train defensive driving, braking, and load stability on oilfield and haul roads.',
                    image: './assets/ekson/industries/oilgas-fleet-sim.jpg',
                    alt: 'Operator driving inside a heavy truck motion simulator facing desert oilfield roads',
                    to: '/industries/oil-gas'
                  }
                ].map((machine, i) => (
                  <HoverCard key={machine.title} delay={i * 0.08}>
                    <Link to={machine.to} className="group flex flex-col">
                      <ImageReveal
                        src={machine.image}
                        alt={machine.alt}
                        className="aspect-[16/10] mb-4"
                        imgClassName="group-hover:scale-105"
                      />
                      <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{machine.title}</h3>
                      <p className="text-sm text-ekson-muted mb-3">{machine.desc}</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue">
                        View Use Cases <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  </HoverCard>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-[-0.02em]">
                  Where {service.shortTitle} {service.slug === 'custom-vr' ? 'Delivers' : 'Deliver'} Impact
                </h2>
                <Link
                  to="/industries"
                  className="ekson-link-line text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1"
                >
                  All Use Cases &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {related.map((ind, i) => {
                  const Icon = INDUSTRY_ICONS[ind.slug] || ShieldAlert;
                  return (
                    <HoverCard key={ind.slug} delay={i * 0.08}>
                      <Link to={`/industries/${ind.slug}`} className="group flex flex-col">
                        <ImageReveal
                          src={ind.heroImage}
                          alt={ind.title}
                          className="aspect-[16/10] mb-4"
                          imgClassName="group-hover:scale-105"
                        />
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <Icon className="w-4 h-4 text-ekson-blue shrink-0" />
                          <h3 className="text-lg font-bold text-ekson-navy">{ind.title}</h3>
                        </div>
                        <p className="text-sm text-ekson-muted mb-3">{ind.tagline}</p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue">
                          View Use Cases <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Link>
                    </HoverCard>
                  );
                })}
              </div>
            </>
          )}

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
    </PageTransition>
  );
}
