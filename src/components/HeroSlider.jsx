import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, LOCATIONS } from '../data/locations';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      aria-label="Willkommen bei der Senecasa AG"
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-[#2A2A27]"
    >
      <div className="relative min-h-[460px] w-full sm:min-h-[520px] lg:min-h-[580px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                style={{ objectPosition: slide.objectPosition }}
                className="h-full w-full object-cover"
              />
              {/* Ruhige, gleichmässige Abdunkelung ohne harte Kanten */}
              <div
                className="absolute inset-0 bg-[#21211F]/48"
                aria-hidden="true"
              />
            </div>
          );
        })}

        {/* Ruhiger, offener Textblock */}
        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-6xl flex-col justify-end px-5 pb-20 pt-20 sm:min-h-[520px] sm:px-8 lg:min-h-[580px] lg:pb-24">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.16em] text-white/90 uppercase">
              {activeSlide.eyebrow}
            </p>
            <span className="mt-3 block h-px w-20 bg-[#F89728]" aria-hidden="true" />

            <h1 className="mt-5 text-3xl font-light tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              {activeSlide.headline}
            </h1>

            <p className="mt-4 max-w-xl text-lg font-light leading-relaxed text-white/95 sm:text-[1.2rem]">
              {activeSlide.subline}
            </p>

            {/* Zwei klare, ruhige Standort-Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={`/standorte/${LOCATIONS.iffwil.slug}`}
                className="btn-amber"
              >
                Seniorenhof Iffwil
              </Link>
              <Link
                to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[3px] border border-white/85 bg-[#21211F]/45 px-6 py-3 text-[0.95rem] font-medium tracking-[0.02em] text-white transition-colors hover:bg-white hover:text-[#21211F]"
              >
                Seniorenhuus Moosseedorf
              </Link>
            </div>
          </div>
        </div>

        {/* Zurückhaltende, gut erreichbare Slider-Steuerung */}
        <div className="absolute bottom-4 left-0 right-0 z-20">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-2" role="tablist" aria-label="Bildauswahl">
              {HERO_SLIDES.map((slide, index) => {
                const isSelected = index === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Bild ${index + 1}: ${slide.headline}`}
                    onClick={() => setCurrentIndex(index)}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center focus-visible:outline-white"
                  >
                    <span
                      className={`block h-[3px] transition-all ${
                        isSelected
                          ? 'w-10 bg-[#F89728]'
                          : 'w-5 bg-white/55 hover:bg-white/90'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Bildwechsel fortsetzen' : 'Bildwechsel pausieren'}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] bg-[#21211F]/65 px-3.5 py-2 text-sm font-normal text-white transition-colors hover:bg-[#21211F]/90"
              >
                {isPaused ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Abspielen</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={goPrevious}
                aria-label="Vorheriges Bild"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[3px] bg-[#21211F]/65 text-white transition-colors hover:bg-[#21211F]/90"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Nächstes Bild"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[3px] bg-[#21211F]/65 text-white transition-colors hover:bg-[#21211F]/90"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
