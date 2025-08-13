import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Country } from "../features/countries/countriesSlice";
import arrowprev from '../assets/images/arrow_prev.png';
import arrownext from '../assets/images/arrow_next.png';

interface FlagDataState {
  data: Country[];
}

export default function FlagSlider({ data }: FlagDataState) {
  const flags = data.map((c) => ({ src: c.flag, alt: c.name }));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <div className="flag-slider-container">
      <div className="overflow-hidden position-relative" ref={emblaRef}>
        <div className="d-flex">
          {flags.map((flag, index) => (
            <div className="embla-slide" key={index}>
              <img src={flag.src} alt={flag.alt} className="slider-image object-fit-cover" />
            </div>
          ))}
        </div>

        {/* Controls with Arrows + Dots in One Line */}
        <div className="slider-controls position-absolute">
          <button className="p-0 slider-arrow" onClick={scrollPrev}>
            <img src={arrowprev} />
          </button>
          <div className="slider-dots">
            {flags.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`p-0 slider-dot ${index === selectedIndex ? "is-selected" : ""}`}
              />
            ))}
          </div>
          <button className="p-0 slider-arrow" onClick={scrollNext}>
            <img src={arrownext} />
          </button>
        </div>
        </div>
    </div>
  );
}
