import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IntroStory from './components/IntroStory';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import IndustriesPage from './pages/IndustriesPage';
import IndustryDetailPage from './pages/IndustryDetailPage';
import SolutionsPage from './pages/SolutionsPage';
import SolutionDetailPage from './pages/SolutionDetailPage';
import EventsPage from './pages/EventsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

const INTRO_STORAGE_KEY = 'ekson_intro_seen_v1';

export default function App() {
  const location = useLocation();
  const lenisRef = useRef(null);
  const [introOpen, setIntroOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#';
    try {
      return isHome && !sessionStorage.getItem(INTRO_STORAGE_KEY);
    } catch {
      return isHome;
    }
  });

  const handleCloseIntro = () => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIntroOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  };

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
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

  // Pause Lenis scrolling while the full-screen intro story is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (introOpen) lenis.stop();
    else lenis.start();
  }, [introOpen]);

  // Update document title on route change
  useEffect(() => {
    const titles = {
      '/': 'EKSON Technology | Custom VR, Motion Simulators & Training Platform',
      '/about': 'About Us | EKSON Technology',
      '/services': 'Services & Motion Simulators | EKSON Technology',
      '/industries': 'Industries & Use Cases | EKSON Technology',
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
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -84 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 120);
      return () => clearTimeout(timer);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ekson-navy">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/industries/:slug" element={<IndustryDetailPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/:brand" element={<SolutionDetailPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer onReplayIntro={() => setIntroOpen(true)} />
      <IntroStory isOpen={introOpen} onComplete={handleCloseIntro} />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            borderRadius: '0px',
            border: '1px solid #dce4e8',
            color: '#183b48'
          }
        }}
      />
    </div>
  );
}
