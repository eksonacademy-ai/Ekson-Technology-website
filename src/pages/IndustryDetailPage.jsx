import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { INDUSTRIES, SERVICES } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const industry = INDUSTRIES.find((i) => i.slug === slug) || INDUSTRIES[0];
  const recommended =
    SERVICES.find((s) => s.slug === industry.recommendedService) || SERVICES[0];

  useGsapScroll(pageRef, [industry.slug]);

  useEffect(() => {
    document.title = `${industry.title} — Industries | EKSON Technology`;
  }, [industry.title]);

  return (
    <PageTransition key={industry.slug}>
      <div ref={pageRef}>
        {/* Brand-Aligned Header */}
        <section className="ekson-brand-ribbon bg-ekson-navy text-white py-16 md:py-20">
          <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/65 mb-4">
                <Link to="/" className="hover:text-ekson-cyan">
                  Home
                </Link>
                <span>/</span>
                <Link to="/industries" className="hover:text-ekson-cyan">
                  Industries
                </Link>
                <span>/</span>
                <span className="text-white">{industry.shortTitle}</span>
              </div>
              <div className="w-10 h-[2px] bg-ekson-cyan mb-4" />
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-tight mb-4">
                {industry.title}
              </h1>
              <p className="text-base text-white/80 leading-relaxed mb-8 max-w-xl">
                {industry.tagline}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
                {industry.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-bold text-ekson-cyan">{m.value}</div>
                    <div className="text-[11px] font-medium text-white/70 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-white/20 aspect-[16/10] overflow-hidden bg-ekson-ink">
                <img
                  src={industry.heroImage}
                  alt={industry.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Challenge & Recommended Service */}
        <section className="py-16 bg-ekson-surface border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                Industry Challenge
              </span>
              <p className="text-base md:text-lg text-ekson-navy leading-relaxed font-medium">
                {industry.challenge}
              </p>
            </div>
            <div className="lg:col-span-4 bg-white border border-ekson-border p-6">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-ekson-muted mb-1.5">
                Recommended Service
              </div>
              <div className="text-lg font-bold text-ekson-navy mb-3">{recommended.title}</div>
              <Link
                to={`/services/${recommended.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-blue hover:text-ekson-navy"
              >
                Explore Service <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Concrete Use Cases */}
        <section className="py-20 bg-white border-b border-ekson-border">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="fade-up" className="max-w-2xl mb-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2.5">
                Practical Use Cases
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-ekson-navy">
                How EKSON Powers {industry.shortTitle}
              </h2>
            </div>

            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-ekson-border"
            >
              {industry.useCases.map((uc, idx) => (
                <article
                  key={uc.title}
                  data-gsap="stagger-item"
                  className="p-8 border-r border-b border-ekson-border hover:bg-ekson-surface/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold tracking-widest text-ekson-blue">
                        USE CASE 0{idx + 1}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-ekson-surface border border-ekson-border text-ekson-navy px-2.5 py-1">
                        {uc.solution}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-ekson-navy mb-3 tracking-tight">
                      {uc.title}
                    </h3>
                    <p className="text-sm text-ekson-muted leading-relaxed mb-5">{uc.scenario}</p>
                  </div>
                  <div className="pt-4 border-t border-ekson-border flex items-start gap-2.5 text-xs font-bold text-ekson-blue">
                    <CheckCircle2 className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                    <span>{uc.outcome}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Showcase Gallery */}
        <section className="py-20 bg-ekson-surface">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-2">
                  Visual Showcase
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy">
                  In Action: {industry.shortTitle}
                </h2>
              </div>
              <Link
                to={`/contact?subject=${encodeURIComponent(industry.title + ' Use Case Demo')}`}
                className="inline-flex items-center gap-2 bg-ekson-blue text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-ekson-navy transition-colors"
              >
                Request Industry Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {industry.gallery.map((item) => (
                <figure key={item.src + item.caption} className="border border-ekson-border bg-white">
                  <div className="aspect-[16/10] overflow-hidden bg-ekson-navy">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-4 text-xs font-semibold text-ekson-navy">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Industry Switcher */}
            <div className="mt-12 pt-8 border-t border-ekson-border flex flex-wrap gap-2">
              {INDUSTRIES.map((i) => (
                <Link
                  key={i.slug}
                  to={`/industries/${i.slug}`}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                    i.slug === industry.slug
                      ? 'bg-ekson-navy border-ekson-navy text-white'
                      : 'bg-white border-ekson-border text-ekson-navy hover:border-ekson-navy'
                  }`}
                >
                  {i.shortTitle}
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
