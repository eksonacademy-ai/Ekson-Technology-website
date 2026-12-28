import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, LayoutGrid, X } from 'lucide-react';
import { asset } from '../utils/asset';

const SCENES = [
  {
    id: 'height',
    num: '01',
    image: 'assets/ekson/intro/scene-01-height.jpg',
    layout: 'right',
    objectPos: 'object-[28%_center] md:object-center',
    scrim:
      'bg-gradient-to-b md:bg-gradient-to-l from-[#020912]/90 via-[#020912]/65 to-[#020912]/10',
    en: {
      chapter: 'The Height',
      sector: 'Energy & Utilities',
      title: 'THE HEIGHT',
      question: 'Could you repair a live 400kV line forty meters above the ground?',
      note: 'One slip at this height leaves no second chance.'
    },
    ar: {
      chapter: 'الارتفاع',
      sector: 'الطاقة والمرافق',
      title: 'الارتفاع',
      question: 'هل تستطيع إصلاح خط ضغط عالٍ 400 كيلوفولت على ارتفاع أربعين متراً؟',
      note: 'خطأ واحد في هذا الارتفاع لا يمنح فرصة ثانية.'
    }
  },
  {
    id: 'tunnel',
    num: '02',
    image: 'assets/ekson/intro/scene-02-tunnel.jpg',
    layout: 'left',
    objectPos: 'object-[72%_center] md:object-center',
    scrim:
      'bg-gradient-to-b md:bg-gradient-to-r from-[#020912]/90 via-[#020912]/62 to-[#020912]/10',
    en: {
      chapter: 'The Tunnel',
      sector: 'Confined Spaces',
      title: 'THE TUNNEL',
      question: 'Could you steady your breathing with barely room to turn?',
      note: 'Low oxygen. Limited visibility. Every second matters.'
    },
    ar: {
      chapter: 'النفق',
      sector: 'الأماكن المحصورة',
      title: 'النفق',
      question: 'هل تستطيع تهدئة تنفسك في ممر لا يكاد يتسع للالتفاف؟',
      note: 'أكسجين منخفض. رؤية محدودة. كل ثانية تصنع الفرق.'
    }
  },
  {
    id: 'fire',
    num: '03',
    image: 'assets/ekson/intro/scene-03-fire.jpg',
    layout: 'top',
    objectPos: 'object-[center_80%] md:object-center',
    scrim:
      'bg-gradient-to-b from-[#020912]/95 via-[#020912]/55 to-[#020912]/25',
    en: {
      chapter: 'The Fire',
      sector: 'Emergency Response',
      title: 'THE FIRE',
      question: 'Flames block your only exit. What is your next move?',
      note: 'Training has to happen before the alarm ever sounds.'
    },
    ar: {
      chapter: 'الحريق',
      sector: 'الاستجابة للطوارئ',
      title: 'الحريق',
      question: 'النيران تسد مخرجك الوحيد. ما هي خطوتك التالية؟',
      note: 'التدريب الحقيقي يجب أن يبدأ قبل انطلاق صفارة الإنذار.'
    }
  },
  {
    id: 'world',
    num: '04',
    image: 'assets/ekson/intro/scene-04-ekson-world.jpg',
    layout: 'center',
    objectPos: 'object-center',
    scrim: 'bg-[radial-gradient(circle_at_center,rgba(2,9,18,0.42)_0%,rgba(2,9,18,0.68)_100%)]',
    en: {
      chapter: 'EKSON World',
      sector: 'Digital & Immersive Training',
      title: 'Welcome to EKSON World',
      question: 'Face the moments that cannot go wrong, inside a space built for learning.',
      note: 'Digital platforms, custom VR, and electric motion simulation.'
    },
    ar: {
      chapter: 'عالم إكسون',
      sector: 'الحلول الرقمية والمحاكاة',
      title: 'مرحباً بك في عالم إكسون',
      question: 'واجه اللحظات التي لا تحتمل الخطأ داخل بيئة مصممة لإتقان الأداء.',
      note: 'منصات رقمية، واقع افتراضي مخصص، ومنصات حركة كهربائية.'
    }
  }
];

function MatrixRainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let drops = [];
    const fontSize = 14;
    const chars = '01';

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const cols = Math.floor(width / (fontSize * 2.1));
      drops = Array.from({ length: cols }, () => Math.random() * (height / fontSize));
    };

    resize();
    window.addEventListener('resize', resize);

    let last = 0;
    const draw = (time) => {
      if (time - last > 68) {
        last = time;
        ctx.clearRect(0, 0, width, height);
        ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

        for (let i = 0; i < drops.length; i++) {
          const x = i * fontSize * 2.1;
          const y = drops[i] * fontSize;
          // Concentrate subtle streams along the outer edges to frame center focus
          const normX = x / Math.max(width, 1);
          const edgeWeight = Math.min(1, Math.abs(normX - 0.5) * 2.1 + 0.14);
          const ch = chars[(i + Math.floor(drops[i])) & 1];

          ctx.fillStyle = `rgba(49, 176, 215, ${(0.08 + edgeWeight * 0.17).toFixed(3)})`;
          ctx.fillText(ch, x, y);

          ctx.fillStyle = `rgba(190, 240, 255, ${(0.1 + edgeWeight * 0.18).toFixed(3)})`;
          ctx.fillText(chars[(i + Math.floor(drops[i]) + 1) & 1], x, y - fontSize);

          if (y > height + 40 && Math.random() > 0.96) {
            drops[i] = -Math.random() * 14;
          } else {
            drops[i] += 0.68;
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 opacity-75 mix-blend-screen"
    />
  );
}

export default function IntroStory({ isOpen, onComplete }) {
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState('en');
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef(null);

  const isAr = lang === 'ar';
  const scene = SCENES[index];
  const copy = scene[lang];
  const isLast = index === SCENES.length - 1;

  const goNext = useCallback(() => {
    setChaptersOpen(false);
    setIndex((cur) => {
      if (cur >= SCENES.length - 1) {
        onComplete();
        return cur;
      }
      return cur + 1;
    });
  }, [onComplete]);

  const goPrev = useCallback(() => {
    setChaptersOpen(false);
    setIndex((cur) => Math.max(0, cur - 1));
  }, []);

  // Preload all 4 scene images immediately on mount when open
  useEffect(() => {
    if (!isOpen) return;
    setIndex(0);
    setChaptersOpen(false);
    SCENES.forEach((s) => {
      const img = new Image();
      img.src = asset(s.image);
    });
  }, [isOpen]);

  // Lock background page scroll while intro is active
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onComplete();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Enter' && isLast) {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, goNext, goPrev, onComplete, isLast]);

  // Mouse wheel navigation (debounced so trackpad scrolls move 1 scene at a time)
  const handleWheel = (e) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 750) return;
    if (Math.abs(e.deltaY) < 28) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) goNext();
    else goPrev();
  };

  const handleTouchStart = (e) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - endY;
    touchStartYRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const enterOffset =
    scene.layout === 'right'
      ? { x: 46, y: 0 }
      : scene.layout === 'left'
      ? { x: -46, y: 0 }
      : scene.layout === 'top'
      ? { x: 0, y: -32 }
      : { x: 0, y: 20 };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ekson-intro-story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          dir={isAr ? 'rtl' : 'ltr'}
          role="dialog"
          aria-modal="true"
          aria-label="EKSON Technology Intro Story"
          className="fixed inset-0 z-[100] bg-[#020912] text-white overflow-hidden select-none"
        >
          {/* Full-bleed crossfading scene artwork */}
          <AnimatePresence mode="sync">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-0"
            >
              <img
                src={asset(scene.image)}
                alt={copy.title}
                onError={(e) => {
                  e.currentTarget.style.opacity = '0';
                }}
                className={`w-full h-full object-cover ${scene.objectPos}`}
              />
              <div className={`absolute inset-0 ${scene.scrim}`} aria-hidden="true" />
            </motion.div>
          </AnimatePresence>

          {/* Subtle animated cyan binary Matrix rain along edges */}
          <MatrixRainCanvas />

          {/* Top Bar: Official logo + language switch + skip */}
          <div
            dir="ltr"
            className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-6 sm:px-10 py-6"
          >
            <div className="flex items-center gap-4">
              <img
                src={asset('assets/ekson/ekson-logo-dark.png')}
                alt="EKSON Technology"
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <span className="hidden sm:inline-block h-5 w-px bg-white/20" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
                className="text-xs font-bold tracking-wide text-white/75 hover:text-ekson-cyan transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'عربي' : 'English'}
              </button>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 border border-white/30 bg-[#020912]/45 backdrop-blur-sm px-4 py-2 text-xs font-bold tracking-wider uppercase text-white/90 hover:border-ekson-cyan hover:text-ekson-cyan transition-colors cursor-pointer"
            >
              <span>{isAr ? 'تخطي المقدمة' : 'Skip intro'}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Directed Story Typography positioned into each scene's negative space */}
          <div className="relative z-20 h-full w-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-24 pb-28 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${scene.id}-${lang}`}
                initial={{ opacity: 0, ...enterOffset }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={
                  scene.layout === 'right'
                    ? 'w-full max-w-md lg:max-w-lg md:ml-auto md:mr-4 lg:mr-8 pointer-events-auto'
                    : scene.layout === 'left'
                    ? 'w-full max-w-md lg:max-w-lg mr-auto md:ml-4 lg:ml-8 pointer-events-auto'
                    : scene.layout === 'top'
                    ? 'w-full max-w-2xl mx-auto mb-auto mt-2 sm:mt-4 text-center pointer-events-auto'
                    : 'w-full max-w-2xl mx-auto text-center pointer-events-auto'
                }
              >
                {scene.layout !== 'center' ? (
                  <>
                    <div
                      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-ekson-cyan mb-4 ${
                        scene.layout === 'top' ? 'justify-center' : ''
                      }`}
                    >
                      <span className="w-7 h-px bg-ekson-cyan" aria-hidden="true" />
                      <span>{copy.sector}</span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl xl:text-[4.4rem] font-bold tracking-[0.06em] leading-[1.02] text-white mb-5">
                      {copy.title}
                    </h1>

                    <p className="text-base sm:text-xl text-white/90 font-medium leading-relaxed mb-3">
                      {copy.question}
                    </p>
                    <p className="text-sm text-ekson-cyan/85 tracking-wide mb-8">
                      {copy.note}
                    </p>

                    <button
                      type="button"
                      onClick={goNext}
                      className="group inline-flex items-center gap-2.5 bg-ekson-cyan text-ekson-ink px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
                    >
                      <span>{isAr ? 'المشهد التالي' : 'Next Scene'}</span>
                      {isAr ? (
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                      ) : (
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      )}
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center">
                    {/* Animated concentric wireframe rings + Official EKSON logo centerpiece */}
                    <div className="relative flex items-center justify-center mb-10 py-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
                        className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-dashed border-ekson-cyan/30"
                        aria-hidden="true"
                      />
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 84, repeat: Infinity, ease: 'linear' }}
                        className="absolute w-84 h-84 sm:w-[26rem] sm:h-[26rem] rounded-full border border-ekson-cyan/15"
                        aria-hidden="true"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.65, 0.35] }}
                        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-ekson-cyan/14 blur-3xl"
                        aria-hidden="true"
                      />
                      <motion.img
                        src={asset('assets/ekson/ekson-logo-dark.png')}
                        alt="EKSON Technology"
                        initial={{ scale: 0.88, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 h-12 sm:h-16 md:h-[4.25rem] w-auto object-contain drop-shadow-[0_0_28px_rgba(49,176,215,0.5)]"
                      />
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
                      {copy.title}
                    </h1>
                    <p className="text-sm sm:text-lg text-white/85 max-w-xl leading-relaxed mb-2">
                      {copy.question}
                    </p>
                    <p className="text-xs sm:text-sm text-ekson-cyan/90 mb-9">
                      {copy.note}
                    </p>

                    <button
                      type="button"
                      onClick={onComplete}
                      className="group inline-flex items-center gap-2.5 bg-ekson-cyan text-ekson-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors cursor-pointer shadow-[0_0_32px_rgba(49,176,215,0.35)]"
                    >
                      <span>{isAr ? 'ادخل إلى الموقع' : 'Enter Website'}</span>
                      {isAr ? (
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                      ) : (
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      )}
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Chapters Quick-Jump Drawer */}
          <AnimatePresence>
            {chaptersOpen && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                className="fixed bottom-20 right-6 sm:right-10 z-40 w-64 bg-[#041320]/95 backdrop-blur-md border border-ekson-cyan/30 p-3 space-y-1"
              >
                {SCENES.map((s, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setIndex(i);
                        setChaptersOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-left text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                        active
                          ? 'bg-ekson-cyan/15 text-ekson-cyan border border-ekson-cyan/40'
                          : 'text-white/75 hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <span>{s[lang].chapter}</span>
                      <span className="tabular-nums opacity-70">{s.num}</span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Navigation Bar */}
          <div
            dir="ltr"
            className="absolute bottom-0 inset-x-0 z-30 flex items-center justify-between px-6 sm:px-10 py-6"
          >
            {/* Progress Rail */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tabular-nums text-white">{scene.num}</span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Intro scenes">
                {SCENES.map((s, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Scene ${s.num}: ${s.en.chapter}`}
                      onClick={() => setIndex(i)}
                      className="py-2 cursor-pointer group"
                    >
                      <span
                        className={`block h-[2px] transition-all duration-300 ${
                          active
                            ? 'w-10 bg-ekson-cyan'
                            : i < index
                            ? 'w-5 bg-ekson-cyan/55 group-hover:bg-ekson-cyan'
                            : 'w-5 bg-white/25 group-hover:bg-white/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-medium tabular-nums text-white/50">04</span>
            </div>

            {/* Center Scroll Hint */}
            <button
              type="button"
              onClick={goNext}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/70 hover:text-ekson-cyan transition-colors cursor-pointer ekson-float-slow"
            >
              <ArrowDown className="w-3.5 h-3.5 text-ekson-cyan" />
              <span>{isLast ? (isAr ? 'ادخل الموقع' : 'Enter site') : (isAr ? 'مرر للمتابعة' : 'Scroll to explore')}</span>
            </button>

            {/* Right Controls */}
            <button
              type="button"
              onClick={() => setChaptersOpen((v) => !v)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-ekson-cyan transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-ekson-cyan" />
              <span>{isAr ? 'المشاهد' : 'Chapters'}</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
