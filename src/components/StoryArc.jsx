import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Editorial two-act story band: The Challenge -> With EKSON (The Solution)
 * Designed with hairline rules and generous breathing room — zero boxy clutter.
 */
export default function StoryArc({
  challengeTitle = 'The Challenge',
  challenge,
  solutionTitle = 'With EKSON',
  solution,
  metric,
  metricLabel,
  dark = false,
  className = ''
}) {
  return (
    <section
      className={cn(
        'border-b',
        dark
          ? 'bg-ekson-navy text-white border-white/12 ekson-brand-ribbon'
          : 'bg-white text-ekson-navy border-ekson-border',
        className
      )}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-22">
        <div
          data-gsap="line-reveal"
          className={cn('h-[1px] mb-10', dark ? 'bg-white/20' : 'bg-ekson-border')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Act I: The Challenge */}
          <div data-gsap="fade-up" className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className={cn('w-6 h-[2px]', dark ? 'bg-rose-300' : 'bg-rose-600')} />
              <h2
                className={cn(
                  'text-xl md:text-2xl font-bold tracking-[-0.02em]',
                  dark ? 'text-white' : 'text-ekson-navy'
                )}
              >
                {challengeTitle}
              </h2>
            </div>
            <p
              className={cn(
                'text-base md:text-[1.06rem] leading-relaxed',
                dark ? 'text-white/75' : 'text-ekson-muted'
              )}
            >
              {challenge}
            </p>
          </div>

          {/* Animated story pivot */}
          <div className="hidden lg:flex lg:col-span-2 items-center justify-center pt-3">
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className={cn(
                'w-11 h-11 rounded-full border flex items-center justify-center',
                dark
                  ? 'border-ekson-cyan/50 text-ekson-cyan'
                  : 'border-ekson-blue/30 text-ekson-blue'
              )}
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Act II: With EKSON */}
          <div data-gsap="fade-up" className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-ekson-cyan" />
              <h2
                className={cn(
                  'text-xl md:text-2xl font-bold tracking-[-0.02em]',
                  dark ? 'text-white' : 'text-ekson-navy'
                )}
              >
                {solutionTitle}
              </h2>
            </div>
            <p
              className={cn(
                'text-base md:text-[1.06rem] leading-relaxed',
                dark ? 'text-white/90' : 'text-ekson-navy'
              )}
            >
              {solution}
            </p>

            {metric && (
              <div
                className={cn(
                  'mt-6 pt-5 border-t flex items-baseline gap-3',
                  dark ? 'border-white/15' : 'border-ekson-border'
                )}
              >
                <span
                  className={cn(
                    'text-2xl font-bold tracking-tight',
                    dark ? 'text-ekson-cyan' : 'text-ekson-blue'
                  )}
                >
                  {metric}
                </span>
                {metricLabel && (
                  <span
                    className={cn(
                      'text-xs font-medium',
                      dark ? 'text-white/65' : 'text-ekson-muted'
                    )}
                  >
                    {metricLabel}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
