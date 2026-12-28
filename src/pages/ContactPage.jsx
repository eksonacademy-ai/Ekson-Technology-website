import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Phone, Mail, Globe, MapPin, Clock, Send, Copy, MessageSquare, CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Reveal } from '../components/MotionPrimitives';
import MagneticButton from '../components/MagneticButton';
import FaqSection from '../components/FaqSection';
import Newsletter from '../components/Newsletter';
import { FORMS_CONFIG } from '../data/eksonData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT_EMAIL = 'info@eksontech.com';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: searchParams.get('subject') || '',
    message: ''
  });
  const [mailtoUrl, setMailtoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const buildMailto = () => {
    const subj = encodeURIComponent(form.subject || 'EKSON Technology Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subj}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${form.subject || 'EKSON Technology Inquiry'}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`
      );
      toast.success('Message copied to clipboard.');
    } catch {
      toast.error('Could not copy automatically — please select and copy the text.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !EMAIL_RE.test(form.email.trim()) || !form.message.trim()) {
      toast.error('Please enter your name, a valid email address, and your message.');
      return;
    }

    setLoading(true);
    setMailtoUrl(null);

    try {
      if (FORMS_CONFIG.contactEndpoint) {
        const res = await fetch(FORMS_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form)
        });
        if (!res.ok) {
          throw new Error(`Could not send message (${res.status}). Email ${CONTACT_EMAIL} directly.`);
        }
        toast.success('Inquiry sent! The EKSON team will respond shortly.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        const url = buildMailto();
        setMailtoUrl(url);
        toast.success(`Email draft to ${CONTACT_EMAIL} is ready.`);
        window.location.href = url;
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div>
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">Contact</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 mb-4"
            >
              <span className="hidden sm:inline-flex w-12 h-12 shrink-0 bg-ekson-navy text-ekson-cyan items-center justify-center mt-1">
                <MessageSquare className="w-6 h-6 stroke-[1.8]" />
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy">
                Let’s Build a Smarter, Safer Tomorrow
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed"
            >
              Share your training objectives, hazard scenario, simulator requirement, or partnership
              inquiry directly with our engineering team.
            </motion.p>
          </div>
        </section>

        <section className="py-22 bg-white">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal direction="right" className="lg:col-span-5">
              <aside className="divide-y divide-ekson-border border-y border-ekson-border">
                {[
                  { icon: Phone, label: 'Phone', val: '+20 101 561 4440', href: 'tel:+201015614440' },
                  { icon: Mail, label: 'Email', val: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
                  {
                    icon: Globe,
                    label: 'Website',
                    val: 'eksontech.com',
                    href: 'https://eksontech.com',
                    ext: true
                  },
                  { icon: MapPin, label: 'Head Office', val: 'Mokattam, Cairo, Egypt' },
                  { icon: Clock, label: 'Working Hours', val: 'Sunday – Thursday: 9:00 AM – 6:00 PM' }
                ].map(({ icon: Icon, label, val, href, ext }) => (
                  <div key={label} className="py-6 flex items-start gap-4 group">
                    <div className="w-10 h-10 shrink-0 bg-ekson-surface border border-ekson-border flex items-center justify-center text-ekson-blue group-hover:bg-ekson-navy group-hover:text-ekson-cyan group-hover:border-ekson-navy transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ekson-muted mb-1">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target={ext ? '_blank' : undefined}
                          rel={ext ? 'noopener noreferrer' : undefined}
                          className="text-sm font-bold text-ekson-navy hover:text-ekson-blue transition-colors"
                        >
                          {val}
                        </a>
                      ) : (
                        <div className="text-sm font-bold text-ekson-navy">{val}</div>
                      )}
                    </div>
                  </div>
                ))}
              </aside>

              <div className="mt-8 p-6 bg-ekson-surface border border-ekson-border">
                <h2 className="text-sm font-bold text-ekson-navy mb-3.5">
                  What happens on your 30-minute call
                </h2>
                <ul className="space-y-2.5 text-sm text-ekson-muted">
                  {[
                    'Review your training, SOP, or digital workflow goals',
                    'Walk through relevant web, digital, VR, or simulator demos',
                    'Outline a phased pilot scope, timeline, and budget range'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-ekson-blue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-ekson-border p-8 md:p-10 space-y-5 bg-white"
              >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-bold uppercase tracking-widest text-ekson-navy mb-2"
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
                    className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-navy focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-bold uppercase tracking-widest text-ekson-navy mb-2"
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
                    className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-navy focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-bold uppercase tracking-widest text-ekson-navy mb-2"
                >
                  Project or Service Interest
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Custom VR, Motion Simulator, Platform, or Customized Solution"
                  className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-navy focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-bold uppercase tracking-widest text-ekson-navy mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about your team, training scenario, or hardware specs..."
                  className="w-full border border-ekson-border bg-ekson-surface px-4 py-3 text-sm text-ekson-navy focus:bg-white focus:outline-2 focus:outline-ekson-blue"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 bg-ekson-navy text-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-ekson-blue transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {loading ? 'Preparing...' : 'Send Inquiry'}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </MagneticButton>

                {mailtoUrl && (
                  <>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 border border-ekson-blue text-ekson-blue px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-ekson-blue hover:text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 border border-ekson-border text-ekson-navy px-4 py-3 text-xs font-bold uppercase tracking-wider hover:border-ekson-navy cursor-pointer transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy Message
                    </button>
                  </>
                )}
              </div>
              </form>
            </Reveal>
          </div>
        </section>

        <FaqSection compact id="contact-faq" />
        <Newsletter />
      </div>
    </PageTransition>
  );
}
