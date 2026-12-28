import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import ThinArrow from '../components/ThinArrow';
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
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      {/* Grosses Hauptfoto (scharfe Kanten, kein Rahmen) */}
      <div className="mb-14">
        <img
          src={location.heroImage}
          alt={`${location.fullName} Aussenansicht`}
          className="h-72 w-full object-cover sm:h-96 lg:h-[480px]"
        />
      </div>

      {/* Vorstellung Standort: Fakten links, Text rechts (wie bad-ammannsegg.ch) */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <img
            src={location.logo}
            alt={`Logo ${location.fullName}`}
            className="h-14 w-auto"
          />

          <dl className="mt-8 divide-y divide-[#DCDAD2] border-y border-[#DCDAD2]">
            {location.facts.map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-[12px] font-medium tracking-[0.14em] text-[#738832] uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[16px] text-[#21211F]">{fact.value}</dd>
              </div>
            ))}
            <div className="py-4">
              <dt className="text-[12px] font-medium tracking-[0.14em] text-[#738832] uppercase">
                Telefon
              </dt>
              <dd className="mt-1 text-[16px]">
                <a
                  href={location.address.phoneHref}
                  className="font-medium text-[#21211F] hover:text-[#C9731A]"
                >
                  {location.address.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <Link to="/kontakt" className="btn-amber w-full justify-center">
              Besichtigung vereinbaren
            </Link>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <span className="editorial-label">{location.claim}</span>
          <h2 className="mt-2 text-3xl font-light text-[#21211F] sm:text-4xl">
            {location.fullName}
          </h2>
          <p className="mt-5 text-[18px] leading-relaxed text-[#21211F]">{location.introText}</p>

          <ul className="mt-8 space-y-3 border-t border-[#DCDAD2] pt-6 text-[17px] text-[#575752]">
            {location.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9731A]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Zwei ergänzende Einblicke */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {location.galleryImages.slice(1, 3).map((img) => (
              <figure key={img.src}>
                <img
                  src={img.src}
                  alt={img.caption}
                  className="h-52 w-full object-cover"
                />
                <figcaption className="mt-2 text-[14px] text-[#575752]">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Rundgang inkl. Video-Platzhalter */}
      <section className="mt-20 border-t border-[#DCDAD2] pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="editorial-label">Rundgang</span>
            <h2 className="mt-2 text-2xl font-light text-[#21211F] sm:text-3xl">
              Ein erster Blick ins Haus
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
              {location.tourDescription}
            </p>
            <p className="mt-3 text-[16px] text-[#575752]">
              Noch besser lernen Sie uns persönlich kennen – kommen Sie gerne auf einen Kaffee
              vorbei.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative bg-[#21211F]">
              <img
                src={location.secondaryImage}
                alt={location.videoPlaceholderTitle}
                className="h-72 w-full object-cover opacity-65 sm:h-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <button
                  type="button"
                  onClick={() => setVideoNotice((prev) => !prev)}
                  className="btn-amber"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Rundgang-Video abspielen</span>
                </button>
                <p className="mt-4 text-[16px] font-medium text-white">
                  {location.videoPlaceholderTitle}
                </p>
                <p className="mt-1 max-w-md text-[14px] text-white/85">
                  {location.videoPlaceholderNote}
                </p>
                {videoNotice && (
                  <p className="mt-3 bg-[#21211F]/90 px-4 py-2 text-[14px] text-white">
                    Mockup-Platzhalter: Nach der Freigabe wird hier das Hausrundgang-Video
                    eingebunden.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lage & Anfahrt inkl. Drohnenaufnahme-Platzhalter */}
      <section className="mt-20 border-t border-[#DCDAD2] pt-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="editorial-label">Lage &amp; Anfahrt</span>
            <h2 className="mt-2 text-2xl font-light text-[#21211F] sm:text-3xl">
              So finden Sie zu uns
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
              {location.directions.summary}
            </p>

            <dl className="mt-8 divide-y divide-[#DCDAD2] border-y border-[#DCDAD2]">
              <div className="py-4">
                <dt className="text-[13px] font-medium tracking-[0.1em] text-[#738832] uppercase">
                  Adresse
                </dt>
                <dd className="mt-1 text-[16px] text-[#21211F]">
                  {location.name}, {location.address.street}, {location.address.zipCity}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[13px] font-medium tracking-[0.1em] text-[#738832] uppercase">
                  Öffentlicher Verkehr
                </dt>
                <dd className="mt-1 text-[16px] text-[#575752]">
                  {location.directions.publicTransport}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[13px] font-medium tracking-[0.1em] text-[#738832] uppercase">
                  Mit dem Auto
                </dt>
                <dd className="mt-1 text-[16px] text-[#575752]">{location.directions.car}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <span className="editorial-label">Umgebung von oben</span>
            <h3 className="mt-2 text-2xl font-light text-[#21211F]">
              {location.directions.dronePlaceholderTitle}
            </h3>
            <p className="mt-3 text-[16px] text-[#575752]">
              {location.directions.dronePlaceholderNote}
            </p>

            <div className="relative mt-6 border border-[#DCDAD2] bg-[#21211F]">
              <img
                src={location.heroImage}
                alt={location.directions.dronePlaceholderTitle}
                className="h-64 w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center text-white">
                <button
                  type="button"
                  onClick={() => setDroneNotice((prev) => !prev)}
                  className="btn-petrol"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Drohnenaufnahme ansehen</span>
                </button>
                {droneNotice && (
                  <p className="mt-3 bg-[#21211F]/90 px-4 py-2 text-[14px] text-white">
                    Mockup-Platzhalter: Die fertige Luftaufnahme wird hier nach Freigabe
                    eingebunden.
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
          eyebrow="Zusammenarbeit"
          title="Verbund PFLEGT LÄBE"
          lead="Kleine Häuser, die vor Ort familiär bleiben und im Hintergrund gemeinsam stark sind."
          breadcrumbs={[
            { label: 'Standorte', path: '/standorte' },
            { label: 'Verbund PFLEGT LÄBE' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-light text-[#21211F] sm:text-3xl">
                Persönlich vor Ort, fachlich gut vernetzt
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[#575752]">
                Ältere Menschen fühlen sich in kleinen, überschaubaren Häusern wohl. Gleichzeitig
                brauchen Pflege, Weiterbildung, Qualitätssicherung und Administration verlässliche
                Strukturen. Im Verbund PFLEGT LÄBE verbinden wir beides.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                Der Seniorenhof Iffwil und das Seniorenhuus Moosseedorf arbeiten eng zusammen und
                pflegen eine Partnerschaft mit weiteren regionalen Betrieben wie dem Alterssitz
                Buechibärg. So tauschen sich die Teams regelmässig aus und helfen einander bei
                Ferien- oder Kurzzeitplätzen unkompliziert aus.
              </p>

              <div className="mt-8 flex flex-wrap gap-6">
                <Link to="/standorte/seniorenhof-iffwil" className="text-arrow-link">
                  <span>Seniorenhof Iffwil</span>
                  <ThinArrow />
                </Link>
                <Link to="/standorte/seniorenhuus-moosseedorf" className="text-arrow-link">
                  <span>Seniorenhuus Moosseedorf</span>
                  <ThinArrow />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#DCDAD2] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="editorial-label">Was der Verbund bringt</p>
              <ul className="mt-4 space-y-4 text-[16px] text-[#575752]">
                <li>Überschaubare Hausgemeinschaften ohne anonymen Grossbetrieb</li>
                <li>Gemeinsame Weiterbildung und fachlicher Austausch zwischen den Teams</li>
                <li>Mehr Spielraum bei Ferien-, Tagesgast- oder kurzfristigen Aufenthalten</li>
                <li>Ausgezeichnet mit dem Innovationspreis von Curaviva Bern</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Standorte"
        title="Seniorenhof Iffwil & Seniorenhuus Moosseedorf"
        lead="Zwei Standorte in der Region Bern – im Dorf Iffwil und am Moossee."
        breadcrumbs={[{ label: 'Standorte' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Standorte Navigation" />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc) => (
            <article key={loc.id} className="flex flex-col">
              <img
                src={loc.heroImage}
                alt={loc.fullName}
                className="h-68 w-full object-cover"
              />
              <div className="mt-6">
                <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-12 w-auto" />
                <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                  {loc.shortDescription}
                </p>
                <p className="mt-4 border-t border-[#DCDAD2] pt-4 text-[15px] text-[#21211F]">
                  {loc.address.street}, {loc.address.zipCity} · Tel. {loc.address.phone}
                </p>
                <Link to={`/standorte/${loc.slug}`} className="text-arrow-link mt-4">
                  <span>Zur Standortseite</span>
                  <ThinArrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
