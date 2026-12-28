import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import Reveal from '../components/Reveal';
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
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <Reveal className="img-frame mb-14">
        <img
          src={location.heroImage}
          alt={`${location.fullName} Aussenansicht`}
          className="h-72 w-full object-cover sm:h-96 lg:h-[460px]"
        />
      </Reveal>

      {/* Vorstellung Standort */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <img src={location.logo} alt={`Logo ${location.fullName}`} className="h-14 w-auto" />

          <dl className="mt-6 divide-y divide-[#DADCDC] border-y border-[#DADCDC]">
            {location.facts.map((fact) => (
              <div key={fact.label} className="py-3.5">
                <dt className="text-sm font-semibold text-[#525454]">{fact.label}</dt>
                <dd className="mt-0.5 text-[16px] text-[#21211F]">{fact.value}</dd>
              </div>
            ))}
            <div className="py-3.5">
              <dt className="text-sm font-semibold text-[#525454]">Telefon</dt>
              <dd className="mt-0.5 text-[16px]">
                <a
                  href={location.address.phoneHref}
                  className="font-semibold text-[#1B7576] hover:underline"
                >
                  {location.address.phone}
                </a>
              </dd>
            </div>
          </dl>

          <Link to="/kontakt" className="link-inline mt-4">
            Besichtigung vereinbaren →
          </Link>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <h2 className="text-2xl font-semibold text-[#1B7576] sm:text-3xl">
            {location.fullName} – {location.claim}
          </h2>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-[#21211F]">
            {location.introText}
          </p>

          <ul className="mt-6 list-disc space-y-2 border-t border-[#DADCDC] pl-5 pt-6 text-[17px] text-[#525454]">
            {location.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {location.galleryImages.slice(1).map((img) => (
              <figure key={img.src}>
                <div className="img-frame">
                  <img src={img.src} alt={img.caption} className="h-48 w-full object-cover" />
                </div>
                <figcaption className="mt-2 text-sm text-[#525454]">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Rundgang inkl. Video-Platzhalter */}
      <section className="mt-16 border-t border-[#DADCDC] pt-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-2xl font-semibold text-[#1B7576]">Rundgang durch das Haus</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
              {location.tourDescription}
            </p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="img-frame relative bg-[#21211F]">
              <img
                src={location.secondaryImage}
                alt={location.videoPlaceholderTitle}
                className="h-72 w-full object-cover opacity-70 sm:h-80"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-white">
                <p className="text-lg font-semibold">{location.videoPlaceholderTitle}</p>
                <p className="mt-1 max-w-lg text-sm text-white/90">
                  {location.videoPlaceholderNote}
                </p>
                <button
                  type="button"
                  onClick={() => setVideoNotice((prev) => !prev)}
                  className="btn-primary mt-4"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Video abspielen</span>
                </button>
                {videoNotice && (
                  <p className="mt-3 bg-black/80 px-3 py-2 text-sm text-white">
                    Mockup-Platzhalter: Hier wird nach Freigabe das Rundgang-Video eingebunden.
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lage & Anfahrt inkl. Drohnenaufnahme-Platzhalter */}
      <section className="mt-16 border-t border-[#DADCDC] pt-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="text-2xl font-semibold text-[#1B7576]">Lage &amp; Anfahrt</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
              {location.directions.summary}
            </p>

            <dl className="mt-6 divide-y divide-[#DADCDC] border-y border-[#DADCDC]">
              <div className="py-3.5">
                <dt className="text-sm font-semibold text-[#525454]">Adresse</dt>
                <dd className="mt-0.5 text-[16px] text-[#21211F]">
                  {location.name}, {location.address.street}, {location.address.zipCity}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-sm font-semibold text-[#525454]">Öffentlicher Verkehr</dt>
                <dd className="mt-0.5 text-[16px] text-[#525454]">
                  {location.directions.publicTransport}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-sm font-semibold text-[#525454]">Mit dem Auto</dt>
                <dd className="mt-0.5 text-[16px] text-[#525454]">{location.directions.car}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <h3 className="text-xl font-semibold text-[#1B7576]">
              {location.directions.dronePlaceholderTitle}
            </h3>
            <p className="mt-2 text-[16px] text-[#525454]">
              {location.directions.dronePlaceholderNote}
            </p>

            <div className="img-frame relative mt-5 bg-[#21211F]">
              <img
                src={location.heroImage}
                alt={location.directions.dronePlaceholderTitle}
                className="h-64 w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-white">
                <button
                  type="button"
                  onClick={() => setDroneNotice((prev) => !prev)}
                  className="btn-primary"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Drohnenaufnahme ansehen</span>
                </button>
                {droneNotice && (
                  <p className="mt-3 bg-black/80 px-3 py-2 text-sm text-white">
                    Mockup-Platzhalter: Die fertige Luftaufnahme wird hier nach Freigabe
                    eingebunden.
                  </p>
                )}
              </div>
            </div>
          </Reveal>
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
          title="Verbund PFLEGT LÄBE"
          lead="Kleine Häuser, die vor Ort familiär bleiben und im Hintergrund gemeinsam stark sind."
          breadcrumbs={[
            { label: 'Standorte', path: '/standorte' },
            { label: 'Verbund PFLEGT LÄBE' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="text-2xl font-semibold text-[#1B7576]">
                Persönlich vor Ort, fachlich gut vernetzt
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
                Ältere Menschen fühlen sich in kleinen, überschaubaren Häusern wohl. Gleichzeitig
                brauchen Pflege, Weiterbildung, Qualitätssicherung und Administration verlässliche
                Strukturen. Im Verbund PFLEGT LÄBE verbinden wir beides.
              </p>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
                Der Seniorenhof Iffwil und das Seniorenhuus Moosseedorf arbeiten eng zusammen und
                pflegen eine Partnerschaft mit weiteren regionalen Betrieben wie dem Alterssitz
                Buechibärg. So tauschen sich die Teams regelmässig aus und helfen einander bei
                Ferien- oder Kurzzeitplätzen unkompliziert aus.
              </p>
            </Reveal>

            <Reveal
              delay={100}
              className="border-t border-[#DADCDC] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            >
              <h3 className="text-lg font-semibold text-[#21211F]">Vorteile im Verbund</h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[16px] text-[#525454]">
                <li>Überschaubare Hausgemeinschaften ohne anonymen Grossbetrieb</li>
                <li>Gemeinsame Weiterbildung und fachlicher Austausch zwischen den Teams</li>
                <li>Mehr Spielraum bei Ferien-, Tagesgast- oder kurzfristigen Aufenthalten</li>
                <li>Ausgezeichnet mit dem Innovationspreis von Curaviva Bern</li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120} className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure>
              <div className="img-frame">
                <img
                  src="./images/seniorenhof-aussen.jpg"
                  alt="Seniorenhof Iffwil"
                  className="h-52 w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-[#525454]">
                Seniorenhof Iffwil – im Dorf
              </figcaption>
            </figure>
            <figure>
              <div className="img-frame">
                <img
                  src="./images/seniorenhuus-aussen.jpg"
                  alt="Seniorenhuus Moosseedorf"
                  className="h-52 w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-[#525454]">
                Seniorenhuus Moosseedorf – am Moossee
              </figcaption>
            </figure>
            <figure>
              <div className="img-frame">
                <img
                  src="./images/gartenfest-sommer.jpg"
                  alt="Gemeinsames Sommerfest im Hofgarten"
                  className="h-52 w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-[#525454]">
                Gemeinsame Feste und Austausch im Verbund
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Unsere Standorte"
        lead="Seniorenhof Iffwil und Seniorenhuus Moosseedorf – zwei Standorte in der Region Bern."
        breadcrumbs={[{ label: 'Standorte' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc, index) => (
            <Reveal key={loc.id} delay={index * 100}>
              <article className="tile-interactive overflow-hidden rounded-sm border border-[#DADCDC] bg-white">
                <div className="img-frame">
                  <img src={loc.heroImage} alt={loc.fullName} className="h-64 w-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
                    <h2 className="text-2xl font-semibold text-[#1B7576]">{loc.fullName}</h2>
                    <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-11 w-auto shrink-0" />
                  </div>
                  <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#525454]">
                    {loc.shortDescription}
                  </p>
                  <p className="mt-4 text-[15px] text-[#21211F]">
                    {loc.address.street}, {loc.address.zipCity} · Tel. {loc.address.phone}
                  </p>
                  <Link to={`/standorte/${loc.slug}`} className="link-inline mt-3">
                    Zum {loc.fullName} →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
