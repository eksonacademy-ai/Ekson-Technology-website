import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import Newsletter from '../components/Newsletter';
import { INDUSTRIES } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function IndustriesPage() {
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
              <span className="text-ekson-navy">Industries</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Industries &amp; Applied Case Studies
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              Structured Problem, Challenge, and Solution case studies across oil &amp; gas,
              healthcare, construction, and technical education—backed by dedicated simulation labs.
            </p>
          </div>
        </section>

        <StoryArc
          challenge="In safety-critical and technical sectors, novice errors carry human, clinical, and financial consequences—while physical training assets remain expensive, scarce, or unsafe to pull offline."
          solution="EKSON builds domain-exact simulations tailored to each sector's real hazards, giving energy crews, clinicians, site engineers, and students unlimited repeatable practice."
          metric="16"
          metricLabel="documented Problem / Challenge / Solution case studies"
        />

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="group flex flex-col"
                >
                  <div
                    data-gsap="curtain"
                    className="aspect-[16/10] bg-ekson-navy overflow-hidden mb-6"
                  >
                    <img
                      src={ind.heroImage}
                      alt={ind.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-ekson-border group-hover:border-ekson-blue transition-colors">
                    <h2 className="text-2xl font-bold text-ekson-navy tracking-[-0.02em]">
                      {ind.title}
                    </h2>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ekson-blue shrink-0">
                      {ind.useCases.length} Case Studies
                    </span>
                  </div>
                  <p className="text-sm text-ekson-muted leading-relaxed mt-3 mb-4 flex-1">
                    {ind.tagline}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy group-hover:text-ekson-blue transition-colors">
                    <span>Read Problem / Challenge / Solution</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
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
