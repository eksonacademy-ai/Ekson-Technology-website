import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SimulatorConfigurator from '../components/SimulatorConfigurator';
import Newsletter from '../components/Newsletter';
import { SERVICES, INDUSTRIES, EXTREME_RISK_SCENARIOS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];

  useGsapScroll(pageRef, [service.slug]);

  useEffect(() => {
    document.title = `${service.title} | EKSON Technology`;
  }, [service.title]);

  const related = INDUSTRIES.filter((i) => service.relatedIndustries.includes(i.slug));

  return (
    <PageTransition key={service.slug}>
      <div ref={pageRef}>
        {/* Brand-Aligned Header */}
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-ekson-blue">
                Services
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">{service.shortTitle}</span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-ekson-navy text-ekson-cyan text-[11px] font-bold tracking-widest px-2.5 py-1">
                {service.idx}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue">
                Core Service
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-ekson-navy mb-4">
              {service.title}
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              {service.tagline}
            </p>
          </div>
        </section>

        {/* Overview Split */}
        <section className="py-20 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div data-gsap="fade-up" className="lg:col-span-6">
              <div className="w-10 h-[2px] bg-ekson-cyan mb-5" />
              <p className="text-base md:text-lg text-ekson-navy leading-relaxed mb-6">
                {service.overview}
              </p>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-ekson-blue mb-8">
                {service.tags}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/contact?subject=${encodeURIComponent(service.title + ' Inquiry')}`}
                  className="group inline-flex items-center gap-2 bg-ekson-blue text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-navy transition-colors"
                >
                  Request a Proposal
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-ekson-border text-ekson-navy px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:border-ekson-navy transition-colors"
                >
                  All Services
                </Link>
              </div>
            </div>
            <div data-gsap="fade-up" className="lg:col-span-6">
              <div className="border border-ekson-border aspect-[16/10] overflow-hidden bg-ekson-navy">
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
        <section className="py-20 bg-ekson-surface border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="max-w-xl mb-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                What You Get
              </span>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-ekson-navy">
                Key Capabilities
              </h2>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-ekson-border bg-white mb-16"
            >
              {service.capabilities.map((cap) => (
                <div
                  key={cap.title}
                  data-gsap="stagger-item"
                  className="p-8 border-r border-b border-ekson-border flex items-start gap-4"
                >
                  <Check className="w-5 h-5 text-ekson-cyan shrink-0 mt-0.5 stroke-[2.5]" />
                  <div>
                    <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{cap.title}</h3>
                    <p className="text-sm text-ekson-muted leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div data-gsap="fade-up" className="max-w-xl mb-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                Delivery Process
              </span>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-ekson-navy">
                From Concept to Live Deployment
              </h2>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {service.workflow.map((w) => (
                <div
                  key={w.step}
                  data-gsap="stagger-item"
                  className="bg-white border border-ekson-border border-t-[3px] border-t-ekson-cyan p-6"
                >
                  <div className="text-xs font-bold tracking-widest text-ekson-blue mb-3">
                    STEP {w.step}
                  </div>
                  <h3 className="text-base font-bold text-ekson-navy mb-2">{w.title}</h3>
                  <p className="text-sm text-ekson-muted leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Include Full Interactive Motion Simulator Configurator on Motion Simulators page */}
        {service.slug === 'motion-simulators' && <SimulatorConfigurator />}

        {/* Include Extreme-Risk Training Scenarios showcase on Custom XR & VR page */}
        {service.slug === 'custom-vr' && (
          <section className="ekson-brand-ribbon py-20 bg-ekson-navy text-white">
            <div className="relative z-10 mx-auto max-w-7xl px-6">
              <div data-gsap="fade-up" className="max-w-2xl mb-12">
                <div className="w-10 h-[2px] bg-ekson-cyan mb-4" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan block mb-2.5">
                  Extreme-Risk Simulation Library
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] mb-3">
                  Built for the World&apos;s Most Dangerous Jobs
                </h2>
                <p className="text-sm md:text-base text-white/75 leading-relaxed">
                  Prepare crews to execute split-second survival and maintenance protocols in lethal
                  environments—with zero physical exposure.
                </p>
              </div>

              <div
                data-gsap="stagger-group"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {EXTREME_RISK_SCENARIOS.map((sc) => (
                  <article
                    key={sc.id}
                    data-gsap="stagger-item"
                    className="group border border-white/15 bg-ekson-ink/65 flex flex-col overflow-hidden hover:border-ekson-cyan transition-colors"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-black">
                      <img
                        src={sc.image}
                        alt={sc.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#0e242e]/90 border border-white/20 text-ekson-cyan text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                        {sc.idx} &middot; {sc.riskLevel}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                        {sc.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed flex-1 mb-5">
                        {sc.summary}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {sc.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-semibold border border-white/15 bg-white/[0.05] text-white/85 px-2.5 py-1"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/industries/${sc.industrySlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-cyan hover:text-white transition-colors"
                      >
                        See Industry Use Cases <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Industries */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2">
                  Industries Served
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy">
                  Where {service.shortTitle} Delivers Impact
                </h2>
              </div>
              <Link
                to="/industries"
                className="text-xs font-bold uppercase tracking-widest text-ekson-blue hover:text-ekson-navy"
              >
                All Industries &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-blue transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-ekson-navy">
                    <img
                      src={ind.heroImage}
                      alt={ind.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-ekson-navy mb-1.5">{ind.title}</h3>
                    <p className="text-sm text-ekson-muted mb-4">{ind.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue">
                      Explore Use Cases <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Service Switcher */}
            <div className="mt-12 pt-8 border-t border-ekson-border flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                    s.slug === service.slug
                      ? 'bg-ekson-navy border-ekson-navy text-white'
                      : 'bg-white border-ekson-border text-ekson-navy hover:border-ekson-navy'
                  }`}
                >
                  {s.idx} &middot; {s.shortTitle}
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
