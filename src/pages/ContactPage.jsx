import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Newsletter from '../components/Newsletter';
import { FORMS_CONFIG } from '../data/eksonData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: searchParams.get('subject') || '',
    message: ''
  });
  const [status, setStatus] = useState(null); // { ok, message, mailtoUrl }
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const buildMailto = () => {
    const subj = encodeURIComponent(form.subject || 'EKSON Technology Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:info@ekson.co?subject=${subj}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: info@ekson.co\nSubject: ${form.subject || 'EKSON Technology Inquiry'}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !EMAIL_RE.test(form.email.trim()) || !form.message.trim()) {
      setStatus({
        ok: false,
        message: 'Please provide your name, a valid email address, and your message.'
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      if (FORMS_CONFIG.contactEndpoint) {
        const res = await fetch(FORMS_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form)
        });
        if (!res.ok) {
          throw new Error(`Could not send message (${res.status}). Please email info@ekson.co.`);
        }
        setStatus({
          ok: true,
          message: 'Thank you for reaching out. The EKSON Technology team will respond shortly.'
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        const mailtoUrl = buildMailto();
        setStatus({
          ok: true,
          message:
            'Your email draft to info@ekson.co is ready! Click "Open Email App" below or copy the message.',
          mailtoUrl
        });
        window.location.href = mailtoUrl;
      }
    } catch (err) {
      setStatus({ ok: false, message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <section className="bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
            <Link to="/" className="hover:text-ekson-blue">
              Home
            </Link>
            <span>/</span>
            <span className="text-ekson-ink">Contact</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-4">
            Let’s Build a Smarter, Safer Tomorrow
          </h1>
          <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
            Share your training objectives, high-risk scenario, motion simulator specification, or
            brand partnership inquiry with the EKSON Technology team.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-5 border border-ekson-border bg-ekson-surface divide-y divide-ekson-border">
            {[
              { icon: Phone, label: 'Phone', val: '+20 101 561 4440', href: 'tel:+201015614440' },
              { icon: Mail, label: 'Email', val: 'info@ekson.co', href: 'mailto:info@ekson.co' },
              {
                icon: Globe,
                label: 'Website',
                val: 'ekson.co / eksontech.com',
                href: 'https://eksontech.com',
                ext: true
              },
              { icon: MapPin, label: 'Head Office', val: 'Mokattam, Cairo, Egypt' },
              { icon: Clock, label: 'Working Hours', val: 'Sunday – Thursday: 9:00 AM – 6:00 PM' }
            ].map(({ icon: Icon, label, val, href, ext }) => (
              <div key={label} className="p-6 flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 border border-ekson-border bg-white flex items-center justify-center text-ekson-blue">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-ekson-muted mb-1">
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={ext ? '_blank' : undefined}
                      rel={ext ? 'noopener noreferrer' : undefined}
                      className="text-sm font-bold text-ekson-ink hover:text-ekson-blue transition-colors"
                    >
                      {val}
                    </a>
                  ) : (
                    <div className="text-sm font-bold text-ekson-ink">{val}</div>
                  )}
                </div>
              </div>
            ))}
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 border border-ekson-border p-8 md:p-10 space-y-5 bg-white"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold uppercase tracking-widest text-ekson-ink mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-ink focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-widest text-ekson-ink mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-ink focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[11px] font-bold uppercase tracking-widest text-ekson-ink mb-2"
              >
                Project or Service Interest
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                placeholder="Custom VR, Motion Simulator, Platform, or Customized Solution"
                className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-ink focus:bg-white focus:outline-2 focus:outline-ekson-blue"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-bold uppercase tracking-widest text-ekson-ink mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell us about your team, high-risk training scenario, or hardware specs..."
                className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-ink focus:bg-white focus:outline-2 focus:outline-ekson-blue"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-ekson-ink text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? 'Preparing...' : 'Send Inquiry'}
                <Send className="w-3.5 h-3.5" />
              </motion.button>

              {status?.mailtoUrl && (
                <>
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-1.5 border border-ekson-blue text-ekson-blue px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-ekson-blue hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 border border-ekson-border text-ekson-ink px-4 py-3 text-xs font-bold uppercase tracking-wider hover:border-ekson-ink cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Copied!' : 'Copy Message'}
                  </button>
                </>
              )}
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 text-xs font-semibold ${
                  status.ok ? 'text-ekson-blue' : 'text-rose-600'
                }`}
              >
                {status.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
