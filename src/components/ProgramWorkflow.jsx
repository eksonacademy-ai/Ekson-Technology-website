import { BarChart3, Code2, Compass, Rocket } from 'lucide-react';
import { HoverCard, Reveal } from './MotionPrimitives';

const STEPS = [
  {
    num: '01',
    icon: Compass,
    title: 'Scope & Map',
    desc: 'We audit your workflows, SOPs, or business goals and recommend the fastest format—web app, digital tool, VR module, or motion rig.'
  },
  {
    num: '02',
    icon: Code2,
    title: 'Build & Integrate',
    desc: 'In-house software engineers, 3D artists, and hardware specialists craft bilingual (EN/AR) solutions tailored to your exact brand.'
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Deploy Across Devices',
    desc: 'Launch smoothly via browser links, existing LMS/SSO systems, standalone headsets, or commissioned on-site simulators.'
  },
  {
    num: '04',
    icon: BarChart3,
    title: 'Measure & Scale',
    desc: 'Track completion, checklists, reaction times, and readiness across branches—then expand modules as your operations grow.'
  }
];

export default function ProgramWorkflow() {
  return (
    <section className="py-24 bg-ekson-surface border-b border-ekson-border" id="how-it-works">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight max-w-xl">
            How a Program Goes From Idea to Rollout
          </h2>
          <p className="text-sm md:text-base text-ekson-muted max-w-md leading-relaxed">
            One accountable engineering team handles scoping, design, software or hardware build,
            deployment, and ongoing iteration.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ num, icon: Icon, title, desc }, i) => (
            <HoverCard
              key={num}
              delay={i * 0.08}
              className="group relative bg-white border border-ekson-border border-t-2 border-t-ekson-cyan p-7 flex flex-col hover:border-ekson-blue transition-colors"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="w-11 h-11 bg-ekson-surface border border-ekson-border text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </span>
                <span className="text-2xl font-bold tracking-tight text-ekson-border group-hover:text-ekson-cyan transition-colors">
                  {num}
                </span>
              </div>
              <h3 className="text-lg font-bold text-ekson-navy tracking-tight mb-2">{title}</h3>
              <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
