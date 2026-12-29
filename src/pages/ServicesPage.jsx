import { Link } from 'react-router-dom';
import { ArrowRight, Gauge, RectangleGoggles, LayoutDashboard } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PlatformPreview from '../components/PlatformPreview';
import SimulatorConfigurator from '../components/SimulatorConfigurator';
import FaqSection from '../components/FaqSection';
import Newsletter from '../components/Newsletter';
import { HoverCard, ImageReveal, Reveal } from '../components/MotionPrimitives';
import { SERVICES } from '../data/eksonData';

const SERVICE_ICONS = {
  'custom-vr': RectangleGoggles,
  'motion-simulators': Gauge,
  'training-platform': LayoutDashboard
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
            <Link to="/" className="hover:text-ekson-blue transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-ekson-navy">Services</span>
          </div>
          <Reveal>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Digital Learning Platforms, Custom XR &amp; VR &amp; Motion Simulators
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              From browser-based learning hubs and AI workflows to high-risk VR simulations and
              electric motion simulators, built in-house by one team.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white border-b border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICES.map((svc, i) => {
              const Icon = SERVICE_ICONS[svc.slug] || RectangleGoggles;
              return (
                <HoverCard key={svc.slug} delay={i * 0.08} className="group flex flex-col">
                  <div className="relative mb-6">
                    <ImageReveal
                      src={svc.image}
                      alt={svc.title}
                      className="aspect-[16/10]"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="absolute bottom-3 left-3 w-10 h-10 bg-white text-ekson-blue shadow-sm flex items-center justify-center">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>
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
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      <PlatformPreview />
      <SimulatorConfigurator />
      <FaqSection compact id="services-faq" />
      <Newsletter />
    </PageTransition>
  );
}
