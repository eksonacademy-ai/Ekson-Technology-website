import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { SOLUTIONS } from '../data/eksonData';
import { asset } from '../utils/asset';

export default function Footer() {
  return (
    <footer className="bg-ekson-ink text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="inline-flex bg-white px-3.5 py-2.5 mb-5">
              <img
                src={asset('assets/ekson/ekson-logo-web.png')}
                alt="EKSON Technology"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">
              Technology arm of Almotahida Group. Delivering custom VR solutions, motion simulators,
              and training platforms across MENA and the United States.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Pages
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services &amp; Simulators
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Customized Solutions
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Customized Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {SOLUTIONS.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    to={`/solutions/${sol.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {sol.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-cyan mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-ekson-cyan shrink-0" />
                <a href="tel:+201015614440" className="hover:text-white transition-colors">
                  +20 101 561 4440
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ekson-cyan shrink-0" />
                <a href="mailto:info@ekson.co" className="hover:text-white transition-colors">
                  info@ekson.co
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ekson-cyan shrink-0 mt-0.5" />
                <span>Mokattam, Cairo, Egypt</span>
              </li>
              <li className="pt-2 flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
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

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
          <span>&copy; {new Date().getFullYear()} EKSON Technology. All rights reserved. Founded 2018.</span>
          <span>Innovation Builds Tomorrow</span>
        </div>
      </div>
    </footer>
  );
}
