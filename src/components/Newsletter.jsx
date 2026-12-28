import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import MagneticButton from './MagneticButton';
import { FORMS_CONFIG } from '../data/eksonData';

const TOPICS = ['All Updates', 'VR & Simulators', 'Events & Visits', 'Customized Solutions'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STORAGE_KEY = 'ekson_newsletter_subscribers';

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Newsletter() {
  const [topic, setTopic] = useState('All Updates');
  const [email, setEmail] = useState('');
  const [mailtoUrl, setMailtoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!EMAIL_RE.test(cleaned)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setMailtoUrl(null);

    try {
      if (FORMS_CONFIG.newsletterEndpoint) {
        const res = await fetch(FORMS_CONFIG.newsletterEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: cleaned, topic })
        });
        if (!res.ok) {
          throw new Error(`Could not subscribe right now (${res.status}).`);
        }
        toast.success('Subscribed to EKSON News.');
        setEmail('');
      } else {
        const list = readStored();
        const exists = list.some((item) => item.email === cleaned);
        if (!exists) {
          list.push({ email: cleaned, topic, subscribedAt: new Date().toISOString() });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        }
        const subject = encodeURIComponent(`EKSON News Subscription — ${topic}`);
        const body = encodeURIComponent(`Please add ${cleaned} to EKSON News (${topic}).`);
        const url = `mailto:info@eksontech.com?subject=${subject}&body=${body}`;
        setMailtoUrl(url);
        toast.success(
          exists
            ? 'Already saved in this browser — confirm by email below.'
            : 'Saved! Click Email to Confirm to send to info@eksontech.com.'
        );
        if (!exists) setEmail('');
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-ekson-surface border-t border-ekson-border" id="newsletter">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="ekson-brand-ribbon bg-ekson-navy text-white p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="relative z-10 lg:col-span-6">
              <div className="flex items-start gap-4 mb-3">
                <span className="hidden sm:inline-flex w-11 h-11 shrink-0 bg-ekson-cyan/15 border border-ekson-cyan/40 text-ekson-cyan items-center justify-center mt-0.5">
                  <Mail className="w-5 h-5 stroke-[1.8]" />
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-tight">
                  Subscribe to EKSON News
                </h2>
              </div>
              <p className="text-sm md:text-base text-white/75 max-w-lg leading-relaxed">
                Simulation launches, official visits, and event invitations delivered directly to your
                inbox.
              </p>
            </div>

          <form onSubmit={handleSubmit} className="relative z-10 lg:col-span-6 space-y-4" noValidate>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Newsletter topics">
              {TOPICS.map((t) => {
                const active = topic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer border ${
                      active
                        ? 'text-ekson-ink border-ekson-cyan'
                        : 'bg-transparent border-white/25 text-white/80 hover:border-white/60'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nl-topic-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-ekson-cyan"
                      />
                    )}
                    <span className="relative z-10">{t}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your work or personal email"
                autoComplete="email"
                className="flex-1 bg-white text-ekson-ink placeholder:text-ekson-muted px-4 py-3.5 text-sm font-medium focus:outline-2 focus:outline-ekson-cyan"
              />
              <MagneticButton strength={0.18}>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading ? 'Saving...' : 'Subscribe'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </MagneticButton>
            </div>

            {mailtoUrl && (
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline text-ekson-cyan hover:text-white"
              >
                <Mail className="w-3.5 h-3.5" />
                Email info@eksontech.com to Confirm
              </a>
            )}
          </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
