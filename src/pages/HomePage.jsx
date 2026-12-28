import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Phone } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import Reveal from '../components/Reveal';
import { LOCATIONS } from '../data/locations';
import { EVENTS, NEWS_ITEMS } from '../data/content';

const ORIENTATION_TILES = [
  {
    title: 'Pflege & Betreuung',
    text: 'Ruhige, individuelle Begleitung rund um die Uhr in hellen Einzelzimmern.',
    image: './images/ausblick-fenster.jpg',
    alt: 'Blick aus einem Fenster im Seniorenhof in den grünen Hofgarten',
    path: '/pflegt-laebe/pflege-betreuung',
    linkLabel: 'Mehr erfahren →',
    accent: 'border-t-[#F89728]',
  },
  {
    title: 'Tagesgast & Ferien',
    text: 'Einzelne Wochentage in Gemeinschaft oder ein Ferien- und Schnupperaufenthalt.',
    image: './images/alltag-ausflug.jpg',
    alt: 'Bewohnerinnen und Bewohner bei einem sonnigen Ausflug im Freien',
    path: '/pflegt-laebe/tagesgastangebot',
    linkLabel: 'Mehr erfahren →',
    accent: 'border-t-[#BED73B]',
  },
  {
    title: 'Freie Angebote',
    text: 'Aktuell freie Zimmer, Wohnungen im Stöckli und Tagesgastplätze an beiden Standorten.',
    image: './images/stoeckli-garten.jpg',
    alt: 'Historisches Stöckli mit blühendem Obstbaum im Garten',
    path: '/aktuelles/freie-angebote',
    linkLabel: 'Freie Plätze ansehen →',
    accent: 'border-t-[#1B7576]',
  },
];

export default function HomePage() {
  const locationList = [LOCATIONS.iffwil, LOCATIONS.moosseedorf];

  useEffect(() => {
    document.title = 'Senecasa AG – Seniorenhof Iffwil & Seniorenhuus Moosseedorf';
  }, []);

  return (
    <div>
      {/* 1. Hero-Slider */}
      <HeroSlider />

      {/* 2. Einstieg & 3 bebilderte Orientierungskacheln */}
      <section
        className="border-b border-[#DADCDC] bg-white py-16 lg:py-24"
        aria-labelledby="einstieg-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="einstieg-heading"
                className="text-2xl font-semibold text-[#1B7576] sm:text-3xl lg:text-[2.15rem]"
              >
                Wohnen, Pflege und Alltag in Iffwil und Moosseedorf
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#525454]">
                Unter dem Dach der Senecasa AG führen wir zwei überschaubare Häuser. Bei uns leben
                ältere Menschen möglichst selbstständig, in vertrauter Umgebung und mit
                verlässlicher Pflege rund um die Uhr.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ORIENTATION_TILES.map((tile, index) => (
              <Reveal key={tile.title} delay={index * 90}>
                <article
                  className={`tile-interactive flex h-full flex-col overflow-hidden rounded-sm border border-[#DADCDC] border-t-4 bg-white ${tile.accent}`}
                >
                  <Link to={tile.path} className="img-frame block" tabIndex={-1} aria-hidden="true">
                    <img
                      src={tile.image}
                      alt={tile.alt}
                      className="h-48 w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-xl font-semibold text-[#21211F]">
                        <Link to={tile.path} className="hover:text-[#1B7576]">
                          {tile.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[16px] leading-relaxed text-[#525454]">
                        {tile.text}
                      </p>
                    </div>
                    <Link to={tile.path} className="link-inline mt-4 text-[16px]">
                      {tile.linkLabel}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PFLEGT LÄBE: Text links, Bild-Kombination rechts */}
      <section
        className="border-b border-[#DADCDC] bg-[#F8F8F8] py-16 lg:py-24"
        aria-labelledby="angebote-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <h2
                id="angebote-heading"
                className="text-2xl font-semibold text-[#1B7576] sm:text-3xl"
              >
                PFLEGT LÄBE – Angebote für den Alltag
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#525454]">
                Ob für einen langfristigen Einzug, betreutes Wohnen im Stöckli, einen
                Ferienaufenthalt oder einzelne Tage als Tagesgast: Wir richten uns nach den
                persönlichen Gewohnheiten unserer Bewohnerinnen und Bewohner.
              </p>
              <Link to="/pflegt-laebe" className="link-inline mt-5">
                Alle Angebote ansehen →
              </Link>
            </Reveal>

            <Reveal delay={100} className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
              <div className="img-frame sm:col-span-7">
                <img
                  src="./images/bewohner-gemeinschaft.jpg"
                  alt="Bewohnerinnen und Betreuerin sitzen zusammen am Tisch mit verschiedenen Hüten"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
              <div className="img-frame sm:col-span-5">
                <img
                  src="./images/tierisches-kaninchen.jpg"
                  alt="Bewohner am Holztisch mit kleinem schwarzem Zwergkaninchen"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Kaffee & Gastronomie: Bild-Kombination links, Text rechts */}
      <section
        className="border-b border-[#DADCDC] bg-white py-16 lg:py-24"
        aria-labelledby="gastronomie-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-12 lg:order-1 lg:col-span-7">
              <div className="img-frame sm:col-span-7">
                <img
                  src="./images/hofcafe-innen.jpg"
                  alt="Das helle Hofcafé mit frischen Tulpen und gedeckten Tischen"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
              <div className="img-frame sm:col-span-5">
                <img
                  src="./images/gartenfest-sommer.jpg"
                  alt="Sommerlicher Nachmittag im Hofgarten unter Pavillons"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
            </Reveal>

            <Reveal delay={100} className="order-1 lg:order-2 lg:col-span-5">
              <h2
                id="gastronomie-heading"
                className="text-2xl font-semibold text-[#1B7576] sm:text-3xl"
              >
                Kaffee und Gastronomie
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#525454]">
                In unserer Hofküche kochen wir jeden Tag frisch mit saisonalen Produkten aus der
                Region. Das Hofcafé in Iffwil und die Gartenstube in Moosseedorf stehen allen offen
                – Bewohnerinnen, Angehörigen, Nachbarn und Spaziergängern.
              </p>
              <Link to="/pflegt-laebe/kaffee-gastronomie" className="link-inline mt-5">
                Mehr zu Kaffee &amp; Gastronomie →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Unsere beiden Standorte: klarer Standort-Schriftzug + jeweiliges Logo rechts daneben */}
      <section
        className="border-b border-[#DADCDC] bg-[#F8F8F8] py-16 lg:py-24"
        aria-labelledby="standorte-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 id="standorte-heading" className="text-2xl font-semibold text-[#1B7576] sm:text-3xl">
              Unsere beiden Standorte
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {locationList.map((loc, index) => (
              <Reveal key={loc.id} delay={index * 100}>
                <article className="tile-interactive flex h-full flex-col overflow-hidden rounded-sm border border-[#DADCDC] bg-white">
                  <Link
                    to={`/standorte/${loc.slug}`}
                    className="img-frame block"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={loc.heroImage}
                      alt={`${loc.fullName} Aussenansicht`}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
                        <h3 className="text-2xl font-semibold text-[#1B7576]">
                          <Link to={`/standorte/${loc.slug}`} className="hover:text-[#21211F]">
                            {loc.fullName}
                          </Link>
                        </h3>
                        <img
                          src={loc.logo}
                          alt={`Logo ${loc.fullName}`}
                          className="h-11 w-auto shrink-0 sm:h-12"
                        />
                      </div>

                      <p className="mt-4 text-[17px] leading-relaxed text-[#525454]">
                        {loc.shortDescription}
                      </p>

                      <div className="mt-4 space-y-1.5 text-[15px] text-[#21211F]">
                        <p className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 shrink-0 text-[#F89728]" aria-hidden="true" />
                          <span>
                            {loc.address.street}, {loc.address.zipCity}
                          </span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Phone className="h-4 w-4 shrink-0 text-[#1B7576]" aria-hidden="true" />
                          <a href={loc.address.phoneHref} className="font-semibold hover:text-[#1B7576]">
                            Tel. {loc.address.phone}
                          </a>
                        </p>
                      </div>
                    </div>

                    <Link to={`/standorte/${loc.slug}`} className="link-inline mt-4">
                      Zum {loc.fullName} →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Aktuelles (Teaser + Weiterlesen) & Veranstaltungen */}
      <section
        className="border-b border-[#DADCDC] bg-white py-16 lg:py-24"
        aria-labelledby="aktuelles-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="aktuelles-heading"
                  className="text-2xl font-semibold text-[#1B7576] sm:text-3xl"
                >
                  Aktuelles
                </h2>
                <Link to="/aktuelles/news" className="link-inline text-[15px]">
                  Alle Beiträge →
                </Link>
              </div>

              <div className="mt-6 space-y-5">
                {NEWS_ITEMS.slice(0, 2).map((item) => (
                  <article
                    key={item.id}
                    className="tile-interactive grid grid-cols-1 overflow-hidden rounded-sm border border-[#DADCDC] bg-white sm:grid-cols-12"
                  >
                    <Link
                      to={`/aktuelles/news/${item.id}`}
                      className="img-frame block sm:col-span-4"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-44 w-full object-cover sm:h-full"
                      />
                    </Link>
                    <div className="flex flex-col justify-between p-5 sm:col-span-8">
                      <div>
                        <p className="text-xs font-semibold text-[#525454]">
                          {item.date} · {item.location}
                        </p>
                        <h3 className="mt-1.5 text-lg font-semibold text-[#21211F]">
                          <Link
                            to={`/aktuelles/news/${item.id}`}
                            className="hover:text-[#1B7576]"
                          >
                            {item.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-[#525454]">
                          {item.excerpt}
                        </p>
                      </div>
                      <Link
                        to={`/aktuelles/news/${item.id}`}
                        className="link-inline mt-2 text-[15px]"
                      >
                        Weiterlesen →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                  Veranstaltungen
                </h2>
                <Link to="/aktuelles/veranstaltungen" className="link-inline text-[15px]">
                  Alle Termine →
                </Link>
              </div>

              <div className="mt-6 space-y-4">
                {EVENTS.slice(0, 3).map((evt, index) => (
                  <article
                    key={evt.id}
                    className={`tile-interactive rounded-sm border border-[#DADCDC] border-l-4 bg-[#F8F8F8] p-5 ${
                      index % 2 === 0 ? 'border-l-[#F89728]' : 'border-l-[#BED73B]'
                    }`}
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#1B7576]">
                      <Calendar className="h-4 w-4 shrink-0 text-[#F89728]" aria-hidden="true" />
                      <span>
                        {evt.date} · {evt.time}
                      </span>
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#21211F]">{evt.title}</h3>
                    <p className="mt-1 text-sm text-[#525454]">{evt.location}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. PFLEGT SCHAFFÄ */}
      <section className="bg-[#F8F8F8] py-16 lg:py-24" aria-labelledby="schaffae-heading">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="img-frame lg:col-span-6">
              <img
                src="./images/team-senecasa.jpg"
                alt="Vier Mitarbeitende der Senecasa AG stossen gemeinsam an"
                className="h-72 w-full object-cover object-left sm:h-96"
              />
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <h2
                id="schaffae-heading"
                className="text-2xl font-semibold text-[#1B7576] sm:text-3xl"
              >
                PFLEGT SCHAFFÄ – Arbeiten bei uns
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#525454]">
                In einem kleinen Haus kennt man sich beim Namen. Ob als Pflegefachperson, in der
                Lehre, im Praktikum, nach der Pensionierung oder als freiwillige Helferin – wir
                freuen uns über Menschen, die gerne anpacken und ein offenes Ohr haben.
              </p>
              <Link to="/pflegt-schaffae/freie-stellen" className="link-inline mt-5">
                Zu den offenen Stellen →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
