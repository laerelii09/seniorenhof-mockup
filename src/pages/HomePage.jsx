import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import ThinArrow from '../components/ThinArrow';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';
import { EVENTS, NEWS_ITEMS } from '../data/content';

export default function HomePage() {
  const locationList = [LOCATIONS.iffwil, LOCATIONS.moosseedorf];

  return (
    <div>
      {/* 1. Rotierender Hero-Bereich */}
      <HeroSlider />

      {/* 2. Ruhiges redaktionelles Leitstatement (inspiriert von bad-ammannsegg.ch) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-label="Leitgedanke">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="lg:ml-[18%] lg:max-w-3xl">
            <span className="editorial-label">{COMPANY_INFO.name}</span>
            <p className="mt-4 text-2xl font-light leading-[1.35] text-[#21211F] sm:text-3xl lg:text-[2.35rem]">
              Bei uns wohnen ältere Menschen in überschaubaren Häusern – möglichst selbstständig,
              in vertrauter Umgebung und mit verlässlicher Pflege.
            </p>
            <span className="editorial-rule editorial-rule--amber mt-8" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 3. Alternierende Bild-Text-Sektionen für die wichtigsten Themen (ohne Card-Boxen) */}
      <section className="bg-white pb-16 lg:pb-24" aria-label="Unsere Angebote">
        <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-8 lg:space-y-28">
          {/* Teaser 1: Text links, Foto rechts */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:pb-4">
              <span className="editorial-label">PFLEGT LÄBE</span>
              <h2 className="mt-3 text-2xl font-normal text-[#21211F] sm:text-3xl">
                Pflege, Wohnen &amp; Tagesgäste
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                Ob für einen langfristigen Einzug, ein paar Ferientage oder einzelne Wochentage als
                Tagesgast: Wir richten uns nach den Gewohnheiten unserer Bewohnerinnen und Bewohner.
              </p>

              <ul className="mt-6 space-y-1 border-t border-[#DCDAD2] pt-4 text-[17px]">
                <li>
                  <Link
                    to="/pflegt-laebe/pflege-betreuung"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Pflege &amp; Betreuung
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-laebe/betreutes-wohnen"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Betreutes Wohnen
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-laebe/tagesgastangebot"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Tagesgastangebot
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-laebe/ferien-schnupperaufenthalt"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Ferien- oder Schnupperaufenthalt
                  </Link>
                </li>
                <li>
                  <Link
                    to="/aktuelles/freie-angebote"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Aktuell freie Angebote
                  </Link>
                </li>
              </ul>

              <Link to="/pflegt-laebe" className="text-arrow-link mt-5">
                <span>Alle Angebote ansehen</span>
                <ThinArrow />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <img
                src="/images/bewohner-gemeinschaft.jpg"
                alt="Bewohnerinnen und Betreuerin sitzen zusammen am Tisch mit verschiedenen Hüten"
                className="h-72 w-full object-cover sm:h-96 lg:h-[430px]"
              />
            </div>
          </div>

          {/* Teaser 2: Foto links, Text rechts */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <img
                src="/images/hofcafe-innen.jpg"
                alt="Das helle Hofcafé mit frischen Tulpen und gedeckten Tischen"
                className="h-72 w-full object-cover sm:h-96 lg:h-[430px]"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 lg:pb-4">
              <span className="editorial-label">Essen &amp; Begegnung</span>
              <h2 className="mt-3 text-2xl font-normal text-[#21211F] sm:text-3xl">
                Kaffee und Gastronomie
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                In unserer Hofküche kochen wir jeden Tag frisch mit Zutaten aus der Region. Im
                Hofcafé in Iffwil und in der Gartenstube in Moosseedorf sind Angehörige, Nachbarn
                und Spaziergänger jederzeit willkommen.
              </p>

              <ul className="mt-6 space-y-1 border-t border-[#DCDAD2] pt-4 text-[17px]">
                <li>
                  <Link
                    to="/pflegt-laebe/kaffee-gastronomie"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Hofcafé &amp; Gartenstube
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-laebe/alltagsgestaltung"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Alltagsgestaltung
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-laebe/tierisches"
                    className="inline-flex min-h-[40px] items-center text-[#21211F] transition-colors hover:text-[#C9731A]"
                  >
                    Tierisches im Haus
                  </Link>
                </li>
              </ul>

              <Link to="/pflegt-laebe/kaffee-gastronomie" className="text-arrow-link mt-5">
                <span>Mehr zu Küche &amp; Café</span>
                <ThinArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Unsere beiden Standorte (auf ruhigem Naturpapier #F7F6F2, ohne Schatten-Cards) */}
      <section
        className="border-y border-[#DCDAD2] bg-[#F7F6F2] py-16 sm:py-20 lg:py-24"
        aria-labelledby="standorte-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="editorial-label">{COMPANY_INFO.claim}</span>
              <h2
                id="standorte-heading"
                className="mt-3 text-3xl font-light text-[#21211F] sm:text-4xl"
              >
                Unsere beiden Standorte
              </h2>
            </div>
            <Link to="/standorte/verbund-pflegt-laebe" className="text-arrow-link">
              <span>Verbund PFLEGT LÄBE</span>
              <ThinArrow />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
            {locationList.map((loc) => (
              <article key={loc.id} className="flex flex-col">
                <Link
                  to={`/standorte/${loc.slug}`}
                  className="block overflow-hidden"
                  aria-label={`${loc.fullName} ansehen`}
                >
                  <img
                    src={loc.heroImage}
                    alt={`${loc.fullName} Aussenansicht`}
                    className="h-64 w-full object-cover sm:h-76"
                  />
                </Link>

                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <div>
                    <img
                      src={loc.logo}
                      alt={`Logo ${loc.fullName}`}
                      className="h-12 w-auto"
                    />
                    <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                      {loc.shortDescription}
                    </p>
                    <p className="mt-4 border-t border-[#DCDAD2] pt-4 text-[15px] text-[#21211F]">
                      {loc.address.street}, {loc.address.zipCity} ·{' '}
                      <a
                        href={loc.address.phoneHref}
                        className="font-medium text-[#738832] hover:underline"
                      >
                        Tel. {loc.address.phone}
                      </a>
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link to={`/standorte/${loc.slug}`} className="text-arrow-link">
                      <span>Mehr zum {loc.name}</span>
                      <ThinArrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Aktuelles & Veranstaltungen (offene Spalten + feine Linien) */}
      <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="aktuelles-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="editorial-label">Aus beiden Häusern</span>
              <h2
                id="aktuelles-heading"
                className="mt-3 text-3xl font-light text-[#21211F] sm:text-4xl"
              >
                Aktuelles &amp; Veranstaltungen
              </h2>
            </div>
            <Link to="/aktuelles" className="text-arrow-link">
              <span>Alles unter Aktuelles</span>
              <ThinArrow />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Neueste Beiträge */}
            <div className="divide-y divide-[#DCDAD2] lg:col-span-7">
              {NEWS_ITEMS.slice(0, 2).map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-6 py-8 first:pt-0 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-44 w-full object-cover sm:h-40"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-[13px] tracking-[0.06em] text-[#738832] uppercase">
                      {item.date} · {item.location}
                    </p>
                    <h3 className="mt-1.5 text-xl font-medium text-[#21211F]">{item.title}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">
                      {item.excerpt}
                    </p>
                    <Link to="/aktuelles/news" className="text-arrow-link mt-3 text-[15px]">
                      <span>Weiterlesen</span>
                      <ThinArrow className="h-3 w-10" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Kommende Termine */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#DCDAD2] lg:pl-10">
              <p className="editorial-label">Nächste Termine</p>
              <ul className="mt-4 divide-y divide-[#DCDAD2]">
                {EVENTS.slice(0, 3).map((evt) => (
                  <li key={evt.id} className="py-5 first:pt-2">
                    <p className="text-[14px] font-medium text-[#C9731A]">
                      {evt.date} · {evt.time}
                    </p>
                    <p className="mt-1 text-[17px] font-medium text-[#21211F]">{evt.title}</p>
                    <p className="mt-0.5 text-[15px] text-[#575752]">{evt.location}</p>
                  </li>
                ))}
              </ul>
              <Link to="/aktuelles/veranstaltungen" className="text-arrow-link mt-4">
                <span>Alle Veranstaltungen</span>
                <ThinArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PFLEGT SCHAFFÄ (ruhige salbeigrüne Fläche ohne Card-Optik) */}
      <section
        className="border-t border-[#DCDAD2] bg-[#F2F5E9] py-16 sm:py-20 lg:py-24"
        aria-labelledby="schaffae-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/images/team-senecasa.jpg"
                alt="Vier Mitarbeitende der Senecasa AG stossen gemeinsam an"
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="editorial-label">PFLEGT SCHAFFÄ</span>
              <h2
                id="schaffae-heading"
                className="mt-3 text-3xl font-light text-[#21211F] sm:text-4xl"
              >
                Arbeiten im Seniorenhof und im Seniorenhuus
              </h2>
              <span className="editorial-rule editorial-rule--olive mt-5" aria-hidden="true" />
              <p className="mt-5 text-[17px] leading-relaxed text-[#575752]">
                In einem kleinen Haus kennt man sich beim Namen. Ob als Pflegefachperson, in der
                Lehrzeit, im Praktikum, nach der Pensionierung oder als freiwillige Helferin – wir
                freuen uns über Menschen, die gerne anpacken und ein offenes Ohr haben.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-1 border-t border-[#DCDAD2] pt-4 text-[16px] sm:grid-cols-2">
                <li>
                  <Link
                    to="/pflegt-schaffae/freie-stellen"
                    className="inline-flex min-h-[42px] items-center text-[#21211F] hover:text-[#C9731A]"
                  >
                    Freie Stellen
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-schaffae/lehrstellen"
                    className="inline-flex min-h-[42px] items-center text-[#21211F] hover:text-[#C9731A]"
                  >
                    Lehrstellen
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-schaffae/praktikum"
                    className="inline-flex min-h-[42px] items-center text-[#21211F] hover:text-[#C9731A]"
                  >
                    Praktikumsangebot
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pflegt-schaffae/freiwilligenarbeit"
                    className="inline-flex min-h-[42px] items-center text-[#21211F] hover:text-[#C9731A]"
                  >
                    Freiwilligenarbeit
                  </Link>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link to="/pflegt-schaffae/freie-stellen" className="btn-amber">
                  Offene Stellen ansehen
                </Link>
                <Link to="/pflegt-schaffae/arbeitgeberin" className="text-arrow-link">
                  <span>Mehr zur Arbeitgeberin</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
