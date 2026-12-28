import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import MagneticButton from '../components/MagneticButton';
import Newsletter from '../components/Newsletter';
import { SOLUTIONS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const BRAND_STORIES = {
  careerx: {
    challenge:
      'Students often choose academic tracks and careers from brochures alone, without ever experiencing what real engineering, medical, or skilled-trade workflows demand.',
    solution:
      'CareerX combines 50+ interactive VR/WebXR career modules across 17 clusters with 24/7 AI career coaching—so schools guide learners with hands-on clarity.'
  },
  xabilitys: {
    challenge:
      'People of Determination routinely face physical and communication barriers across public services, recreation, and hands-on technical training.',
    solution:
      'Xabilitys delivers roll-on wheelchair-accessible 2DOF/3DOF motion platforms and real-time two-way AI Sign Language Avatars built for dignified, barrier-free access.'
  },
  spaces: {
    challenge:
      'Floor plans and static 3D renders leave off-plan and overseas buyers guessing about daylight, ceiling height, and true spatial flow before committing.',
    solution:
      'EKSON Spaces recreates villas, apartments, and commercial developments at 1:1 scale for Meta Quest walkthroughs and zero-install WebXR browser links.'
  },
  guidesift: {
    challenge:
      'Long policy handbooks, multi-step technical guides, and dense research documents slow onboarding and hide critical answers when teams need them most.',
    solution:
      'GuideSift transforms unstructured knowledge into structured, searchable guidance—accelerating decision speed and keeping every team aligned.'
  },
  kubix: {
    challenge:
      'Exhibition booths and public venues struggle to stand out past passive banners and turn passing foot traffic into memorable engagement.',
    solution:
      'Kubix turns venues into interactive experiences using ActiveFloor projection, multi-user VR arenas, AI voice kiosks, and indoor AR wayfinding.'
  }
};

export default function SolutionDetailPage() {
  const { brand: slug } = useParams();
  const pageRef = useRef(null);
  const brand = SOLUTIONS.find((s) => s.slug === slug) || SOLUTIONS[0];
  const story = BRAND_STORIES[brand.slug] || BRAND_STORIES.careerx;
  const external = brand.websiteUrl.startsWith('http');

  useGsapScroll(pageRef, [brand.slug]);

  useEffect(() => {
    document.title = `${brand.name} — Customized Solutions | EKSON Technology`;
  }, [brand.name]);

  return (
    <PageTransition key={brand.slug}>
      <div ref={pageRef}>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/solutions" className="hover:text-ekson-blue transition-colors">
                Customized Solutions
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">{brand.name}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-3"
            >
              {brand.name}
            </motion.h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-xl">{brand.tagline}</p>
          </div>
        </section>

        <StoryArc challenge={story.challenge} solution={story.solution} />

        <section className="py-22 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div data-gsap="fade-up" className="lg:col-span-6">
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
                      <Check className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5 stroke-[2.5]" />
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
                    Talk to EKSON Team
                  </Link>
                </div>
              </div>

              <div data-gsap="curtain" className="lg:col-span-6">
                <div className="aspect-[16/10] overflow-hidden bg-ekson-surface">
                  <img
                    src={brand.image}
                    alt={`${brand.name} showcase`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-ekson-border flex flex-wrap gap-x-8 gap-y-3" aria-label="Switch customized solution">
              {SOLUTIONS.map((s) => (
                <Link
                  key={s.slug}
                  to={`/solutions/${s.slug}`}
                  className={`text-sm font-bold pb-1 border-b-2 transition-colors ${
                    s.slug === brand.slug
                      ? 'border-ekson-blue text-ekson-navy'
                      : 'border-transparent text-ekson-muted hover:text-ekson-navy'
                  }`}
                >
                  {s.name}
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
