import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  Building2,
  ClipboardCheck,
  DoorOpen,
  Flame,
  Gauge,
  MoveHorizontal,
  ShieldAlert,
  Wrench
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { asset } from '../utils/asset';

const SCENARIOS = [
  {
    id: 'fire',
    tabLabel: 'Fire & Blocked Exit',
    tabIcon: Flame,
    realLabel: 'Real Situation: Blocked-Exit Fire',
    officeLabel: 'Clean Office Room: Safe VR Training',
    realImage: 'assets/ekson/services/danger-fire-blocked-exit.jpg',
    realAlt:
      'Industrial technician wearing protective gear and SCBA mask inside a burning corridor where flames and fallen ductwork block the exit',
    officeImage: 'assets/ekson/services/highrisk-vr.jpg',
    officeAlt:
      'Safety trainee calmly practicing industrial emergency response in a VR headset inside a bright, clean office training room',
    summary:
      'Experience smoke stress, heat hazards, and blocked escape routes without risking a single injury, all while standing inside a bright, air-conditioned office room.',
    steps: [
      {
        num: '01',
        icon: ShieldAlert,
        title: 'Assess Blocked Exit',
        desc: 'Identify flames, smoke density, and fallen ductwork before committing to a route.'
      },
      {
        num: '02',
        icon: Flame,
        title: 'Verify Extinguisher Access',
        desc: 'Check extinguisher class and reach only if the fire remains small and passable.'
      },
      {
        num: '03',
        icon: BellRing,
        title: 'Trigger Alarm & Radio',
        desc: 'Activate the manual call point and report the blocked corridor to site control.'
      },
      {
        num: '04',
        icon: DoorOpen,
        title: 'Use Alternate Safe Exit',
        desc: 'Check door temperature and exit calmly through the pressurized side escape door.'
      }
    ]
  },
  {
    id: 'machinery',
    tabLabel: 'Complex Machinery & Valves',
    tabIcon: Wrench,
    realLabel: 'Real Situation: Complex Vessel Valves',
    officeLabel: 'Clean Office Room: Guided VR & LMS',
    realImage: 'assets/ekson/services/danger-confined-space.jpg',
    realAlt:
      'Technician with respirator and multi-gas detector inspecting complicated pipe valves inside a dark confined steel chemical tank',
    officeImage: 'assets/ekson/services/svc-platform-studio.jpg',
    officeAlt:
      'Instructor monitoring trainees wearing VR headsets in a bright, clean modern office while tracking competency scores on a desktop dashboard',
    summary:
      'Train operators on cramped chemical tanks, complex valve manifolds, and lockout procedures from a clean office desk and VR lab before entering live industrial sites.',
    steps: [
      {
        num: '01',
        icon: Gauge,
        title: 'Verify Gas & Pressure',
        desc: 'Read virtual multi-gas detectors and pressure gauges before entering any vessel.'
      },
      {
        num: '02',
        icon: Wrench,
        title: 'Isolate Valve Manifold',
        desc: 'Execute lock-out/tag-out sequences across complicated pipes in the exact order.'
      },
      {
        num: '03',
        icon: ClipboardCheck,
        title: 'Follow Guided SOP',
        desc: 'Surface step-by-step checklists and fault alerts without stopping live equipment.'
      },
      {
        num: '04',
        icon: Building2,
        title: 'Score & Debrief Safely',
        desc: 'Instructors review attempt accuracy and readiness logs right from a clean office.'
      }
    ]
  }
];

export default function FirefightingSlider() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [pos, setPos] = useState(50);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  const updateFromClientX = (clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(5, Math.min(95, pct)));
  };

  return (
    <section
      className="py-24 bg-ekson-navy text-white border-b border-white/10"
      id="firefighting-slider"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-tight mb-3">
              From Real-World Danger to a Clean Office Room
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              {scenario.summary}
            </p>
          </div>
          <Link
            to="/contact?subject=VR%20Safety%20Training%20Demo"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ekson-cyan hover:text-white transition-colors shrink-0"
          >
            Book a Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Scenario Switcher */}
        <div
          className="flex flex-wrap gap-3 mb-6"
          role="tablist"
          aria-label="Choose real-world vs clean office comparison scenario"
        >
          {SCENARIOS.map((item) => {
            const TabIcon = item.tabIcon;
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setScenarioId(item.id);
                  setPos(50);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-ekson-cyan text-ekson-ink border-ekson-cyan'
                    : 'bg-white/[0.04] text-white/80 border-white/20 hover:border-white/50 hover:text-white'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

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
          {/* Base Right Layer: Clean Office / Safe VR Training Room */}
          <img
            src={asset(scenario.officeImage)}
            alt={scenario.officeAlt}
            draggable={false}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
          />

          {/* Clipped Left Layer: Real Hazardous Situation */}
          <div
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            className="absolute inset-0 pointer-events-none"
          >
            <img
              src={asset(scenario.realImage)}
              alt={scenario.realAlt}
              draggable={false}
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Side Labels */}
          <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 sm:gap-2 bg-[#0c2028]/85 backdrop-blur-sm border border-white/20 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white">
            {(() => {
              const RealIcon = scenario.tabIcon;
              return <RealIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
            })()}
            <span className="sm:hidden">Real Situation</span>
            <span className="hidden sm:inline">{scenario.realLabel}</span>
          </div>
          <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 sm:gap-2 bg-[#0c2028]/85 backdrop-blur-sm border border-ekson-cyan/55 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ekson-cyan">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Clean Office</span>
            <span className="hidden sm:inline">{scenario.officeLabel}</span>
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
            min={5}
            max={95}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label={`Compare ${scenario.realLabel} with ${scenario.officeLabel}`}
            className="sr-only"
          />
        </div>

        {/* Guided Steps Below Frame (Never obscures either image) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scenario.steps.map(({ num, icon: Icon, title, desc }) => (
            <div
              key={num}
              className="p-4 bg-white/[0.04] border border-white/15"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-[11px] font-bold tabular-nums text-ekson-cyan">
                  {num}
                </span>
                <Icon className="w-4 h-4 text-ekson-cyan shrink-0" />
                <h3 className="text-sm font-bold text-white">{title}</h3>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
