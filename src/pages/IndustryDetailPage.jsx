import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  GraduationCap,
  HardHat,
  HeartPulse
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import Newsletter from '../components/Newsletter';
import { ImageReveal, Reveal } from '../components/MotionPrimitives';
import { INDUSTRIES } from '../data/eksonData';
import { setPageSeo } from '../utils/seo';

const INDUSTRY_ICONS = {
  'oil-gas': Droplets,
  healthcare: HeartPulse,
  construction: HardHat,
  education: GraduationCap
};

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = INDUSTRIES.find((i) => i.slug === slug) || INDUSTRIES[0];
  const HeroIcon = INDUSTRY_ICONS[industry.slug] || HardHat;

  useEffect(() => {
    setPageSeo({
      title: `${industry.title} Use Cases | EKSON Technology`,
      description: `${industry.tagline} Structured Problem, Challenge, and Solution use cases from EKSON Technology.`
    });
  }, [industry.title, industry.tagline]);

  return (
    <PageTransition key={industry.slug}>
      <section className="ekson-brand-ribbon bg-ekson-navy text-white py-16 md:py-22">
        <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-white/60 mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/industries" className="hover:text-white transition-colors">
                Use Cases
              </Link>
              <span>/</span>
              <span className="text-white">{industry.shortTitle}</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5 mb-5"
            >
              <div className="w-11 h-11 bg-white/10 text-ekson-cyan flex items-center justify-center shrink-0">
                <HeroIcon className="w-5 h-5" />
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] leading-[1.08]">
                {industry.title}
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-base md:text-lg text-white/78 leading-relaxed mb-10 max-w-xl"
            >
              {industry.tagline}
            </motion.p>

            <div className="grid grid-cols-3 gap-6 pt-7 border-t border-white/15">
              {industry.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-2xl font-bold text-white tracking-tight">{m.value}</div>
                  <div className="text-[11px] font-medium text-ekson-cyan/90 mt-1 leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal
              src={industry.heroImage}
              alt={industry.title}
              loading="eager"
              className="aspect-[16/10] border border-white/15"
            />
          </div>
        </div>
      </section>

      {/* Structured Case Studies: Problem -> Challenge -> Solution */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight mb-16">
              Problem, Challenge &amp; Solution
            </h2>
          </Reveal>

          <div className="space-y-24">
            {industry.useCases.map((uc, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={uc.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-ekson-border last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ImageReveal
                      src={uc.image}
                      alt={uc.alt || uc.title}
                      className="aspect-[16/10] bg-ekson-surface"
                      imgClassName="hover:scale-105"
                    />
                  </div>

                  <Reveal
                    direction={reverse ? 'right' : 'left'}
                    className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <h3 className="text-2xl md:text-[1.75rem] font-bold text-ekson-navy tracking-[-0.02em] leading-snug mb-7">
                      {uc.title}
                    </h3>

                    <dl className="divide-y divide-ekson-border border-y border-ekson-border mb-6">
                      <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                        <dt className="sm:col-span-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-rose-700 self-start">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> Problem
                        </dt>
                        <dd className="sm:col-span-9 text-sm text-ekson-navy/90 leading-relaxed">
                          {uc.problem}
                        </dd>
                      </div>
                      <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                        <dt className="sm:col-span-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-700 self-start">
                          <Clock className="w-3.5 h-3.5 shrink-0" /> Challenge
                        </dt>
                        <dd className="sm:col-span-9 text-sm text-ekson-muted leading-relaxed">
                          {uc.challenge}
                        </dd>
                      </div>
                      <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                        <dt className="sm:col-span-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ekson-blue self-start">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Solution
                        </dt>
                        <dd className="sm:col-span-9 text-sm text-ekson-navy leading-relaxed font-medium">
                          {uc.solution}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex items-start gap-2.5 text-sm font-semibold text-ekson-navy">
                      <CheckCircle2 className="w-4 h-4 text-ekson-cyan shrink-0 mt-1" />
                      <span>{uc.outcome}</span>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-ekson-surface border-t border-ekson-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-ekson-border">
            <div>
              <h2 className="text-2xl font-bold text-ekson-navy tracking-tight mb-1.5">
                Planning a {industry.shortTitle} simulation program?
              </h2>
              <p className="text-sm text-ekson-muted">
                Share your safety objectives and we will prepare a tailored pilot scope.
              </p>
            </div>
            <MagneticButton>
              <Link
                to={`/contact?subject=${encodeURIComponent(industry.title + ' Use Case Demo')}`}
                className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors shrink-0"
              >
                Book a Demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            {INDUSTRIES.map((i) => (
              <Link
                key={i.slug}
                to={`/industries/${i.slug}`}
                className={`text-sm font-bold transition-colors pb-1 border-b-2 ${
                  i.slug === industry.slug
                    ? 'border-ekson-blue text-ekson-navy'
                    : 'border-transparent text-ekson-muted hover:text-ekson-navy'
                }`}
              >
                {i.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
