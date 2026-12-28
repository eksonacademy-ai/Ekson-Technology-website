import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import SimulationFinale from './SimulationFinale';
import { asset } from '../utils/asset';

const PRELOAD_IMAGES = [
  'assets/ekson/intro/scene-01-height.jpg',
  'assets/ekson/intro/scene-03-fire.jpg',
  'assets/ekson/intro/scene-04-ekson-world.jpg'
];

export default function IntroStory({ isOpen, onComplete }) {
  const [lang, setLang] = useState('en');
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = asset(src);
    });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ekson-single-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          dir={isAr ? 'rtl' : 'ltr'}
          role="dialog"
          aria-modal="true"
          aria-label="EKSON Technology Simulation Intro"
          className="fixed inset-0 z-[100] bg-[#020912] text-white overflow-hidden select-none"
        >
          {/* Minimal Top Bar */}
          <div
            dir="ltr"
            className="absolute top-0 inset-x-0 z-40 flex items-center justify-between px-6 sm:px-10 py-6"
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
              className="inline-flex items-center gap-2 border border-white/30 bg-[#020912]/50 backdrop-blur-sm px-4 py-2 text-xs font-bold tracking-wider uppercase text-white/90 hover:border-ekson-cyan hover:text-ekson-cyan transition-colors cursor-pointer"
            >
              <span>{isAr ? 'تخطي المقدمة' : 'Skip intro'}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <SimulationFinale lang={lang} onComplete={onComplete} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
