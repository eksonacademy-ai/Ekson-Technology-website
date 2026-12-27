import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { INDUSTRIES } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function IndustriesPage() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">Industries</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-ekson-navy mb-4">
              Industries &amp; Real-World Use Cases
            </h1>
            <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
              Immersive VR simulations, motion platforms, and unified analytics tailored for
              safety-critical, academic, real estate, and inclusive public sectors.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {INDUSTRIES.map((ind) => (
                <article
                  key={ind.slug}
                  data-gsap="stagger-item"
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-blue transition-colors"
                >
                  <div className="relative aspect-[16/10] bg-ekson-navy overflow-hidden">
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
                  <div className="p-7 flex flex-col flex-1">
                    <h2 className="text-xl font-bold text-ekson-navy mb-2 tracking-tight">
                      {ind.title}
                    </h2>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-6">
                      {ind.tagline}
                    </p>
                    <Link
                      to={`/industries/${ind.slug}`}
                      className="inline-flex items-center justify-between pt-4 border-t border-ekson-border text-xs font-bold uppercase tracking-wider text-ekson-blue group-hover:text-ekson-navy transition-colors"
                    >
                      <span>View Industry &amp; Use Cases</span>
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
