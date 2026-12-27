import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers clean GSAP ScrollTrigger animations scoped to a page container:
 * - [data-gsap="fade-up"]: crisp upward stagger reveal on scroll
 * - [data-gsap="parallax"]: subtle vertical parallax scrub on photography frames
 * - [data-gsap="stagger-group"] > [data-gsap="stagger-item"]: sequenced grid reveals
 */
export function useGsapScroll(scopeRef, deps = []) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-gsap="fade-up"]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });

      gsap.utils.toArray('[data-gsap="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll('[data-gsap="stagger-item"]');
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true
          }
        });
      });

      gsap.utils.toArray('[data-gsap="parallax"]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4, scale: 1.04 },
          {
            yPercent: 4,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8
            }
          }
        );
      });
    }, scope);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
