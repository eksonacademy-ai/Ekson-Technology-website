import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Images, ArrowRight, CalendarDays, Globe2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Reveal, HoverCard } from '../components/MotionPrimitives';
import Modal from '../components/Modal';
import EventCarousel from '../components/EventCarousel';
import Newsletter from '../components/Newsletter';
import { EVENTS, COLLABORATORS } from '../data/eksonData';

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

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
              <span className="text-ekson-navy">Events</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 mb-4"
            >
              <span className="hidden sm:inline-flex w-12 h-12 shrink-0 bg-ekson-navy text-ekson-cyan items-center justify-center mt-1">
                <CalendarDays className="w-6 h-6 stroke-[1.8]" />
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy">
                Events &amp; Live Activations
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed"
            >
              Exhibitions, university showcases, expos, and community activations where visitors
              experience EKSON VR systems and motion simulators firsthand.
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {EVENTS.map((ev, idx) => (
                <HoverCard
                  key={ev.id}
                  delay={(idx % 3) * 0.08}
                  className="group flex flex-col pb-6 border-b border-ekson-border hover:border-ekson-blue transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    aria-label={`Open photo gallery for ${ev.title}`}
                    className={`relative w-full aspect-[16/10] border border-ekson-border overflow-hidden mb-5 flex items-center justify-center p-5 cursor-pointer group-hover:border-ekson-blue transition-colors ${
                      ev.id === 'insomnia-egypt' ? 'bg-[#0B1320]' : 'bg-white'
                    }`}
                  >
                    <img
                      src={ev.logo}
                      alt={`${ev.title} logo`}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-ekson-navy/90 text-white text-[11px] font-semibold px-2.5 py-1">
                      <Images className="w-3.5 h-3.5 text-ekson-cyan" />
                      {ev.photos.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    className="text-left cursor-pointer"
                  >
                    <h2 className="text-xl font-bold text-ekson-navy tracking-tight mb-2 group-hover:text-ekson-blue transition-colors">
                      {ev.title}
                    </h2>
                  </button>
                  <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                    {ev.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy hover:text-ekson-blue cursor-pointer transition-colors"
                  >
                    <Images className="w-3.5 h-3.5 text-ekson-blue" />
                    <span>View Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </HoverCard>
              ))}
            </div>

            <Reveal className="mt-20 pt-10 border-t border-ekson-border text-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ekson-blue mb-5">
                <Globe2 className="w-4 h-4" />
                <span>Event Partners &amp; Venues</span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-ekson-muted">
                {COLLABORATORS.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <Newsletter />

        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={selectedEvent?.title || 'Event Gallery'}
        >
          {selectedEvent && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-tight mb-2.5 pr-10">
                {selectedEvent.title}
              </h2>
              <p className="text-sm text-ekson-muted leading-relaxed mb-6">
                {selectedEvent.details}
              </p>
              <EventCarousel photos={selectedEvent.photos} title={selectedEvent.title} />
            </div>
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
