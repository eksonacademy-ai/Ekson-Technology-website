import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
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
  const [status, setStatus] = useState(null); // { ok, message, mailtoUrl }
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!EMAIL_RE.test(cleaned)) {
      setStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      if (FORMS_CONFIG.newsletterEndpoint) {
        const res = await fetch(FORMS_CONFIG.newsletterEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: cleaned, topic })
        });
        if (!res.ok) {
          throw new Error(`Could not subscribe right now (${res.status}). Please try again.`);
        }
        setStatus({ ok: true, message: 'Welcome to EKSON News! You are now subscribed.' });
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
        const mailtoUrl = `mailto:info@ekson.co?subject=${subject}&body=${body}`;
        setStatus({
          ok: true,
          message: exists
            ? 'Your email is already saved in this browser. Click below to email EKSON directly.'
            : 'Saved locally! Click below to confirm your subscription by email with EKSON.',
          mailtoUrl
        });
        if (!exists) setEmail('');
      }
    } catch (err) {
      setStatus({ ok: false, message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-ekson-surface border-t border-ekson-border" id="newsletter">
      <div className="mx-auto max-w-7xl px-6">
        <div
          data-gsap="fade-up"
          className="ekson-brand-ribbon bg-ekson-navy text-white p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="relative z-10 lg:col-span-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan block mb-3">
              Easy-to-Use Subscription
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-3">
              Subscribe to EKSON News
            </h2>
            <p className="text-sm md:text-base text-white/70 max-w-lg leading-relaxed">
              Immersive training insights, simulator launches, official delegation visits, and event
              invitations—delivered directly to your inbox.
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
                    className={`relative px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors cursor-pointer border ${
                      active
                        ? 'bg-ekson-cyan border-ekson-cyan text-ekson-ink'
                        : 'bg-transparent border-white/20 text-white/80 hover:border-white/50'
                    }`}
                  >
                    {t}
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
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-ekson-cyan text-ekson-ink px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? 'Saving...' : 'Subscribe'}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`flex flex-wrap items-center gap-2 text-xs font-semibold ${
                  status.ok ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {status.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{status.message}</span>
                {status.mailtoUrl && (
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-1 underline text-ekson-cyan hover:text-white ml-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email to Confirm
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
