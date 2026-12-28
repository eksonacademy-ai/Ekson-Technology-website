import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import Newsletter from '../components/Newsletter';
import { SOLUTIONS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function SolutionsPage() {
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
              <span className="text-ekson-navy">Customized Solutions</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Customized Solutions &amp; Specialized Brands
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              Vertical platforms built and powered by EKSON Technology—ready to launch under your
              goals or explore on their dedicated websites.
            </p>
          </div>
        </section>

        <StoryArc
          challenge="Building a vertical XR or AI product from scratch takes years of R&D, specialized 3D teams, and repeated field testing before a single learner can use it."
          solution="EKSON packages proven, field-tested products—CareerX, Xabilitys, EKSON Spaces, GuideSift, and Kubix—that deploy rapidly and adapt directly to your audience and brand."
          metric="5"
          metricLabel="purpose-built platforms ready to customize"
        />

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {SOLUTIONS.map((sol) => {
                const external = sol.websiteUrl.startsWith('http');
                return (
                  <article
                    key={sol.slug}
                    data-gsap="stagger-item"
                    className="group flex flex-col justify-between pb-8 border-b border-ekson-border hover:border-ekson-blue transition-colors"
                  >
                    <div>
                      <div className="h-12 flex items-center gap-3 mb-6">
                        <img
                          src={sol.logo}
                          alt={`${sol.name} logo`}
                          className="max-h-11 max-w-[180px] w-auto object-contain"
                        />
                        {sol.logoWordmark && (
                          <span className="text-2xl font-bold tracking-tight text-ekson-navy">
                            {sol.logoWordmark}
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-bold text-ekson-navy tracking-tight mb-3">
                        {sol.name}
                      </h2>
                      <p className="text-sm text-ekson-muted leading-relaxed mb-7">
                        {sol.shortParagraph}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        to={`/solutions/${sol.slug}`}
                        className="inline-flex items-center gap-1.5 bg-ekson-navy text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                      >
                        Brand Page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {external ? (
                        <a
                          href={sol.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ekson-link-line inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ekson-blue pb-0.5"
                        >
                          Website
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          to={sol.websiteUrl}
                          className="ekson-link-line inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ekson-blue pb-0.5"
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

        <Newsletter />
      </div>
    </PageTransition>
  );
}
