import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, HelpCircle, Plus } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All Questions' },
  { id: 'digital', label: 'Digital & Web' },
  { id: 'immersive', label: 'VR & Simulators' },
  { id: 'delivery', label: 'Rollout & Pricing' }
];

const FAQS = [
  {
    id: 'need-headsets',
    category: 'digital',
    q: 'Do we need VR headsets to work with EKSON Technology?',
    a: 'No. Many of our deployments run entirely in a standard web browser, desktop app, tablet, or mobile device, including custom training portals, interactive SOPs, AI assistants, WebXR 3D walkthroughs, and analytics dashboards. Headsets and motion simulators are added only when physical immersion strengthens the outcome.'
  },
  {
    id: 'digital-without-vr',
    category: 'digital',
    q: 'What digital solutions do you build beyond VR simulations?',
    a: 'We design and engineer custom Digital Learning Platforms, interactive knowledge and SOP filtering tools (such as GuideSift), AI-powered guidance and accessibility avatars (such as the Xabilitys AI Sign Avatar), 3D web/WebXR spaces, and cohort reporting portals connected to your workflows.'
  },
  {
    id: 'lms-sso',
    category: 'digital',
    q: 'Can EKSON integrate with our existing LMS, SSO, or internal tools?',
    a: 'Yes. Our platforms are built for enterprise integration, supporting SCORM/xAPI exports, API connections, role-based access control, and SSO/SAML sign-in so teams can keep their existing systems and avoid disconnected spreadsheets.'
  },
  {
    id: 'languages',
    category: 'digital',
    q: 'Do your platforms and simulations support Arabic and English?',
    a: 'Our platforms natively support English and Arabic, including right-to-left layouts, localized menus, voiceovers, checklists, and reporting dashboards.'
  },
  {
    id: 'ready-vs-custom',
    category: 'immersive',
    q: 'Should we choose one of your ready-made solutions or custom development?',
    a: 'If your goal matches one of our existing products (EKSON Hub for career exploration, Xabilitys for inclusive XR and sign language AI, EKSON Spaces for 1:1 property WebXR/VR, GuideSift for guided SOPs, or Kubix for interactive events), we can customize and launch it faster. For unique procedures, proprietary equipment, or specialized workflows, our studio builds custom software and 3D twins from scratch.'
  },
  {
    id: 'simulator-space',
    category: 'immersive',
    q: 'What space, power, and maintenance do electric motion simulators require?',
    a: 'All EKSON 2DOF, 3DOF tripod, cockpit, and multi-crew motion simulators use clean electromechanical servo actuators with no hydraulic oil, pumps, or hoses. Footprint and power specs depend on the selected model, and our team handles commissioning, safety interlock checks, operator training, and preventive support.'
  },
  {
    id: 'timeline',
    category: 'delivery',
    q: 'How long does it take to launch a pilot or full program?',
    a: 'Timelines depend on scope and format. Customized web portals, SOP workflows, and branded solutions can be piloted much faster than custom 1:1 CAD-to-VR environments or fabricated motion simulators. On your discovery call we share a clear phased schedule, starting with a focused pilot before scaling multi-site.'
  },
  {
    id: 'pricing-demo',
    category: 'delivery',
    q: 'How is pricing structured, and what happens on the discovery call?',
    a: 'Our pricing is transparent and depends on the chosen track (platform customization, custom digital or VR development, or electric motion simulator supply) with no hidden licensing surprises. During a 30-minute call we review your training goals, show relevant digital or VR demos, recommend the simplest right-fit format, and outline a realistic pilot scope and budget range.'
  }
];

export default function FaqSection({ compact = false, id = 'faq' }) {
  const [category, setCategory] = useState('all');
  const [openId, setOpenId] = useState(FAQS[0].id);

  const visible = compact
    ? FAQS.slice(0, 5)
    : category === 'all'
    ? FAQS
    : FAQS.filter((item) => item.category === category);

  return (
    <section
      className="py-24 bg-ekson-surface border-t border-ekson-border scroll-mt-20"
      id={id}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="w-11 h-11 bg-white border border-ekson-border text-ekson-blue flex items-center justify-center mb-5">
              <HelpCircle className="w-5 h-5 stroke-[1.8]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] text-ekson-navy leading-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm md:text-base text-ekson-muted leading-relaxed mb-7">
              Straight answers on digital web solutions, VR headsets, LMS integration, bilingual
              support, hardware specs, and pilot timelines.
            </p>
            <Link
              to="/contact?subject=Question%20About%20EKSON%20Solutions"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ekson-navy hover:text-ekson-blue transition-colors"
            >
              Ask Our Engineering Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          {/* Right accordion */}
          <div className="lg:col-span-8">
            {!compact && (
              <div
                className="flex flex-wrap gap-2 mb-7"
                role="tablist"
                aria-label="Filter frequently asked questions"
              >
                {FAQ_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setCategory(cat.id);
                        const first =
                          cat.id === 'all' ? FAQS[0] : FAQS.find((f) => f.category === cat.id);
                        if (first) setOpenId(first.id);
                      }}
                      className={`relative px-4 py-2 text-xs font-bold tracking-wide border transition-colors cursor-pointer ${
                        active
                          ? 'text-white border-ekson-navy bg-ekson-navy'
                          : 'bg-white text-ekson-navy border-ekson-border hover:border-ekson-blue'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="bg-white border border-ekson-border divide-y divide-ekson-border">
              {visible.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-ekson-surface/40 transition-colors"
                    >
                      <span className="text-base font-bold text-ekson-navy leading-snug">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 shrink-0 flex items-center justify-center border transition-all duration-250 ${
                          isOpen
                            ? 'bg-ekson-navy text-ekson-cyan border-ekson-navy rotate-45'
                            : 'bg-ekson-surface text-ekson-navy border-ekson-border'
                        }`}
                      >
                        <Plus className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 pt-1 text-sm md:text-[15px] text-ekson-muted leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
