import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bus,
  Car,
  CheckCircle2,
  Compass,
  MapPin,
  Network,
  Phone,
  PlayCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import { LOCATIONS } from '../data/locations';

const TABS = [
  { label: 'Alle Standorte', path: '/standorte' },
  { label: 'Seniorenhof Iffwil', path: '/standorte/seniorenhof-iffwil' },
  { label: 'Seniorenhuus Moosseedorf', path: '/standorte/seniorenhuus-moosseedorf' },
  { label: 'Verbund PFLEGT LÄBE', path: '/standorte/verbund-pflegt-laebe' },
];

function LocationDetail({ location }) {
  const [videoNotice, setVideoNotice] = useState(false);
  const [droneNotice, setDroneNotice] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Vorstellung Standort */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex rounded-xl bg-[#EAEAEA] px-5 py-3">
            <img
              src={location.logo}
              alt={`Logo ${location.fullName}`}
              className="h-14 w-auto"
            />
          </div>
          <h2 className="text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
            Willkommen im {location.fullName}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
            {location.introText}
          </p>

          <ul className="mt-6 space-y-3">
            {location.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-[#21211F]">
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/kontakt" className="btn-primary">
              <span>Besichtigung vereinbaren</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a href={location.address.phoneHref} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Tel. {location.address.phone}</span>
            </a>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#E2E3DF] shadow-xs">
            <img
              src={location.heroImage}
              alt={`${location.fullName} – Hauptansicht`}
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {location.galleryImages.slice(1, 3).map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-xl border border-[#E2E3DF] bg-[#F8F8F6]"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="h-40 w-full object-cover"
                />
                <figcaption className="px-3 py-2 text-xs text-[#525450]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Rundgang inkl. Video-Platzhalter */}
      <section className="mt-16 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FEF4E7] px-3.5 py-1 text-sm font-bold text-[#A65604]">
              Rundgang
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
              Einblick ins Haus – virtueller Rundgang
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525450]">
              {location.tourDescription}
            </p>
            <p className="mt-4 text-base text-[#21211F]">
              Am besten spüren Sie unsere Atmosphäre bei einem persönlichen Besuch vor Ort –
              gerne bei einer Tasse Kaffee.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4D7D8] bg-[#21211F]">
              <img
                src={location.secondaryImage}
                alt={location.videoPlaceholderTitle}
                className="h-72 w-full object-cover opacity-65 sm:h-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <button
                  type="button"
                  onClick={() => setVideoNotice((prev) => !prev)}
                  className="group inline-flex min-h-[56px] items-center gap-3 rounded-full bg-[#F89728] px-6 py-3 text-base font-bold text-[#21211F] shadow-md transition-colors hover:bg-[#E58315]"
                >
                  <PlayCircle className="h-7 w-7" aria-hidden="true" />
                  <span>Rundgang-Video abspielen</span>
                </button>
                <p className="mt-4 max-w-md text-base font-bold text-white drop-shadow-xs">
                  {location.videoPlaceholderTitle}
                </p>
                <p className="mt-1 max-w-lg text-sm text-white/90">
                  {location.videoPlaceholderNote}
                </p>
                {videoNotice && (
                  <p className="mt-3 rounded-lg bg-[#1B7576] px-4 py-2 text-sm font-medium text-white">
                    Mockup-Hinweis: Hier startet nach der Finalisierung das eingebettete Hausrundgang-Video.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lage & Anfahrt inkl. Drohnenaufnahme-Platzhalter */}
      <section className="mt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E2E3DF] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-6">
            <span className="inline-block rounded-full bg-[#F4F8E0] px-3.5 py-1 text-sm font-bold text-[#4B5B0E]">
              Lage &amp; Anfahrt
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
              So finden Sie uns
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525450]">
              {location.directions.summary}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-xl bg-[#F8F8F6] p-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[#21211F]">Adresse</h3>
                  <p className="text-base text-[#525450]">
                    {location.name}, {location.address.street}, {location.address.zipCity}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-[#F8F8F6] p-4">
                <Bus className="mt-1 h-5 w-5 shrink-0 text-[#1B7576]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[#21211F]">Öffentlicher Verkehr</h3>
                  <p className="text-base text-[#525450]">{location.directions.publicTransport}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-[#F8F8F6] p-4">
                <Car className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[#21211F]">Mit dem Auto</h3>
                  <p className="text-base text-[#525450]">{location.directions.car}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Drohnenaufnahme-Platzhalter */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E3DF] bg-[#EAF4F4]/60 p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-sm font-bold text-[#1B7576] ring-1 ring-[#1B7576]/30">
                <Compass className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                <span>Drohnenaufnahme &amp; Umgebung</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold text-[#1B7576]">
                {location.directions.dronePlaceholderTitle}
              </h3>
              <p className="mt-2 text-base text-[#525450]">
                {location.directions.dronePlaceholderNote}
              </p>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-xl border-2 border-dashed border-[#1B7576]/40 bg-white">
              <img
                src={location.heroImage}
                alt={location.directions.dronePlaceholderTitle}
                className="h-60 w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1B7576]/45 p-5 text-center text-white">
                <button
                  type="button"
                  onClick={() => setDroneNotice((prev) => !prev)}
                  className="btn-primary"
                >
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Drohnenaufnahme ansehen</span>
                </button>
                {droneNotice && (
                  <p className="mt-3 rounded-lg bg-[#21211F]/90 px-4 py-2 text-sm text-white">
                    Mockup-Platzhalter: Die fertige Luftaufnahme wird hier nach Freigabe eingebunden.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function StandortePage({ section = 'uebersicht' }) {
  if (section === 'seniorenhof-iffwil') {
    const loc = LOCATIONS.iffwil;
    return (
      <div>
        <PageHeader
          eyebrow={loc.claim}
          badge={loc.address.zipCity}
          title={loc.fullName}
          lead={loc.shortDescription}
          breadcrumbs={[
            { label: 'Standorte', path: '/standorte' },
            { label: loc.fullName },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />
        <LocationDetail location={loc} />
      </div>
    );
  }

  if (section === 'seniorenhuus-moosseedorf') {
    const loc = LOCATIONS.moosseedorf;
    return (
      <div>
        <PageHeader
          eyebrow={loc.claim}
          badge={loc.address.zipCity}
          title={loc.fullName}
          lead={loc.shortDescription}
          breadcrumbs={[
            { label: 'Standorte', path: '/standorte' },
            { label: loc.fullName },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />
        <LocationDetail location={loc} />
      </div>
    );
  }

  if (section === 'verbund-pflegt-laebe') {
    return (
      <div>
        <PageHeader
          eyebrow="Gemeinsam stark"
          title="Verbund PFLEGT LÄBE"
          lead="Kleine, familiäre Häuser verbunden durch ein gemeinsames Qualitäts- und Menschenbild – vom Moossee über Iffwil bis in den Buechibärg."
          breadcrumbs={[
            { label: 'Standorte', path: '/standorte' },
            { label: 'Verbund PFLEGT LÄBE' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <Network className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                <span>Überschaubar vor Ort – stark im Verbund</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
                Bewohnerinnen und Bewohner schätzen kleine, persönliche Häuser, in denen man sich
                kennt. Gleichzeitig erfordern Pflegequalität, Weiterbildung, Küche und
                Administration professionelle Strukturen. Genau diese Balance löst unser{' '}
                <strong>Verbund PFLEGT LÄBE</strong>.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525450]">
                Der Seniorenhof Iffwil und das Seniorenhuus Moosseedorf arbeiten unter dem Dach der
                Senecasa AG eng zusammen und pflegen zudem eine bewährte Partnerschaft mit
                regionalen Betrieben wie dem Alterssitz Buechibärg. So profitieren Bewohnende und
                Mitarbeitende von geteiltem Fachwissen – ohne die familiäre Atmosphäre zu verlieren.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/standorte/seniorenhof-iffwil" className="btn-primary">
                  <span>Seniorenhof Iffwil</span>
                </Link>
                <Link to="/standorte/seniorenhuus-moosseedorf" className="btn-petrol">
                  <span>Seniorenhuus Moosseedorf</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#1B7576]">Vorteile unseres Verbunds</h3>
                <ul className="mt-4 space-y-3 text-base text-[#21211F]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                    <span>Persönliche, überschaubare Hausgemeinschaften an jedem Standort</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                    <span>Gemeinsame Weiterbildung, Fachaustausch und hohe Pflegequalität</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                    <span>Flexible Angebote bei Ferien-, Tagesgast- oder Kurzzeitplätzen</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                    <span>Ausgezeichnet mit dem Innovationspreis von Curaviva Bern</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard-Übersicht Standorte
  return (
    <div>
      <PageHeader
        eyebrow="Standorte"
        title="Zwei Standorte – ein gemeinsames Versprechen"
        lead="PFLEGT LÄBE IM DORF UND AM SEE: Lernen Sie den Seniorenhof Iffwil und das Seniorenhuus Moosseedorf näher kennen."
        breadcrumbs={[{ label: 'Standorte' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc) => (
            <article
              key={loc.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E3DF] bg-white shadow-xs"
            >
              <img
                src={loc.heroImage}
                alt={loc.fullName}
                className="h-64 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-12 w-auto" />
                  <p className="mt-4 text-base leading-relaxed text-[#525450]">
                    {loc.shortDescription}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[#1B7576]">
                    {loc.address.street}, {loc.address.zipCity} · Tel. {loc.address.phone}
                  </p>
                </div>
                <div className="mt-6">
                  <Link to={`/standorte/${loc.slug}`} className="btn-primary">
                    <span>Mehr zum {loc.name}</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
