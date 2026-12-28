import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, LOCATIONS } from '../data/locations';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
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
      className="relative overflow-hidden bg-[#21211F]"
    >
      {/* Bilder mit ruhiger Überblendung */}
      <div className="relative min-h-[480px] w-full sm:min-h-[540px] lg:min-h-[600px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                style={{ objectPosition: slide.objectPosition }}
                className="h-full w-full object-cover"
              />
              {/* Ruhige, gleichmässige Abdunkelung für hohen Kontrast und klare Lesbarkeit */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#21211F]/80 via-[#21211F]/45 to-[#21211F]/25"
                aria-hidden="true"
              />
            </div>
          );
        })}

        {/* Text- & Button-Bereich */}
        <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-end px-4 pb-16 pt-20 sm:min-h-[540px] sm:px-6 lg:min-h-[600px] lg:px-8 lg:pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#BED73B] px-4 py-1.5 text-sm font-bold text-[#21211F] shadow-xs">
              {activeSlide.eyebrow}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-[3.35rem] lg:leading-[1.15]">
              {activeSlide.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/95 sm:text-xl">
              {activeSlide.subline}
            </p>

            {/* Zwei klare Hauptbuttons für beide Standorte */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={`/standorte/${LOCATIONS.iffwil.slug}`}
                className="btn-primary shadow-sm"
              >
                <span>Seniorenhof Iffwil</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
                className="btn-petrol border-2 border-white/80 shadow-sm"
              >
                <span>Seniorenhuus Moosseedorf</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Gut sichtbare, seniorenfreundliche Slider-Steuerung (Pfeile, Pause/Play, Punkte) */}
        <div className="absolute bottom-4 left-0 right-0 z-20">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Slide-Indikatoren */}
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Bildauswahl">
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
                    className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full focus-visible:outline-white`}
                  >
                    <span
                      className={`block h-3 rounded-full transition-all ${
                        isSelected
                          ? 'w-9 bg-[#F89728]'
                          : 'w-3 bg-white/75 hover:bg-white'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Pause / Pfeile */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Bildwechsel fortsetzen' : 'Bildwechsel pausieren'}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#21211F]/75 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[#21211F]"
              >
                {isPaused ? (
                  <>
                    <Play className="h-4 w-4 text-[#BED73B]" aria-hidden="true" />
                    <span className="hidden sm:inline">Abspielen</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={goPrevious}
                aria-label="Vorheriges Bild"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#21211F]/75 text-white transition-colors hover:bg-[#21211F]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Nächstes Bild"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#21211F]/75 text-white transition-colors hover:bg-[#21211F]"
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
