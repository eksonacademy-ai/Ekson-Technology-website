import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

export default function EventCarousel({ photos, title }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden bg-ekson-navy" ref={emblaRef}>
        <div className="flex">
          {photos.map((src, i) => (
            <div key={src + i} className="min-w-0 shrink-0 grow-0 basis-full">
              <img
                src={src}
                alt={`${title} photo ${i + 1}`}
                className="w-full aspect-[16/10] object-cover object-top select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-ekson-navy/85 backdrop-blur-sm text-white flex items-center justify-center hover:bg-ekson-cyan hover:text-ekson-ink transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-ekson-navy/85 backdrop-blur-sm text-white flex items-center justify-center hover:bg-ekson-cyan hover:text-ekson-ink transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {photos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Go to photo ${idx + 1}`}
                className={cn(
                  'h-1.5 transition-all duration-300 cursor-pointer',
                  idx === selected ? 'w-7 bg-ekson-blue' : 'w-2 bg-ekson-border hover:bg-ekson-muted'
                )}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-ekson-muted tabular-nums">
            {selected + 1} / {photos.length}
          </span>
        </div>
      )}
    </div>
  );
}
