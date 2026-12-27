import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { SOLUTIONS } from '../data/eksonData';

export default function SolutionDetailPage() {
  const { brand: slug } = useParams();
  const brand = SOLUTIONS.find((s) => s.slug === slug);
  const external = brand?.websiteUrl.startsWith('http');

  useEffect(() => {
    if (brand) document.title = `${brand.name} — Customized Solutions | EKSON Technology`;
  }, [brand]);

  if (!brand) return <Navigate to="/solutions" replace />;

  return (
    <PageTransition key={brand.slug}>
      <section className="bg-ekson-surface border-b border-ekson-border py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
            <Link to="/" className="hover:text-ekson-blue">
              Home
            </Link>
            <span>/</span>
            <Link to="/solutions" className="hover:text-ekson-blue">
              Customized Solutions
            </Link>
            <span>/</span>
            <span className="text-ekson-ink">{brand.name}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-3">
            {brand.name}
          </h1>
          <p className="text-base text-ekson-muted max-w-xl">{brand.tagline}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border border-ekson-border p-8 md:p-12 items-center">
            <div className="lg:col-span-6">
              <div className="mb-7 flex items-center gap-4">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-h-16 max-w-[260px] w-auto object-contain"
                />
                {brand.logoWordmark && (
                  <span className="text-3xl font-extrabold tracking-tight text-ekson-ink">
                    {brand.logoWordmark}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-3">
                {brand.category}
              </span>
              <p className="text-base md:text-lg text-ekson-ink leading-relaxed mb-7">
                {brand.shortParagraph}
              </p>

              <ul className="space-y-3 mb-9">
                {brand.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-ekson-muted font-medium">
                    <Check className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {external ? (
                  <a
                    href={brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-ekson-ink text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                  >
                    {brand.websiteLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={brand.websiteUrl}
                    className="inline-flex items-center gap-2 bg-ekson-ink text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                  >
                    {brand.websiteLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                <Link
                  to={`/contact?subject=${encodeURIComponent(brand.name + ' Inquiry')}`}
                  className="inline-flex items-center gap-2 border border-ekson-border text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:border-ekson-ink transition-colors"
                >
                  Talk to EKSON Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-ekson-border aspect-[16/10] overflow-hidden bg-ekson-surface">
                <img
                  src={brand.image}
                  alt={`${brand.name} showcase`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Switcher */}
          <div className="mt-10 flex flex-wrap gap-2" aria-label="Switch customized solution">
            {SOLUTIONS.map((s) => (
              <Link
                key={s.slug}
                to={`/solutions/${s.slug}`}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                  s.slug === brand.slug
                    ? 'bg-ekson-ink border-ekson-ink text-white'
                    : 'bg-white border-ekson-border text-ekson-ink hover:border-ekson-ink'
                }`}
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
