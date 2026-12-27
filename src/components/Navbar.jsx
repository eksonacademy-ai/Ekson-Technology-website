import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SOLUTIONS } from '../data/eksonData';
import { asset } from '../utils/asset';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const openedByHoverAtRef = useRef(0);
  const { pathname, key: locationKey } = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [locationKey]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navClass = ({ isActive }) =>
    `text-sm font-semibold tracking-tight transition-colors whitespace-nowrap py-2 ${
      isActive ? 'text-ekson-blue' : 'text-ekson-ink hover:text-ekson-blue'
    }`;

  const isSolutionsActive = pathname.startsWith('/solutions');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-ekson-border'
          : 'bg-white border-b border-ekson-border/70'
      }`}
    >
      {/* Razor-thin scroll progress bar */}
      <motion.div
        className="h-[2px] w-full bg-ekson-cyan origin-left"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 h-[74px] flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0 flex items-center" aria-label="EKSON Technology Home">
          <img
            src={asset('assets/ekson/ekson-logo-web.png')}
            alt="EKSON Technology"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navClass}>
            Services
          </NavLink>

          {/* Customized Solutions Submenu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => {
              if (!dropdownOpen) {
                openedByHoverAtRef.current = Date.now();
                setDropdownOpen(true);
              }
            }}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                if (dropdownOpen && Date.now() - openedByHoverAtRef.current < 450) {
                  return;
                }
                setDropdownOpen((v) => !v);
              }}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold tracking-tight py-2 cursor-pointer transition-colors whitespace-nowrap ${
                isSolutionsActive ? 'text-ekson-blue' : 'text-ekson-ink hover:text-ekson-blue'
              }`}
            >
              Customized Solutions
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  role="menu"
                  className="absolute top-full left-0 pt-2 w-[300px]"
                >
                  <div className="bg-white border border-ekson-border shadow-[0_18px_40px_rgba(9,24,31,0.12)] p-2">
                    {SOLUTIONS.map((sol) => (
                      <Link
                        key={sol.slug}
                        to={`/solutions/${sol.slug}`}
                        role="menuitem"
                        className={`group flex items-center justify-between px-3 py-2.5 transition-colors ${
                          pathname === `/solutions/${sol.slug}`
                            ? 'bg-ekson-surface text-ekson-blue'
                            : 'hover:bg-ekson-surface text-ekson-ink'
                        }`}
                      >
                        <div>
                          <div className="text-[13px] font-bold leading-snug">{sol.name}</div>
                          <div className="text-[11px] font-medium text-ekson-muted">
                            {sol.shortDesc}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-ekson-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                    <div className="my-1.5 border-t border-ekson-border" />
                    <Link
                      to="/solutions"
                      role="menuitem"
                      className="flex items-center justify-between px-3 py-2 text-[12px] font-bold uppercase tracking-wider text-ekson-blue hover:bg-ekson-surface transition-colors"
                    >
                      <span>View All Solutions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/events" className={navClass}>
            Events
          </NavLink>
          <NavLink to="/blog" className={navClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 bg-ekson-ink text-white text-xs font-bold uppercase tracking-widest px-5 py-3 hover:bg-ekson-blue transition-colors"
          >
            Get in Touch
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-ekson-border text-ekson-ink hover:bg-ekson-surface transition-colors"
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
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-t border-ekson-border"
          >
            <div data-lenis-prevent className="max-h-[calc(100dvh-76px)] overflow-y-auto">
            <div className="px-6 py-5 flex flex-col gap-3">
              <Link to="/" className="text-sm font-bold text-ekson-ink py-1.5">
                Home
              </Link>
              <Link to="/services" className="text-sm font-bold text-ekson-ink py-1.5">
                Services &amp; Motion Simulators
              </Link>
              <div className="border-y border-ekson-border py-3 my-1">
                <Link
                  to="/solutions"
                  className="text-xs font-bold uppercase tracking-widest text-ekson-blue block mb-2.5"
                >
                  Customized Solutions
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  {SOLUTIONS.map((sol) => (
                    <Link
                      key={sol.slug}
                      to={`/solutions/${sol.slug}`}
                      className="text-xs font-semibold text-ekson-ink py-1.5 px-2.5 bg-ekson-surface hover:text-ekson-blue"
                    >
                      {sol.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/events" className="text-sm font-bold text-ekson-ink py-1.5">
                Events
              </Link>
              <Link to="/blog" className="text-sm font-bold text-ekson-ink py-1.5">
                Blog &amp; Insights
              </Link>
              <Link to="/contact" className="text-sm font-bold text-ekson-ink py-1.5">
                Contact
              </Link>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
