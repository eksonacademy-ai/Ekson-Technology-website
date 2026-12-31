import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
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
import { setPageSeo } from './utils/seo';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const location = useLocation();
  const lenisRef = useRef(null);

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

  // Update document title and meta tags on route change
  useEffect(() => {
    const routeMeta = {
      '/': {
        title: 'EKSON Technology | XR Training, Simulators & Learning Platforms',
        description: 'Custom XR & VR training, electric 2DOF/3DOF motion simulators, and bilingual EN/AR Digital Learning Platforms engineered in-house by EKSON Technology.'
      },
      '/about': {
        title: 'About Us | EKSON Technology',
        description: 'Founded in Cairo in 2018 under Almotahida Group, EKSON Technology builds VR simulations, electric motion simulators, and learning platforms across the MENA region.'
      },
      '/services': {
        title: 'Services | EKSON Technology',
        description: 'Explore EKSON Technology services: Digital Learning Platforms, Custom XR & VR development, and all-electric 2DOF, 3DOF, cockpit, and multi-seat motion simulators.'
      },
      '/industries': {
        title: 'Use Cases | EKSON Technology',
        description: 'Structured Problem, Challenge, and Solution use cases across Oil & Gas, Healthcare, Construction & Infrastructure, and Education & Technical Training.'
      },
      '/solutions': {
        title: 'Solutions | EKSON Technology',
        description: 'Discover EKSON specialized solutions: EKSON Hub, Xabilitys, EKSON Spaces, GuideSift, and Kubix for education, accessibility, real estate, SOPs, and events.'
      },
      '/events': {
        title: 'Events & Live Activations | EKSON Technology',
        description: 'Browse photo galleries from EKSON Technology showcases at Cairo University, Malvern College Egypt, Heliopolis Sporting Club, Insomnia Egypt, and expos.'
      },
      '/blog': {
        title: 'Blog & Insights | EKSON Technology',
        description: 'Read official delegation visit reports and engineering guides on VR safety training, 2DOF vs. 3DOF motion simulators, LMS platforms, and inclusive XR.'
      },
      '/contact': {
        title: 'Contact Us | EKSON Technology',
        description: 'Book a 30-minute demo with EKSON Technology at info@eksontech.com to scope custom XR & VR training, electric motion simulators, or Digital Learning Platforms.'
      }
    };
    if (routeMeta[location.pathname]) {
      setPageSeo(routeMeta[location.pathname]);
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
            <Route path="/solutions/careerx" element={<Navigate to="/solutions/ekson-hub" replace />} />
            <Route path="/solutions/:brand" element={<SolutionDetailPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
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
