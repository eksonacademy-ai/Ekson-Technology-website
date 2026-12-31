import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  RectangleGoggles,
  Gauge,
  LayoutDashboard,
  Droplets,
  HeartPulse,
  HardHat,
  GraduationCap,
  Briefcase,
  Accessibility,
  Building2,
  BookOpenCheck,
  PanelsTopLeft
} from 'lucide-react';
import { SERVICES, INDUSTRIES, SOLUTIONS } from '../data/eksonData';
import { asset } from '../utils/asset';

const SERVICE_ICONS = {
  'custom-vr': RectangleGoggles,
  'motion-simulators': Gauge,
  'training-platform': LayoutDashboard
};

const INDUSTRY_ICONS = {
  'oil-gas': Droplets,
  healthcare: HeartPulse,
  construction: HardHat,
  education: GraduationCap
};

const SOLUTION_ICONS = {
  'ekson-hub': Briefcase,
  xabilitys: Accessibility,
  spaces: Building2,
  guidesift: BookOpenCheck,
  kubix: PanelsTopLeft
};

function NavDropdown({ label, active, items, allLabel, allTo, pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const openedByHoverAtRef = useRef(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        if (!open) {
          openedByHoverAtRef.current = Date.now();
          setOpen(true);
        }
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => {
          if (open && Date.now() - openedByHoverAtRef.current < 450) return;
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`relative inline-flex items-center gap-1 text-sm font-semibold tracking-tight py-2 cursor-pointer transition-colors whitespace-nowrap ${
          active ? 'text-ekson-blue' : 'text-ekson-navy hover:text-ekson-blue'
        }`}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
        {active && (
          <motion.span
            layoutId="nav-active-line"
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-ekson-cyan"
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="menu"
            className="absolute top-full left-0 pt-2 w-[310px]"
          >
            <div className="bg-white border border-ekson-border shadow-[0_20px_48px_rgba(24,59,72,0.14)] p-2">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={`group flex items-center justify-between gap-3 px-3 py-2.5 transition-colors ${
                      pathname === item.to
                        ? 'bg-ekson-surface text-ekson-blue'
                        : 'hover:bg-ekson-surface text-ekson-navy'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {Icon && (
                        <div className="w-8 h-8 shrink-0 bg-ekson-surface group-hover:bg-ekson-navy group-hover:text-ekson-cyan text-ekson-blue flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4 stroke-[1.8]" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold leading-snug truncate">{item.title}</div>
                        <div className="text-[11px] font-medium text-ekson-muted truncate">{item.desc}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ekson-muted shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                );
              })}
              <div className="my-1.5 border-t border-ekson-border" />
              <Link
                to={allTo}
                role="menuitem"
                className="flex items-center justify-between px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-ekson-blue hover:bg-ekson-surface transition-colors"
              >
                <span>{allLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `relative text-sm font-semibold tracking-tight transition-colors whitespace-nowrap py-2 ${
      isActive ? 'text-ekson-blue' : 'text-ekson-navy hover:text-ekson-blue'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-ekson-border shadow-[0_6px_24px_rgba(24,59,72,0.06)]'
          : 'bg-white border-b border-ekson-border/80'
      }`}
    >
      <motion.div
        className="h-[2.5px] w-full bg-ekson-cyan origin-left"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 h-[74px] flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0 flex items-center" aria-label="EKSON Technology Home">
          <img
            src={asset('assets/ekson/ekson-logo-web.png')}
            alt="EKSON Technology"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary Navigation">
          <NavLink to="/" end className={navClass}>
            {({ isActive }) => (
              <>
                Home
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-ekson-cyan"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/about" className={navClass}>
            {({ isActive }) => (
              <>
                About
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-ekson-cyan"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavDropdown
            label="Services"
            active={pathname.startsWith('/services')}
            pathname={pathname}
            allLabel="View All Services"
            allTo="/services"
            items={SERVICES.map((s) => ({
              to: `/services/${s.slug}`,
              title: s.shortTitle,
              desc: s.shortDesc,
              icon: SERVICE_ICONS[s.slug]
            }))}
          />

          <NavDropdown
            label="Use Cases"
            active={pathname.startsWith('/industries')}
            pathname={pathname}
            allLabel="View All Use Cases"
            allTo="/industries"
            items={INDUSTRIES.map((i) => ({
              to: `/industries/${i.slug}`,
              title: i.shortTitle,
              desc: i.shortDesc,
              icon: INDUSTRY_ICONS[i.slug]
            }))}
          />

          <NavDropdown
            label="Solutions"
            active={pathname.startsWith('/solutions')}
            pathname={pathname}
            allLabel="View All Solutions"
            allTo="/solutions"
            items={SOLUTIONS.map((s) => ({
              to: `/solutions/${s.slug}`,
              title: s.name,
              desc: s.shortDesc,
              icon: SOLUTION_ICONS[s.slug]
            }))}
          />

          {[
            { to: '/events', label: 'Events' },
            { to: '/blog', label: 'Blog' },
            { to: '/contact', label: 'Contact' }
          ].map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-ekson-cyan"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 bg-ekson-navy text-white text-xs font-bold uppercase tracking-widest px-5 py-3 hover:bg-ekson-blue transition-colors whitespace-nowrap"
          >
            Get in Touch
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-ekson-border text-ekson-navy hover:bg-ekson-surface transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-ekson-border max-h-[80vh] overflow-y-auto"
          >
            <div className="px-6 py-5 flex flex-col gap-3">
              <Link to="/" className="text-sm font-bold text-ekson-navy py-1">
                Home
              </Link>
              <Link to="/about" className="text-sm font-bold text-ekson-navy py-1">
                About Us
              </Link>

              <div className="border-t border-ekson-border pt-3">
                <Link
                  to="/services"
                  className="text-xs font-bold uppercase tracking-widest text-ekson-blue block mb-2"
                >
                  Services
                </Link>
                <div className="grid grid-cols-1 gap-1.5">
                  {SERVICES.map((s) => {
                    const Icon = SERVICE_ICONS[s.slug];
                    return (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="flex items-center gap-2 text-xs font-semibold text-ekson-navy py-2 px-2.5 bg-ekson-surface hover:text-ekson-blue"
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 text-ekson-blue" />}
                        {s.shortTitle}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-ekson-border pt-3">
                <Link
                  to="/industries"
                  className="text-xs font-bold uppercase tracking-widest text-ekson-blue block mb-2"
                >
                  Use Cases
                </Link>
                <div className="grid grid-cols-2 gap-1.5">
                  {INDUSTRIES.map((i) => {
                    const Icon = INDUSTRY_ICONS[i.slug];
                    return (
                      <Link
                        key={i.slug}
                        to={`/industries/${i.slug}`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-ekson-navy py-2 px-2.5 bg-ekson-surface hover:text-ekson-blue"
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 text-ekson-blue shrink-0" />}
                        <span className="truncate">{i.shortTitle}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-y border-ekson-border py-3">
                <Link
                  to="/solutions"
                  className="text-xs font-bold uppercase tracking-widest text-ekson-blue block mb-2"
                >
                  Solutions
                </Link>
                <div className="grid grid-cols-2 gap-1.5">
                  {SOLUTIONS.map((sol) => {
                    const Icon = SOLUTION_ICONS[sol.slug];
                    return (
                      <Link
                        key={sol.slug}
                        to={`/solutions/${sol.slug}`}
                        className="flex items-center gap-1.5 text-xs font-semibold text-ekson-navy py-2 px-2.5 bg-ekson-surface hover:text-ekson-blue"
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 text-ekson-blue shrink-0" />}
                        <span className="truncate">{sol.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <Link to="/events" className="text-sm font-bold text-ekson-navy py-1">
                Events
              </Link>
              <Link to="/blog" className="text-sm font-bold text-ekson-navy py-1">
                Blog &amp; Insights
              </Link>
              <Link to="/contact" className="text-sm font-bold text-ekson-navy py-1">
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
