import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import SolutionsPage from './pages/SolutionsPage';
import SolutionDetailPage from './pages/SolutionDetailPage';
import EventsPage from './pages/EventsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const location = useLocation();
  const lenisRef = useRef(null);

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Update document title on route change
  useEffect(() => {
    const titles = {
      '/': 'EKSON Technology | Custom VR, Motion Simulators & Training Platform',
      '/services': 'Services & Motion Simulators | EKSON Technology',
      '/solutions': 'Customized Solutions | EKSON Technology',
      '/events': 'Events & Live Activations | EKSON Technology',
      '/blog': 'Blog & Insights | EKSON Technology',
      '/contact': 'Contact Us | EKSON Technology'
    };
    if (titles[location.pathname]) {
      document.title = titles[location.pathname];
    }
  }, [location.pathname]);

  // Scroll to top or hash target on route change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      // The new page mounts only after the old one finishes its exit animation.
      let tries = 0;
      let timer;
      const scrollWhenReady = () => {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.resize();
            // Lenis already applies the element's own scroll margin.
            const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
            lenisRef.current.scrollTo(el, { offset: margin ? 0 : -84 });
          } else {
            window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84);
          }
        } else if (tries++ < 20) {
          timer = setTimeout(scrollWhenReady, 100);
        }
      };
      timer = setTimeout(scrollWhenReady, 450);
      return () => clearTimeout(timer);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ekson-ink">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/:brand" element={<SolutionDetailPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
