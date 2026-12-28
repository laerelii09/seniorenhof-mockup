import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Coffee,
  HeartHandshake,
  MapPin,
  Phone,
  Sun,
  Users,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';
import { EVENTS, NEWS_ITEMS, QUICK_ORIENTATION } from '../data/content';

const ICON_MAP = {
  HeartHandshake,
  Sun,
  Coffee,
  CalendarDays,
};

const ACCENT_STYLES = {
  orange: {
    iconBg: 'bg-[#FEF4E7]',
    iconColor: 'text-[#A65604]',
    borderTop: 'border-t-[#F89728]',
  },
  green: {
    iconBg: 'bg-[#F4F8E0]',
    iconColor: 'text-[#4B5B0E]',
    borderTop: 'border-t-[#BED73B]',
  },
  petrol: {
    iconBg: 'bg-[#EAF4F4]',
    iconColor: 'text-[#1B7576]',
    borderTop: 'border-t-[#1B7576]',
  },
};

export default function HomePage() {
  const locationList = [LOCATIONS.iffwil, LOCATIONS.moosseedorf];

  return (
    <div>
      {/* 1. Rotierender Hero-Bereich */}
      <HeroSlider />

      {/* 2. Kompakte Orientierung */}
      <section className="bg-white py-14 lg:py-20" aria-labelledby="orientierung-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-[#F4F8E0] px-3.5 py-1 text-sm font-bold text-[#4B5B0E] ring-1 ring-[#BED73B]">
              Willkommen bei der {COMPANY_INFO.name}
            </span>
            <h2
              id="orientierung-heading"
              className="mt-3 text-3xl font-extrabold text-[#1B7576] sm:text-4xl"
            >
              Was wir für Sie tun können
            </h2>
            <p className="mt-3 text-lg text-[#525450]">
              Ob langfristiges Zuhause, kurzzeitige Entlastung oder ein gemütlicher Kaffee im
              Dorf – entdecken Sie unsere Angebote auf einen Blick.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ORIENTATION.map((card) => {
              const Icon = ICON_MAP[card.icon] || HeartHandshake;
              const style = ACCENT_STYLES[card.accent] || ACCENT_STYLES.orange;
              return (
                <Link
                  key={card.title}
                  to={card.path}
                  className={`group flex flex-col justify-between rounded-xl border border-[#E2E3DF] border-t-4 ${style.borderTop} bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${style.iconBg} ${style.iconColor}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#21211F] group-hover:text-[#1B7576]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                      {card.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-base font-bold text-[#1B7576] group-hover:gap-2.5">
                    <span>Mehr erfahren</span>
                    <ArrowRight className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Unsere Standorte */}
      <section
        className="border-y border-[#E2E3DF] bg-[#F8F8F6] py-14 lg:py-20"
        aria-labelledby="standorte-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#FEF4E7] px-3.5 py-1 text-sm font-bold text-[#A65604] ring-1 ring-[#F89728]/50">
                {COMPANY_INFO.claim}
              </span>
              <h2
                id="standorte-heading"
                className="mt-3 text-3xl font-extrabold text-[#1B7576] sm:text-4xl"
              >
                Unsere beiden Standorte
              </h2>
              <p className="mt-3 text-lg text-[#525450]">
                Zwei eigenständige, familiäre Häuser in der Region Bern – verbunden durch
                gemeinsame Werte, kurze Wege und persönliche Betreuung.
              </p>
            </div>
            <Link to="/standorte/verbund-pflegt-laebe" className="btn-outline shrink-0">
              <span>Verbund PFLEGT LÄBE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {locationList.map((loc) => (
              <article
                key={loc.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E3DF] bg-white shadow-xs"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <img
                    src={loc.heroImage}
                    alt={`${loc.fullName} Aussenansicht`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-lg bg-white/95 px-3.5 py-2 shadow-xs">
                    <img
                      src={loc.logo}
                      alt={`Logo ${loc.fullName}`}
                      className="h-10 w-auto sm:h-11"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-sm font-bold tracking-wide text-[#4B5B0E] uppercase">
                      {loc.claim}
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#1B7576]">
                      {loc.fullName}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#525450]">
                      {loc.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E2E3DF] pt-4 text-sm text-[#21211F]">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                        {loc.address.street}, {loc.address.zipCity}
                      </span>
                      <a
                        href={loc.address.phoneHref}
                        className="inline-flex items-center gap-2 font-semibold text-[#1B7576] hover:underline"
                      >
                        <Phone className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                        Tel. {loc.address.phone}
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={`/standorte/${loc.slug}`} className="btn-primary">
                      <span>Standort entdecken</span>
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <Link to="/kontakt" className="btn-outline">
                      <span>Besichtigung anfragen</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Aktuelles & Veranstaltungen */}
      <section className="bg-white py-14 lg:py-20" aria-labelledby="aktuelles-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#F4F8E0] px-3.5 py-1 text-sm font-bold text-[#4B5B0E] ring-1 ring-[#BED73B]">
                Aus dem Hausleben
              </span>
              <h2
                id="aktuelles-heading"
                className="mt-3 text-3xl font-extrabold text-[#1B7576] sm:text-4xl"
              >
                Aktuelles &amp; Veranstaltungen
              </h2>
            </div>
            <Link to="/aktuelles" className="btn-outline shrink-0">
              <span>Alle Neuigkeiten ansehen</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Neueste Beiträge (2 Karten) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2">
              {NEWS_ITEMS.slice(0, 2).map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E2E3DF] bg-white shadow-2xs"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-52 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="rounded-full bg-[#F4F8E0] px-2.5 py-1 text-[#4B5B0E]">
                          {item.category}
                        </span>
                        <span className="text-[#525450]">{item.date}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-[#21211F]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                        {item.excerpt}
                      </p>
                    </div>
                    <Link
                      to="/aktuelles/news"
                      className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold text-[#1B7576] hover:underline"
                    >
                      <span>Beitrag lesen</span>
                      <ArrowRight className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Kommende Termine */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E3DF] bg-[#F8F8F6] p-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="h-6 w-6 text-[#F89728]" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-[#1B7576]">Nächste Termine</h3>
                </div>
                <ul className="mt-5 divide-y divide-[#E2E3DF]">
                  {EVENTS.slice(0, 3).map((evt) => (
                    <li key={evt.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-sm font-bold text-[#A65604]">
                        {evt.date} · {evt.time}
                      </p>
                      <p className="mt-1 text-base font-bold text-[#21211F]">{evt.title}</p>
                      <p className="mt-0.5 text-sm text-[#525450]">{evt.location}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/aktuelles/veranstaltungen"
                className="btn-petrol mt-6 w-full justify-center"
              >
                <span>Alle Veranstaltungen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PFLEGT SCHAFFÄ Teaser */}
      <section
        className="border-t border-[#E2E3DF] bg-[#FEF4E7]/70 py-14 lg:py-20"
        aria-labelledby="schaffae-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border-4 border-white shadow-md">
                <img
                  src="/images/team-senecasa.jpg"
                  alt="Vier lachende Mitarbeitende der Senecasa AG stossen gemeinsam an"
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#BED73B] px-4 py-1.5 text-sm font-bold text-[#21211F]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>PFLEGT SCHAFFÄ</span>
              </span>
              <h2
                id="schaffae-heading"
                className="mt-4 text-3xl font-extrabold text-[#1B7576] sm:text-4xl"
              >
                Menschlich arbeiten – mit Herz, Sinn und Zeit füreinander
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
                In unseren überschaubaren Häusern in Iffwil und Moosseedorf zählt jede einzelne
                Person. Ob Fachperson, Lehrling, Praktikantin, Wiedereinsteigerin, pensionierte
                Verstärkung oder freiwillige Helferin – wir freuen uns auf Menschen, die gerne
                mit Herz dabei sind.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold text-[#21211F]">
                <Link
                  to="/pflegt-schaffae/freie-stellen"
                  className="rounded-lg border border-[#E2E3DF] bg-white px-4 py-3 hover:border-[#F89728] hover:text-[#1B7576]"
                >
                  Freie Stellen →
                </Link>
                <Link
                  to="/pflegt-schaffae/lehrstellen"
                  className="rounded-lg border border-[#E2E3DF] bg-white px-4 py-3 hover:border-[#F89728] hover:text-[#1B7576]"
                >
                  Lehrstellen →
                </Link>
                <Link
                  to="/pflegt-schaffae/praktikum"
                  className="rounded-lg border border-[#E2E3DF] bg-white px-4 py-3 hover:border-[#F89728] hover:text-[#1B7576]"
                >
                  Praktikumsangebot →
                </Link>
                <Link
                  to="/pflegt-schaffae/freiwilligenarbeit"
                  className="rounded-lg border border-[#E2E3DF] bg-white px-4 py-3 hover:border-[#F89728] hover:text-[#1B7576]"
                >
                  Freiwilligenarbeit →
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link to="/pflegt-schaffae/arbeitgeberin" className="btn-primary">
                  <span>Arbeitgeberin kennenlernen</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link to="/pflegt-schaffae/freie-stellen" className="btn-petrol">
                  <span>Offene Stellen ansehen</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
