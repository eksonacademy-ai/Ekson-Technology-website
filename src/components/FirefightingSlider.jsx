import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  DoorOpen,
  Flame,
  MoveHorizontal,
  RectangleGoggles,
  ShieldAlert
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { asset } from '../utils/asset';

const ACTION_STEPS = [
  {
    id: '1',
    icon: ShieldAlert,
    title: 'Assess Blocked Exit',
    desc: 'Detect heat, smoke, and fallen ductwork blocking the primary exit before committing.',
    x: '27%',
    y: '46%',
    tone: 'border-orange-400 text-orange-300 bg-[#1a0b04]/85'
  },
  {
    id: '2',
    icon: Flame,
    title: 'Locate Extinguisher',
    desc: 'Verify extinguisher class and reach only if the fire stays small and passable.',
    x: '44%',
    y: '48%',
    tone: 'border-ekson-cyan text-ekson-cyan bg-[#041520]/85'
  },
  {
    id: '3',
    icon: BellRing,
    title: 'Trigger Alarm & Radio',
    desc: 'Pull the manual call point and report the blocked corridor to site control.',
    x: '89%',
    y: '46%',
    tone: 'border-ekson-cyan text-ekson-cyan bg-[#041520]/85'
  },
  {
    id: '4',
    icon: DoorOpen,
    title: 'Use Alternate Safe Exit',
    desc: 'Check door temperature and move calmly through the pressurized side escape route.',
    x: '78%',
    y: '66%',
    tone: 'border-emerald-400 text-emerald-300 bg-[#041c14]/85'
  }
];

export default function FirefightingSlider() {
  const [pos, setPos] = useState(50);
  const [activeStep, setActiveStep] = useState('3');
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section
      className="py-24 bg-ekson-navy text-white border-b border-white/10"
      id="firefighting-slider"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-tight mb-3">
              Real-World Fire Hazard vs. VR Trainee Action
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              Drag the slider to compare a realistic blocked-exit emergency against the guided
              decisions and cues trainees practice inside EKSON VR.
            </p>
          </div>
          <Link
            to="/contact?subject=Firefighting%20VR%20Demo"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ekson-cyan hover:text-white transition-colors shrink-0"
          >
            Book a Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Interactive Split Comparison Frame */}
        <div
          ref={frameRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="relative w-full aspect-[16/9] max-h-[600px] overflow-hidden border border-white/20 bg-[#020912] select-none touch-none cursor-ew-resize"
        >
          {/* Base Right Layer: VR Digital Twin & Trainee Action HUD */}
          <img
            src={asset('assets/ekson/services/firefight-vr-view.jpg')}
            alt="VR firefighting simulation wireframe view with guided trainee actions"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Interactive Action Hotspots visible on the VR side */}
          <div className="absolute inset-0 pointer-events-none">
            {ACTION_STEPS.map((st) => {
              const selected = activeStep === st.id;
              return (
                <div
                  key={st.id}
                  style={{ left: st.x, top: st.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 hidden sm:flex items-center gap-2"
                >
                  <span
                    className={`w-7 h-7 flex items-center justify-center text-[11px] font-bold border transition-transform ${
                      st.tone
                    } ${selected ? 'scale-115 shadow-[0_0_18px_rgba(49,176,215,0.65)]' : 'opacity-90'}`}
                  >
                    {st.id}
                  </span>
                  {selected && (
                    <span className="whitespace-nowrap px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#020912]/90 border border-white/25 text-white shadow-lg">
                      {st.title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Clipped Left Layer: Realistic Hazard Photo */}
          <div
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            className="absolute inset-0 pointer-events-none"
          >
            <img
              src={asset('assets/ekson/services/danger-fire-blocked-exit.jpg')}
              alt="Realistic industrial fire blocking the primary exit door"
              draggable={false}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Side Labels */}
          <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 bg-[#020912]/80 backdrop-blur-sm border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Realistic Hazard</span>
          </div>
          <div className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-2 bg-[#020912]/80 backdrop-blur-sm border border-ekson-cyan/45 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ekson-cyan">
            <RectangleGoggles className="w-3.5 h-3.5" />
            <span>VR Trainee Action</span>
          </div>

          {/* Drag Handle Divider */}
          <div
            style={{ left: `${pos}%` }}
            className="pointer-events-none absolute inset-y-0 -translate-x-1/2 w-[2px] bg-ekson-cyan shadow-[0_0_16px_rgba(49,176,215,0.9)]"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-ekson-cyan text-ekson-ink flex items-center justify-center shadow-[0_0_24px_rgba(49,176,215,0.65)]">
              <MoveHorizontal className="w-5 h-5 stroke-[2.2]" />
            </div>
          </div>

          {/* Accessible Range Input overlay for keyboard navigation */}
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare realistic fire hazard with VR firefighting trainee actions"
            className="sr-only"
          />
        </div>

        {/* Clickable Action Sequence Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTION_STEPS.map(({ id, icon: Icon, title, desc }) => {
            const active = activeStep === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveStep(id);
                  setPos(Number(id) <= 2 ? 22 : 34);
                }}
                className={`text-left p-4 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-ekson-cyan/12 border-ekson-cyan text-white'
                    : 'bg-white/[0.04] border-white/15 text-white/80 hover:border-white/40'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="text-[11px] font-bold tabular-nums text-ekson-cyan">
                    0{id}
                  </span>
                  <Icon className="w-4 h-4 text-ekson-cyan shrink-0" />
                  <h3 className="text-sm font-bold text-white">{title}</h3>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
