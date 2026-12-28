import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Accessibility,
  Building2,
  BookOpenCheck,
  PanelsTopLeft,
  Layers
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Reveal, HoverCard } from '../components/MotionPrimitives';
import Newsletter from '../components/Newsletter';
import { SOLUTIONS } from '../data/eksonData';

const SOLUTION_ICONS = {
  careerx: Briefcase,
  xabilitys: Accessibility,
  spaces: Building2,
  guidesift: BookOpenCheck,
  kubix: PanelsTopLeft
};

export default function SolutionsPage() {
  return (
    <PageTransition>
      <div>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">Customized Solutions</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 mb-4"
            >
              <span className="hidden sm:inline-flex w-12 h-12 shrink-0 bg-ekson-navy text-ekson-cyan items-center justify-center mt-1">
                <Layers className="w-6 h-6 stroke-[1.8]" />
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy">
                Customized Solutions &amp; Specialized Brands
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed"
            >
              Vertical platforms built and powered by EKSON Technology, ready to launch under your
              goals or explore on their dedicated websites.
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {SOLUTIONS.map((sol, idx) => {
                const external = sol.websiteUrl.startsWith('http');
                const Icon = SOLUTION_ICONS[sol.slug] || PanelsTopLeft;
                return (
                  <HoverCard
                    key={sol.slug}
                    delay={idx * 0.08}
                    className="group flex flex-col justify-between pb-8 border-b border-ekson-border hover:border-ekson-blue transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="h-12 flex items-center gap-3">
                          <img
                            src={sol.logo}
                            alt={`${sol.name} logo`}
                            className="max-h-11 max-w-[175px] w-auto object-contain"
                          />
                          {sol.logoWordmark && (
                            <span className="text-2xl font-bold tracking-tight text-ekson-navy">
                              {sol.logoWordmark}
                            </span>
                          )}
                        </div>
                        <span className="w-10 h-10 shrink-0 bg-ekson-surface border border-ekson-border text-ekson-blue flex items-center justify-center group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy transition-colors">
                          <Icon className="w-4 h-4 stroke-[1.9]" />
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-ekson-navy tracking-tight mb-3 group-hover:text-ekson-blue transition-colors">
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
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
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
                  </HoverCard>
                );
              })}
            </div>

            <Reveal className="mt-16 pt-10 border-t border-ekson-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-ekson-muted max-w-xl">
                Need one of these platforms customized with your branding, curriculum, or workflows?
              </p>
              <Link
                to="/contact?subject=Customized%20Solution%20Deployment"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ekson-navy hover:text-ekson-blue transition-colors"
              >
                Discuss a Deployment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </section>

        <Newsletter />
      </div>
    </PageTransition>
  );
}
