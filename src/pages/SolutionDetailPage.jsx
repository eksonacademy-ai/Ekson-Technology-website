import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Accessibility,
  Building2,
  BookOpenCheck,
  PanelsTopLeft,
  MessageSquare
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Reveal, ImageReveal } from '../components/MotionPrimitives';
import MagneticButton from '../components/MagneticButton';
import Newsletter from '../components/Newsletter';
import { SOLUTIONS } from '../data/eksonData';
import { setPageSeo } from '../utils/seo';

const SOLUTION_ICONS = {
  'ekson-hub': Briefcase,
  xabilitys: Accessibility,
  spaces: Building2,
  guidesift: BookOpenCheck,
  kubix: PanelsTopLeft
};

export default function SolutionDetailPage() {
  const { brand: slug } = useParams();
  const brand = SOLUTIONS.find((s) => s.slug === slug) || SOLUTIONS[0];
  const external = brand.websiteUrl.startsWith('http');
  const Icon = SOLUTION_ICONS[brand.slug] || PanelsTopLeft;

  useEffect(() => {
    setPageSeo({
      title: `${brand.name} | EKSON Technology`,
      description: `${brand.tagline} ${brand.shortParagraph}`
    });
  }, [brand.name, brand.tagline, brand.shortParagraph]);

  return (
    <PageTransition key={brand.slug}>
      <div>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/solutions" className="hover:text-ekson-blue transition-colors">
                Solutions
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">{brand.name}</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 mb-3"
            >
              <span className="w-12 h-12 shrink-0 bg-ekson-navy text-ekson-cyan flex items-center justify-center">
                <Icon className="w-6 h-6 stroke-[1.8]" />
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy">
                {brand.name}
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-ekson-muted max-w-xl"
            >
              {brand.tagline}
            </motion.p>
          </div>
        </section>

        <section className="py-22 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <Reveal direction="right" className="lg:col-span-6">
                <div className="mb-7 flex items-center gap-4">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="max-h-14 max-w-[240px] w-auto object-contain"
                  />
                  {brand.logoWordmark && (
                    <span className="text-3xl font-bold tracking-tight text-ekson-navy">
                      {brand.logoWordmark}
                    </span>
                  )}
                </div>
                <p className="text-base md:text-lg text-ekson-navy leading-relaxed mb-7">
                  {brand.shortParagraph}
                </p>

                <ul className="space-y-3 mb-9">
                  {brand.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-ekson-muted">
                      <CheckCircle2 className="w-4 h-4 text-ekson-blue shrink-0 mt-0.5 stroke-[2]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <MagneticButton>
                    {external ? (
                      <a
                        href={brand.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                      >
                        {brand.websiteLabel}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link
                        to={brand.websiteUrl}
                        className="inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                      >
                        {brand.websiteLabel}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </MagneticButton>

                  <Link
                    to={`/contact?subject=${encodeURIComponent(brand.name + ' Inquiry')}`}
                    className="inline-flex items-center gap-2 border border-ekson-border text-ekson-navy px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:border-ekson-navy transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Talk to EKSON Team
                  </Link>
                </div>
              </Reveal>

              <div className="lg:col-span-6">
                <ImageReveal
                  src={brand.image}
                  alt={`${brand.name} showcase`}
                  className="aspect-[16/10] bg-ekson-surface"
                  loading="eager"
                />
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-ekson-border flex flex-wrap gap-x-8 gap-y-3" aria-label="Switch solution">
              {SOLUTIONS.map((s) => {
                const NavIcon = SOLUTION_ICONS[s.slug] || PanelsTopLeft;
                return (
                  <Link
                    key={s.slug}
                    to={`/solutions/${s.slug}`}
                    className={`inline-flex items-center gap-2 text-sm font-bold pb-1.5 border-b-2 transition-colors ${
                      s.slug === brand.slug
                        ? 'border-ekson-blue text-ekson-navy'
                        : 'border-transparent text-ekson-muted hover:text-ekson-navy'
                    }`}
                  >
                    <NavIcon className="w-3.5 h-3.5" />
                    {s.name}
                  </Link>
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
