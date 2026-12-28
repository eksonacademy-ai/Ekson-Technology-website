import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, Play } from 'lucide-react';
import { SERVICES, INDUSTRIES, SOLUTIONS } from '../data/eksonData';
import { asset } from '../utils/asset';

export default function Footer({ onReplayIntro }) {
  return (
    <footer className="ekson-brand-ribbon bg-ekson-navy text-white border-t border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column: Transparent Cyan EKSON Logo matching Brand Identity dark card */}
          <div className="lg:col-span-2 pr-4">
            <Link to="/" className="inline-flex mb-5" aria-label="EKSON Technology Home">
              <img
                src={asset('assets/ekson/ekson-logo-dark.png')}
                alt="EKSON Technology"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <div className="w-10 h-[1px] bg-ekson-cyan mb-5" aria-hidden="true" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Technology arm of Almotahida Group. Building digital training platforms, AI workflows,
              custom VR simulations, and electric motion simulators across MENA and the United States.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Company &amp; Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/78">
              <li>
                <Link to="/about" className="hover:text-ekson-cyan transition-colors">
                  About Us
                </Link>
              </li>
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="hover:text-ekson-cyan transition-colors"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="hover:text-ekson-cyan transition-colors">
                  Customized Solutions
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-ekson-cyan transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-ekson-cyan transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-ekson-cyan transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Industries
            </h4>
            <ul className="space-y-2.5 text-sm text-white/78">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="hover:text-ekson-cyan transition-colors"
                  >
                    {ind.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-white/78">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-ekson-cyan shrink-0" />
                <a href="tel:+201015614440" className="hover:text-white transition-colors">
                  +20 101 561 4440
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ekson-cyan shrink-0" />
                <a href="mailto:info@eksontech.com" className="hover:text-white transition-colors">
                  info@eksontech.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                <span>Mokattam, Cairo, Egypt</span>
              </li>
              <li className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider">
                <a
                  href="https://www.linkedin.com/company/eksonme/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ekson-cyan transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.facebook.com/ekson.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ekson-cyan transition-colors"
                >
                  Facebook <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-brand quick links row */}
        <div className="py-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
            Powered by EKSON:
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/75">
            {SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                className="hover:text-ekson-cyan transition-colors"
              >
                {sol.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <span>&copy; 2026 EKSON Technology. All rights reserved. Founded 2018.</span>
          <div className="flex flex-wrap items-center gap-5">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ekson-cyan hover:text-white transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Replay Intro</span>
              </button>
            )}
            <span className="tracking-[0.14em] uppercase">Innovation Builds Tomorrow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
