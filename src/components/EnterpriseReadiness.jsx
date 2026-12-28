import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Cpu,
  Globe2,
  KeyRound,
  Languages,
  Layers,
  ShieldCheck,
  WifiOff,
  Wrench
} from 'lucide-react';
import { HoverCard, Reveal } from './MotionPrimitives';

const READINESS_ITEMS = [
  {
    icon: Layers,
    title: 'LMS, SCORM & xAPI Ready',
    desc: 'Export completion data, scores, and assessment logs directly into your existing learning ecosystem.'
  },
  {
    icon: KeyRound,
    title: 'SSO & Role-Based Access',
    desc: 'Built to support SAML/OAuth sign-in, admin permissions, and instructor cohort controls.'
  },
  {
    icon: WifiOff,
    title: 'Cloud or Offline Deployment',
    desc: 'Run securely in the cloud, inside your private network, or offline on dedicated training headsets.'
  },
  {
    icon: Languages,
    title: 'Native Arabic & English',
    desc: 'Full RTL/LTR interface support, bilingual content authoring, and localized assessment flows.'
  },
  {
    icon: Cpu,
    title: 'Hardware-Agnostic Delivery',
    desc: 'Works across standard web browsers, mobile/tablet, Meta Quest, PICO, PC-VR, and motion decks.'
  },
  {
    icon: Wrench,
    title: 'Lifecycle Support & Ownership',
    desc: 'Clear project handover, content updates, and preventive hardware support from one team.'
  }
];

const FIELD_PROOF = [
  {
    icon: Globe2,
    title: 'Official Delegation Visits',
    desc: 'Read documented visits with universities, institutions, and enterprise partners reviewing EKSON systems.',
    to: '/blog',
    cta: 'Read Visit Reports'
  },
  {
    icon: CalendarDays,
    title: 'Live Expos & Activations',
    desc: 'Browse multi-photo galleries from AccessAbilities Expo Dubai, ATM Dubai, Cairo University, and more.',
    to: '/events',
    cta: 'Explore Event Galleries'
  },
  {
    icon: BookOpen,
    title: '16 Applied Case Studies',
    desc: 'Inspect structured Problem / Challenge / Solution breakdowns across Oil & Gas, Healthcare, Construction, and Education.',
    to: '/industries',
    cta: 'View Case Studies'
  }
];

export default function EnterpriseReadiness() {
  return (
    <section className="py-24 bg-white border-b border-ekson-border" id="enterprise-readiness">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <span className="hidden sm:inline-flex w-11 h-11 shrink-0 bg-ekson-navy text-ekson-cyan items-center justify-center mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight">
              Built to Fit Your Existing IT &amp; Operations
            </h2>
          </div>
          <p className="text-sm md:text-base text-ekson-muted max-w-md leading-relaxed">
            No rip-and-replace required—EKSON digital software and simulations plug cleanly into
            modern enterprise security, language, and device workflows.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {READINESS_ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <HoverCard
              key={title}
              delay={(i % 3) * 0.06}
              className="group p-6 bg-ekson-surface/55 border border-ekson-border hover:bg-white hover:border-ekson-blue transition-colors"
            >
              <div className="w-10 h-10 bg-white border border-ekson-border text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-4 h-4 stroke-[1.9]" />
              </div>
              <h3 className="text-base font-bold text-ekson-navy mb-1.5">{title}</h3>
              <p className="text-sm text-ekson-muted leading-relaxed">{desc}</p>
            </HoverCard>
          ))}
        </div>

        {/* Field Proof strip — authentic alternative to fabricated testimonials */}
        <div className="ekson-brand-ribbon bg-ekson-navy text-white p-8 md:p-10">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] mb-1.5">
                See Our Work in the Field
              </h3>
              <p className="text-sm text-white/75 max-w-xl">
                Explore real event deployments, documented delegation visits, and sector case
                studies—or request a live walkthrough tailored to your workflow.
              </p>
            </div>
            <Link
              to="/contact?subject=Pilot%20Walkthrough%20Request"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ekson-cyan hover:text-white transition-colors shrink-0"
            >
              Request a Live Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {FIELD_PROOF.map(({ icon: ProofIcon, title, desc, to, cta }) => (
              <Link
                key={title}
                to={to}
                className="group p-5 bg-white/[0.05] border border-white/15 hover:border-ekson-cyan transition-colors flex flex-col justify-between"
              >
                <div>
                  <ProofIcon className="w-5 h-5 text-ekson-cyan mb-3" />
                  <h4 className="text-base font-bold text-white mb-1.5">{title}</h4>
                  <p className="text-sm text-white/70 leading-relaxed mb-4">{desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-cyan group-hover:text-white transition-colors">
                  {cta}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
