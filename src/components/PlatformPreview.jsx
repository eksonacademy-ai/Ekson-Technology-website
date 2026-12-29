import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FileText,
  Gauge,
  Globe,
  RectangleGoggles,
  Laptop,
  Layers,
  LayoutDashboard,
  Lock,
  Monitor,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  Users
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const CHANNELS = [
  { icon: Globe, label: 'Web & Browser', desc: 'Zero-install access' },
  { icon: Smartphone, label: 'Mobile & Tablet', desc: 'On-the-go micro-learning' },
  { icon: RectangleGoggles, label: 'VR / AR Headsets', desc: 'Full 6DoF immersion' },
  { icon: Gauge, label: 'Motion Simulators', desc: 'Synchronized 2DOF/3DOF' }
];

const MODULES = [
  {
    id: 'digital',
    label: 'Digital & Web Learning',
    icon: Globe,
    headline: 'Custom Web Portals, Interactive SOPs & AI Workflows',
    summary:
      'Not every training goal needs a headset. Launch browser-based learning portals, searchable SOP assistants, Arabic/English assessments, and interactive 3D walkthroughs on any laptop or tablet.',
    route: '/services/training-platform',
    cta: 'Explore Platforms'
  },
  {
    id: 'vr',
    label: 'VR Control Room',
    icon: RectangleGoggles,
    headline: 'Live Instructor Oversight Across Active Headsets',
    summary:
      'Launch scenarios remotely, watch trainee status in real time, trigger unexpected faults mid-drill, and score every emergency decision against standardized safety checklists.',
    route: '/services/custom-vr',
    cta: 'Explore Custom XR & VR'
  },
  {
    id: 'motion',
    label: 'Motion Telemetry',
    icon: Gauge,
    headline: 'Frame-Synced Actuator Feedback & Debrief Replay',
    summary:
      'Monitor servo readiness, adjust motion intensity presets for trainee comfort, and replay steering, pitch, and reaction timelines for objective instructor debriefs.',
    route: '/services/motion-simulators',
    cta: 'Explore Motion Simulators'
  }
];

export default function PlatformPreview() {
  const [activeTab, setActiveTab] = useState('digital');
  const activeMeta = MODULES.find((m) => m.id === activeTab) || MODULES[0];

  return (
    <section
      className="py-24 bg-white border-b border-ekson-border scroll-mt-20"
      id="platform-preview"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight mb-3">
              One Digital Ecosystem: From Browser Apps to Full Motion Labs
            </h2>
            <p className="text-base text-ekson-muted leading-relaxed">
              Combine web-based software, AI guidance, custom VR training, and electric motion
              hardware inside one unified workflow built around your team.
            </p>
          </div>
          <Link
            to="/solutions"
            className="ekson-link-line inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ekson-navy pb-1 shrink-0"
          >
            View All Solutions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List
            aria-label="Platform capabilities preview"
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ekson-border mb-10"
          >
            {MODULES.map(({ id, label, icon: TabIcon }) => {
              const active = activeTab === id;
              return (
                <Tabs.Trigger
                  key={id}
                  value={id}
                  className={`relative inline-flex items-center gap-2 pb-4 text-sm font-bold tracking-tight cursor-pointer transition-colors focus:outline-none ${
                    active ? 'text-ekson-navy' : 'text-ekson-muted hover:text-ekson-navy'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${active ? 'text-ekson-blue' : 'text-ekson-muted'}`} />
                  <span>{label}</span>
                  {active && (
                    <motion.span
                      layoutId="platform-preview-line"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-ekson-cyan"
                    />
                  )}
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left copy column */}
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMeta.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl font-bold text-ekson-navy tracking-[-0.02em] leading-snug mb-4">
                    {activeMeta.headline}
                  </h3>
                  <p className="text-sm md:text-[15px] text-ekson-muted leading-relaxed mb-7">
                    {activeMeta.summary}
                  </p>
                  <Link
                    to={activeMeta.route}
                    className="group inline-flex items-center gap-2 bg-ekson-navy text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors"
                  >
                    {activeMeta.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right interactive UI mockup frame */}
            <div className="lg:col-span-8">
              <div className="bg-ekson-navy border border-ekson-navy shadow-[0_24px_60px_rgba(12,32,40,0.16)] overflow-hidden">
                {/* Browser / Window chrome */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#102832] border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-ekson-cyan/70" />
                    <span className="ml-3 text-[11px] font-medium text-white/60 inline-flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-ekson-cyan" />
                      platform.eksontech.com
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ekson-cyan/90">
                    Interface Preview
                  </span>
                </div>

                {/* Inner workspace body */}
                <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {activeTab === 'digital' && (
                      <motion.div
                        key="panel-digital"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                          <div className="flex items-center gap-2.5">
                            <span className="w-8 h-8 bg-ekson-cyan/15 text-ekson-cyan flex items-center justify-center">
                              <LayoutDashboard className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="text-sm font-bold text-white">Enterprise Learning Hub</div>
                              <div className="text-[11px] text-white/55">Web · Mobile · LMS Sync · EN / AR</div>
                            </div>
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 text-[11px] text-ekson-cyan font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            SCORM / xAPI Ready
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { icon: FileText, title: 'Guided SOP Library', meta: 'Interactive checklists' },
                            { icon: BrainCircuit, title: 'AI Knowledge Search', meta: 'Instant step answers' },
                            { icon: Monitor, title: 'Zero-Install WebXR', meta: 'Runs in any browser' }
                          ].map(({ icon: CardIcon, title, meta }) => (
                            <div
                              key={title}
                              className="p-4 bg-white/[0.04] border border-white/10 hover:border-ekson-cyan/40 transition-colors"
                            >
                              <CardIcon className="w-4 h-4 text-ekson-cyan mb-2.5" />
                              <div className="text-xs font-bold text-white mb-0.5">{title}</div>
                              <div className="text-[11px] text-white/55">{meta}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 bg-white/[0.04] border border-white/10 space-y-3">
                          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                            <span>Sample Cohort Progress</span>
                            <span className="text-ekson-cyan">Checklists &amp; Modules</span>
                          </div>
                          {[
                            { label: 'Electrical Safety SOP (Web)', pct: 92 },
                            { label: 'Emergency Evacuation Quiz (EN / AR)', pct: 78 },
                            { label: 'Onboarding Pathway (Branch A)', pct: 64 }
                          ].map((row) => (
                            <div key={row.label} className="space-y-1">
                              <div className="flex justify-between text-xs text-white/85">
                                <span>{row.label}</span>
                                <span className="font-bold tabular-nums text-ekson-cyan">{row.pct}%</span>
                              </div>
                              <div className="h-1.5 bg-white/10 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${row.pct}%` }}
                                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                  className="h-full bg-ekson-cyan"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'vr' && (
                      <motion.div
                        key="panel-vr"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                          <div className="flex items-center gap-2.5">
                            <span className="w-8 h-8 bg-ekson-cyan/15 text-ekson-cyan flex items-center justify-center">
                              <Radio className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="text-sm font-bold text-white">Instructor Session Monitor</div>
                              <div className="text-[11px] text-white/55">Multi-headset live lab view</div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/15 border border-emerald-400/30 text-[11px] text-emerald-300 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                            Live Lab Sync
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {[
                            { bay: 'Station 01', scenario: '400 kV Live-Line Maintenance', step: 'LOTO Verification', status: 'Passed', tone: 'text-emerald-300' },
                            { bay: 'Station 02', scenario: 'Fire & Blocked-Exit Drill', step: 'Smoke Route Decision', status: 'In Progress', tone: 'text-ekson-cyan' },
                            { bay: 'Station 03', scenario: 'Confined-Space Rescue', step: 'Gas Detection Check', status: 'Fault Injected', tone: 'text-amber-300' },
                            { bay: 'Station 04', scenario: 'Subsea Welding Safety', step: 'Checklist Review', status: 'Ready', tone: 'text-white/60' }
                          ].map((s) => (
                            <div
                              key={s.bay}
                              className="p-3.5 bg-white/[0.04] border border-white/10 flex flex-wrap items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-ekson-cyan bg-ekson-cyan/10 px-2 py-1">
                                  {s.bay}
                                </span>
                                <div>
                                  <div className="text-xs font-bold text-white">{s.scenario}</div>
                                  <div className="text-[11px] text-white/55">{s.step}</div>
                                </div>
                              </div>
                              <span className={`text-[11px] font-bold uppercase tracking-wider ${s.tone}`}>
                                {s.status}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-white/65">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-ekson-cyan" />
                            Standardized instructor rubric scoring
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-ekson-cyan" />
                            Offline &amp; LAN headset mode supported
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'motion' && (
                      <motion.div
                        key="panel-motion"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                          <div className="flex items-center gap-2.5">
                            <span className="w-8 h-8 bg-ekson-cyan/15 text-ekson-cyan flex items-center justify-center">
                              <Activity className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="text-sm font-bold text-white">Actuator &amp; Cueing Telemetry</div>
                              <div className="text-[11px] text-white/55">2DOF / 3DOF electric motion simulator</div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 text-[11px] text-white font-semibold">
                            <Play className="w-3 h-3 text-ekson-cyan" />
                            Debrief Replay Mode
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label: 'Drive Type', val: 'All-Electric' },
                            { label: 'Intensity Preset', val: 'Balanced (2/3)' },
                            { label: 'System Check', val: 'Calibrated' }
                          ].map((stat) => (
                            <div key={stat.label} className="p-3 bg-white/[0.04] border border-white/10">
                              <div className="text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                                {stat.label}
                              </div>
                              <div className="text-xs sm:text-sm font-bold text-white">{stat.val}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 bg-white/[0.03] border border-white/10">
                          <div className="flex justify-between text-[11px] text-white/55 mb-2">
                            <span>Sample Pitch / Roll Motion Profile</span>
                            <span className="text-ekson-cyan">Synced w/ VR &amp; Controls</span>
                          </div>
                          <svg viewBox="0 0 420 110" className="w-full h-24 overflow-visible" aria-hidden="true">
                            <line x1="0" y1="55" x2="420" y2="55" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
                            <motion.path
                              d="M0 55 C 35 18, 70 18, 105 55 S 175 95, 210 50 S 280 12, 315 62 S 385 88, 420 48"
                              fill="none"
                              stroke="#31B0D7"
                              strokeWidth="2.5"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                            />
                            <motion.path
                              d="M0 60 C 40 82, 80 78, 120 52 S 200 28, 240 66 S 320 82, 360 44 S 400 40, 420 56"
                              fill="none"
                              stroke="rgba(255,255,255,0.45)"
                              strokeWidth="1.5"
                              strokeDasharray="3 3"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </svg>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Bottom multi-device strip */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/55">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-ekson-cyan" />
                      Custom-branded to your organization
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5 text-ekson-cyan" />
                      Sample view, tailored to your brand
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tabs.Root>

        {/* Delivery Channels Row */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CHANNELS.map(({ icon: ChIcon, label, desc }, idx) => (
            <Reveal
              key={label}
              delay={idx * 0.06}
              className="flex items-center gap-3.5 p-4 bg-ekson-surface/70 border border-ekson-border"
            >
              <span className="w-9 h-9 shrink-0 bg-white border border-ekson-border text-ekson-blue flex items-center justify-center">
                <ChIcon className="w-4 h-4 stroke-[1.9]" />
              </span>
              <div>
                <div className="text-xs font-bold text-ekson-navy">{label}</div>
                <div className="text-[11px] text-ekson-muted">{desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
