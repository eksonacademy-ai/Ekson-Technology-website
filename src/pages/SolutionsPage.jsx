import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { SOLUTIONS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function SolutionsPage() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <section className="bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-ink">Customized Solutions</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-4">
              Customized Solutions &amp; Specialized Brands
            </h1>
            <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
              Vertical platforms built and powered by EKSON Technology. Open any brand’s one-page
              definition or visit its dedicated website directly.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ekson-border"
            >
              {SOLUTIONS.map((sol) => {
                const external = sol.websiteUrl.startsWith('http');
                return (
                  <article
                    key={sol.slug}
                    data-gsap="stagger-item"
                    className="group p-8 border-r border-b border-ekson-border flex flex-col justify-between hover:bg-ekson-surface/60 transition-colors"
                  >
                    <div>
                      <div className="h-12 flex items-center gap-3 mb-6">
                        <img
                          src={sol.logo}
                          alt={`${sol.name} logo`}
                          className="max-h-11 max-w-[180px] w-auto object-contain"
                        />
                        {sol.logoWordmark && (
                          <span className="text-2xl font-extrabold tracking-tight text-ekson-ink">
                            {sol.logoWordmark}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ekson-blue block mb-2">
                        {sol.category}
                      </span>
                      <h2 className="text-xl font-extrabold text-ekson-ink tracking-tight mb-3">
                        {sol.name}
                      </h2>
                      <p className="text-sm text-ekson-muted leading-relaxed mb-8">
                        {sol.shortParagraph}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-ekson-border">
                      <Link
                        to={`/solutions/${sol.slug}`}
                        className="inline-flex items-center gap-1.5 bg-ekson-ink text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                      >
                        Brand Page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {external ? (
                        <a
                          href={sol.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ekson-blue hover:text-ekson-ink transition-colors"
                        >
                          Website
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          to={sol.websiteUrl}
                          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ekson-blue hover:text-ekson-ink transition-colors"
                        >
                          Inquire
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
