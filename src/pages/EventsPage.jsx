import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Images, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Modal from '../components/Modal';
import { EVENTS, COLLABORATORS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

export default function EventsPage() {
  const pageRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  useGsapScroll(pageRef, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <section className="bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-ink">Events</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-4">
              Events &amp; Live Activations
            </h1>
            <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
              Exhibitions, university showcases, real estate expos, and community events where EKSON
              Technology demonstrates immersive VR and motion simulators live.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div
              data-gsap="stagger-group"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {EVENTS.map((ev) => (
                <article
                  key={ev.id}
                  data-gsap="stagger-item"
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-ink transition-colors"
                >
                  <div className="relative aspect-[16/10] bg-ekson-ink overflow-hidden">
                    <img
                      src={ev.coverImage}
                      alt={`${ev.title} — ${ev.category}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-ekson-ink/90 text-white text-[11px] font-bold px-2.5 py-1">
                      <Images className="w-3.5 h-3.5 text-ekson-cyan" />
                      {ev.photos.length} Photos
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ekson-blue mb-1.5">
                      {ev.category}
                    </span>
                    <h2 className="text-lg font-bold text-ekson-ink tracking-tight mb-2.5">
                      {ev.title}
                    </h2>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-6">
                      {ev.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className="inline-flex items-center justify-between pt-4 border-t border-ekson-border text-xs font-bold uppercase tracking-wider text-ekson-ink hover:text-ekson-blue cursor-pointer transition-colors"
                    >
                      <span>View Event Gallery</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {COLLABORATORS.length > 0 && (
            <div className="mt-16 pt-10 border-t border-ekson-border">
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-muted mb-5">
                Global Exhibitions &amp; Academic Collaborators
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {COLLABORATORS.map((name) => (
                  <span
                    key={name}
                    className="border border-ekson-border bg-ekson-surface px-4 py-2 text-xs font-semibold text-ekson-ink"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
            )}
          </div>
        </section>

        <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
          {selectedEvent && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ekson-blue block mb-2">
                {selectedEvent.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-ekson-ink tracking-tight mb-3">
                {selectedEvent.title}
              </h2>
              <p className="text-sm text-ekson-muted leading-relaxed mb-6">
                {selectedEvent.details}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedEvent.photos.map((src, i) => (
                  <img
                    key={src + i}
                    src={src}
                    alt={`${selectedEvent.title} photo ${i + 1}`}
                    className="w-full aspect-[16/10] object-cover object-top border border-ekson-border"
                  />
                ))}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
