import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/locations';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* WCAG 2.2 (2.2.2 Pause, Stop, Hide): automatischer Wechsel pausiert bei Hover, Fokus & reduzierter Bewegung */
  useEffect(() => {
    if (interactionPaused || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [interactionPaused, reducedMotion]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  const handleTabKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    }
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      aria-label="Willkommen bei der Senecasa AG"
      aria-roledescription="carousel"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={() => setInteractionPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#21211F]"
    >
      <div className="relative min-h-[420px] w-full sm:min-h-[490px] lg:min-h-[540px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              aria-hidden={!isActive}
              style={{ objectPosition: slide.objectPosition }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          );
        })}

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10 sm:via-black/25 sm:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[420px] max-w-6xl flex-col justify-end px-6 pb-16 pt-20 sm:min-h-[490px] lg:min-h-[540px] lg:pb-20">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              {activeSlide.headline}
            </h1>
            <p className="mt-3 max-w-xl text-lg text-white/95">{activeSlide.subline}</p>
          </div>
        </div>

        <div className="absolute bottom-3 left-0 right-0 z-20">
          <div className="mx-auto flex max-w-6xl items-center px-6">
            <div
              className="flex items-center gap-1"
              role="tablist"
              aria-label="Bildauswahl"
              onKeyDown={handleTabKeyDown}
            >
              {HERO_SLIDES.map((slide, index) => {
                const isSelected = index === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Bild ${index + 1} von ${HERO_SLIDES.length}: ${slide.headline}`}
                    onClick={() => setCurrentIndex(index)}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center focus-visible:outline-white"
                  >
                    <span
                      className={`block h-1 transition-all duration-300 ${
                        isSelected ? 'w-9 bg-[#F89728]' : 'w-4 bg-white/60 hover:bg-white'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
