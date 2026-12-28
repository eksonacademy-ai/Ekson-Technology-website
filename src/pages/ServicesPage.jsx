import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import SimulatorConfigurator from '../components/SimulatorConfigurator';
import Newsletter from '../components/Newsletter';
import { SERVICES } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function ServicesPage() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">Services</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Core Services &amp; Electric Motion Platforms
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              Three integrated capabilities built to prepare teams for demanding real-world
              operations—from custom XR modules to physical motion rigs and cohort analytics.
            </p>
          </div>
        </section>

        <StoryArc
          challenge="Most organizations stitch together separate 3D agencies, imported hardware vendors, and disconnected spreadsheets—creating long delays, incompatible formats, and no single owner when systems need updates."
          solution="EKSON owns every layer in-house: bespoke XR software, all-electric motion simulators, and the unified Training Management Platform that tracks readiness across every cohort and branch."
          metric="3-in-1"
          metricLabel="integrated content, hardware & analytics stack"
        />

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {SERVICES.map((svc) => (
                <article
                  key={svc.slug}
                  data-gsap="stagger-item"
                  className="group flex flex-col"
                >
                  <div
                    data-gsap="curtain"
                    className="aspect-[16/10] bg-ekson-surface overflow-hidden mb-6"
                  >
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-ekson-navy tracking-[-0.02em] mb-3">
                    {svc.title}
                  </h2>
                  <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                    {svc.tagline}
                  </p>
                  <div className="text-xs font-semibold text-ekson-navy/70 pb-4 mb-4 border-b border-ekson-border">
                    {svc.tags}
                  </div>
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

        <SimulatorConfigurator />
        <Newsletter />
      </div>
    </PageTransition>
  );
}
