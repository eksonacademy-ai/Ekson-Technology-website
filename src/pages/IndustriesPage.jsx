import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, GraduationCap, HardHat, HeartPulse } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { HoverCard, ImageReveal, Reveal } from '../components/MotionPrimitives';
import { INDUSTRIES } from '../data/eksonData';

const INDUSTRY_ICONS = {
  'oil-gas': Droplets,
  healthcare: HeartPulse,
  construction: HardHat,
  education: GraduationCap
};

export default function IndustriesPage() {
  return (
    <PageTransition>
      <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
            <Link to="/" className="hover:text-ekson-blue transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-ekson-navy">Industries</span>
          </div>
          <Reveal>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Industries &amp; Applied Case Studies
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              Structured Problem, Challenge, and Solution case studies across oil &amp; gas,
              healthcare, construction, and technical education, backed by dedicated simulation labs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {INDUSTRIES.map((ind, i) => {
              const Icon = INDUSTRY_ICONS[ind.slug] || HardHat;
              return (
                <HoverCard key={ind.slug} delay={i * 0.08}>
                  <Link to={`/industries/${ind.slug}`} className="group flex flex-col">
                    <ImageReveal
                      src={ind.heroImage}
                      alt={ind.title}
                      className="aspect-[16/10] mb-6"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-ekson-border group-hover:border-ekson-blue transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-ekson-surface text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4 stroke-[1.9]" />
                        </div>
                        <h2 className="text-2xl font-bold text-ekson-navy tracking-[-0.02em]">
                          {ind.title}
                        </h2>
                      </div>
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
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
