import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck } from 'lucide-react';
import { asset } from '../utils/asset';

/**
 * Timed 6-second real-time mini-film for Scene 04:
 *   0: 0.0 - 2.2s  Precision calibration (tightening reticle on live contact)
 *   1: 2.2 - 3.9s  Arc spark & escalating fire
 *   2: 3.9 - 5.0s  Flash burst, shockwave rings & explosion debris
 *   3: 5.0 - 6.0s  Freeze-frame glitch reveal ("SIMULATION · NOT REAL")
 *   4: 6.0s+       EKSON World portal + official logo + 0% Risk message
 */
const PHASE_TIMINGS = [
  { phase: 1, ms: 2200 },
  { phase: 2, ms: 3900 },
  { phase: 3, ms: 5000 },
  { phase: 4, ms: 6050 }
];

const COPY = {
  en: {
    phase0Label: 'Precision Task',
    phase0Text: 'One exact adjustment on a live 400kV line.',
    hudLine1: 'CLEARANCE: 12 MM',
    hudLine2: 'VOLTAGE: 400 kV',
    phase1Label: 'Ignition',
    phase1Text: 'One millimeter off. A spark catches.',
    phase2Label: 'Blast',
    phase2Text: 'Pressure spikes. Impact in less than a second.',
    phase3Stamp: 'SIMULATION FREEZE · NOT REAL',
    phase3Sub: 'No injury. No damage. Reset ready.',
    riskBadge: '0% Risk',
    title: 'This Is an Immersive Simulation. Not Real.',
    subtitle: 'Professional training for the most dangerous environments, with zero physical risk.',
    detail: 'Digital platforms, custom VR, and electric motion systems built for real readiness.',
    enter: 'Enter Website',
    replay: 'Replay Scene'
  },
  ar: {
    phase0Label: 'مهمة دقيقة',
    phase0Text: 'إجراء دقيق واحد على خط ضغط عالٍ 400 كيلوفولت.',
    hudLine1: 'المسافة: 12 مم',
    hudLine2: 'الجهد: 400 كيلوفولت',
    phase1Label: 'اشتعال',
    phase1Text: 'انحراف مليمتر واحد. تبدأ الشرارة.',
    phase2Label: 'انفجار',
    phase2Text: 'ارتفاع مفاجئ في الضغط. انفجار في أقل من ثانية.',
    phase3Stamp: 'تجميد المحاكاة · ليست حقيقة',
    phase3Sub: 'بلا إصابات. بلا خسائر. جاهزة للإعادة.',
    riskBadge: '0% مخاطرة',
    title: 'هذه محاكاة غامرة. وليست حقيقة.',
    subtitle: 'تدريب احترافي لأخطر بيئات العمل، بدون أي مخاطرة على حياة الإنسان.',
    detail: 'منصات رقمية، واقع افتراضي مخصص، ومنصات حركة كهربائية.',
    enter: 'ادخل إلى الموقع',
    replay: 'إعادة المشهد'
  }
};

function ExplosionCanvas({ phase, playKey }) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;
    let particles = [];
    let rings = [];
    let spawnedBlast = false;
    let frozenAt = null;
    let tick = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const origin = () => ({
      x: w < 768 ? w * 0.5 : w * 0.44,
      y: w < 768 ? h * 0.46 : h * 0.42
    });

    const addSparkBurst = (count, speedMin, speedMax, warm = false) => {
      const o = origin();
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const palette = warm
          ? ['#ffffff', '#ffe5a3', '#ff9b42', '#ff642e', '#7fe7ff']
          : ['#ffffff', '#a8f0ff', '#31b0d7', '#ffd180'];
        particles.push({
          x: o.x + (Math.random() - 0.5) * 14,
          y: o.y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (warm ? 1.8 : 0.6),
          r: 1.4 + Math.random() * (warm ? 4.2 : 2.6),
          life: 1,
          decay: 0.008 + Math.random() * 0.018,
          gravity: warm ? 0.14 : 0.07,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    };

    const draw = () => {
      tick++;
      const p = phaseRef.current;

      if (p === 4) {
        ctx.clearRect(0, 0, w, h);
        return;
      }

      if (p === 3) {
        if (!frozenAt) frozenAt = tick;
        // Frozen blast frame with sweeping cyan scanlines
        ctx.fillStyle = 'rgba(2, 9, 18, 0.22)';
        ctx.fillRect(0, 0, w, h);
        for (const pt of particles) {
          ctx.beginPath();
          ctx.fillStyle = '#31b0d7';
          ctx.globalAlpha = Math.max(0.12, pt.life * 0.45);
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        // Scanlines glitch band
        const scanY = ((tick - frozenAt) * 18) % h;
        ctx.fillStyle = 'rgba(49, 176, 215, 0.18)';
        ctx.fillRect(0, scanY, w, 6);
        rafId = requestAnimationFrame(draw);
        return;
      }

      // Clear with slight motion trail during fire & blast
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = p === 2 ? 'rgba(2, 9, 18, 0.26)' : 'rgba(2, 9, 18, 0.35)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      const o = origin();

      if (p === 0) {
        // Subtle electric corona pulse at focal point
        if (tick % 6 === 0) {
          addSparkBurst(2, 0.5, 1.8, false);
        }
      } else if (p === 1) {
        // Rising fire / escalating sparks
        addSparkBurst(5, 1.4, 5.2, true);
        // Core glowing fire halo
        const grad = ctx.createRadialGradient(o.x, o.y, 4, o.x, o.y, 130 + Math.sin(tick * 0.5) * 26);
        grad.addColorStop(0, 'rgba(255, 240, 200, 0.85)');
        grad.addColorStop(0.28, 'rgba(255, 132, 48, 0.55)');
        grad.addColorStop(0.65, 'rgba(49, 176, 215, 0.25)');
        grad.addColorStop(1, 'rgba(2, 9, 18, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, 165, 0, Math.PI * 2);
        ctx.fill();
      } else if (p === 2) {
        if (!spawnedBlast) {
          spawnedBlast = true;
          addSparkBurst(210, 4.5, 18, true);
          addSparkBurst(70, 2, 10, false);
          rings.push({ r: 24, maxR: Math.max(w, h) * 0.9, lw: 14, alpha: 0.95, color: '#ffffff' });
          rings.push({ r: 10, maxR: Math.max(w, h) * 0.72, lw: 6, alpha: 0.85, color: '#31b0d7' });
        } else if (tick % 3 === 0) {
          addSparkBurst(8, 2, 9, true);
        }
        // Bright blast core fading slowly
        const core = ctx.createRadialGradient(o.x, o.y, 8, o.x, o.y, 260);
        core.addColorStop(0, 'rgba(255, 252, 235, 0.72)');
        core.addColorStop(0.32, 'rgba(255, 140, 50, 0.45)');
        core.addColorStop(0.7, 'rgba(49, 176, 215, 0.18)');
        core.addColorStop(1, 'rgba(2, 9, 18, 0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(o.x, o.y, 260, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw expanding shockwave rings
      rings = rings.filter((rg) => rg.alpha > 0.02);
      for (const rg of rings) {
        rg.r += (rg.maxR - rg.r) * 0.1 + 14;
        rg.alpha *= 0.92;
        ctx.beginPath();
        ctx.strokeStyle = rg.color;
        ctx.globalAlpha = rg.alpha;
        ctx.lineWidth = Math.max(1, rg.lw * rg.alpha);
        ctx.arc(o.x, o.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw particles with velocity streak
      particles = particles.filter((pt) => pt.life > 0.02);
      for (const pt of particles) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.982;
        pt.vy = pt.vy * 0.982 + pt.gravity;
        pt.life -= pt.decay;

        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = pt.r;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x - pt.vx * 2.2, pt.y - pt.vy * 2.2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [playKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
}

export default function SimulationFinale({ lang = 'en', onComplete }) {
  const [phase, setPhase] = useState(0);
  const [playKey, setPlayKey] = useState(0);
  const t = COPY[lang] || COPY.en;
  const isAr = lang === 'ar';

  const startSequence = useCallback(() => {
    setPhase(0);
    setPlayKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timers = PHASE_TIMINGS.map((step) =>
      setTimeout(() => setPhase(step.phase), step.ms)
    );
    return () => timers.forEach(clearTimeout);
  }, [playKey]);

  const shaking = phase === 2;
  const targetPos = { left: '44%', top: '42%' };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Phase-choreographed backgrounds inside a shaking camera rig */}
      <motion.div
        animate={
          shaking
            ? {
                x: [0, -14, 16, -12, 10, -6, 4, 0],
                y: [0, 10, -12, 8, -7, 5, -3, 0],
                scale: [1.04, 1.09, 1.06, 1.02]
              }
            : phase === 1
            ? { x: [0, -2, 2, -1, 1, 0], y: [0, 1, -1, 0], scale: 1.12 }
            : phase === 0
            ? { x: 0, y: 0, scale: 1.08 }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          shaking
            ? { duration: 0.72, ease: 'easeOut' }
            : phase === 1
            ? { duration: 0.45, repeat: Infinity }
            : { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
        }
        className="absolute inset-0 z-0"
      >
        {/* Phase 0: Precision work on high-voltage tower */}
        <motion.img
          src={asset('assets/ekson/intro/scene-01-height.jpg')}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          animate={{ opacity: phase === 0 ? 0.92 : phase === 1 ? 0.25 : 0 }}
          transition={{ duration: 0.55 }}
          className="absolute inset-0 w-full h-full object-cover object-[28%_center] md:object-[32%_center]"
        />

        {/* Phase 1-3: Escalating fire corridor */}
        <motion.img
          src={asset('assets/ekson/intro/scene-03-fire.jpg')}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          animate={{
            opacity: phase === 1 ? 0.85 : phase === 2 ? 0.95 : phase === 3 ? 0.45 : 0,
            filter:
              phase === 1
                ? 'saturate(1.3) brightness(1.05)'
                : phase === 2
                ? 'contrast(1.35) brightness(1.25)'
                : phase === 3
                ? 'grayscale(0.6) contrast(1.2)'
                : 'none'
          }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Phase 4: Serene EKSON World portal backdrop */}
        <motion.img
          src={asset('assets/ekson/intro/scene-04-ekson-world.jpg')}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          animate={{ opacity: phase === 4 ? 1 : 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,9,18,0.28)_0%,rgba(2,9,18,0.78)_100%)]"
          aria-hidden="true"
        />
      </motion.div>

      {/* Live 60fps spark, fire, shockwave, and glitch-freeze canvas */}
      <ExplosionCanvas phase={phase} playKey={playKey} />

      {/* Brief bright explosion flash frame */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.div
            key="blast-flash"
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_44%_42%,#ffffff_0%,#ffdca8_28%,#31b0d7_62%,transparent_100%)]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Phase 0: Precision Reticle HUD */}
      <AnimatePresence>
        {phase === 0 && (
          <motion.div
            key="precision-hud"
            initial={{ opacity: 0, scale: 1.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={targetPos}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center"
            aria-hidden="true"
          >
            <motion.div
              animate={{ rotate: 90 }}
              transition={{ duration: 2.1, ease: 'linear' }}
              className="w-36 h-36 rounded-full border border-dashed border-ekson-cyan/80"
            />
            <div className="absolute w-20 h-20 border border-white/70" />
            <div className="absolute w-2 h-2 rounded-full bg-ekson-cyan shadow-[0_0_16px_#31b0d7]" />
            <div
              dir="ltr"
              className="absolute left-24 top-0 whitespace-nowrap bg-[#020912]/80 border border-ekson-cyan/40 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-ekson-cyan font-mono"
            >
              <div>{t.hudLine1}</div>
              <div className="text-white/80">{t.hudLine2}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase-specific narrative text overlays */}
      <div className="relative z-20 h-full w-full flex flex-col items-center justify-center px-6 sm:px-12 pt-20 pb-24 text-center">
        <AnimatePresence mode="wait">
          {phase < 3 && (
            <motion.div
              key={`beat-${phase}-${lang}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="mt-auto mb-4 sm:mb-8 max-w-xl"
            >
              <span
                className={`inline-block text-[11px] font-bold uppercase tracking-[0.22em] px-3 py-1 border mb-3 ${
                  phase === 0
                    ? 'text-ekson-cyan border-ekson-cyan/50 bg-[#020912]/60'
                    : phase === 1
                    ? 'text-amber-300 border-amber-300/60 bg-[#020912]/70'
                    : 'text-white border-orange-400/80 bg-orange-500/25'
                }`}
              >
                {phase === 0 ? t.phase0Label : phase === 1 ? t.phase1Label : t.phase2Label}
              </span>
              <p className="text-xl sm:text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
                {phase === 0 ? t.phase0Text : phase === 1 ? t.phase1Text : t.phase2Text}
              </p>
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div
              key={`freeze-${lang}`}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="border-y-2 border-ekson-cyan bg-[#020912]/80 backdrop-blur-sm px-8 py-6 max-w-2xl"
            >
              <div className="text-xl sm:text-3xl font-bold tracking-[0.12em] text-ekson-cyan mb-2">
                {t.phase3Stamp}
              </div>
              <p className="text-sm sm:text-base text-white/85">{t.phase3Sub}</p>
            </motion.div>
          )}

          {phase === 4 && (
            <motion.div
              key={`reveal-${lang}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center max-w-2xl"
            >
              {/* Official EKSON Technology Logo inside concentric rings */}
              <div className="relative flex items-center justify-center mb-8 py-5">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-68 h-68 sm:w-84 sm:h-84 rounded-full border border-dashed border-ekson-cyan/30"
                  aria-hidden="true"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 84, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-80 h-80 sm:w-[25rem] sm:h-[25rem] rounded-full border border-ekson-cyan/15"
                  aria-hidden="true"
                />
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.65, 0.35] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-60 h-60 sm:w-76 sm:h-76 rounded-full bg-ekson-cyan/16 blur-3xl"
                  aria-hidden="true"
                />
                <motion.img
                  src={asset('assets/ekson/ekson-logo-dark.png')}
                  alt="EKSON Technology"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-12 sm:h-16 md:h-[4.25rem] w-auto object-contain drop-shadow-[0_0_28px_rgba(49,176,215,0.5)]"
                />
              </div>

              <div className="inline-flex items-center gap-2 border border-ekson-cyan/50 bg-ekson-cyan/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ekson-cyan mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.riskBadge}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-white mb-3">
                {t.title}
              </h1>
              <p className="text-sm sm:text-lg text-white/88 max-w-xl leading-relaxed mb-2">
                {t.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-ekson-cyan/90 mb-8">{t.detail}</p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onComplete}
                  className="group inline-flex items-center gap-2.5 bg-ekson-cyan text-ekson-ink px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors cursor-pointer shadow-[0_0_32px_rgba(49,176,215,0.35)]"
                >
                  <span>{t.enter}</span>
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={startSequence}
                  className="inline-flex items-center gap-2 border border-white/30 bg-[#020912]/55 px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-white/90 hover:border-ekson-cyan hover:text-ekson-cyan transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.replay}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tiny timeline progress bar during the 6-second film */}
      {phase < 4 && (
        <div
          dir="ltr"
          className="pointer-events-none absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-30 w-44 sm:w-64 h-[2px] bg-white/15 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            key={`bar-${playKey}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 6.05, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="h-full bg-ekson-cyan"
          />
        </div>
      )}
    </div>
  );
}
