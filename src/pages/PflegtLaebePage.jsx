import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  Coffee,
  HeartHandshake,
  Home,
  PawPrint,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import { HEALTH_WELLNESS_OFFERS } from '../data/content';

const TABS = [
  { label: 'Übersicht', path: '/pflegt-laebe' },
  { label: 'Pflege & Betreuung', path: '/pflegt-laebe/pflege-betreuung' },
  { label: 'Betreutes Wohnen', path: '/pflegt-laebe/betreutes-wohnen' },
  { label: 'Tagesgastangebot', path: '/pflegt-laebe/tagesgastangebot' },
  { label: 'Ferien & Schnuppern', path: '/pflegt-laebe/ferien-schnupperaufenthalt' },
  { label: 'Alltagsgestaltung', path: '/pflegt-laebe/alltagsgestaltung' },
  { label: 'Gesundheit & Wohlfühlen', path: '/pflegt-laebe/gesundheit-wohlfuehlergaenzungen' },
  { label: 'Tierisches', path: '/pflegt-laebe/tierisches' },
  { label: 'Kaffee & Gastronomie', path: '/pflegt-laebe/kaffee-gastronomie' },
];

const OFFER_SECTIONS = {
  'pflege-betreuung': {
    title: 'Pflege & Betreuung',
    lead: 'Würdevolle, individuelle Pflege rund um die Uhr – in einer Atmosphäre, die sich nach Zuhause anfühlt.',
    image: '/images/ausblick-fenster.jpg',
    imageAlt: 'Sonniges Fenster mit Ausblick auf den Hofgarten',
    icon: HeartHandshake,
    paragraphs: [
      'Im Seniorenhof Iffwil und im Seniorenhuus Moosseedorf begleiten wir Menschen mit unterschiedlichem Pflege- und Betreuungsbedarf – von leichter Unterstützung im Alltag bis hin zur umfassenden Pflege und einfühlsamen Begleitung am Lebensende.',
      'Unser Pflegeteam arbeitet nach dem Prinzip der Bezugspflege. So entstehen Vertrauen, Kontinuität und echte Beziehungen – auch im engen, offenen Austausch mit den Angehörigen.',
    ],
    bullets: [
      '24-Stunden-Pflege und Präsenz durch qualifizierte Fachpersonen',
      'Helle Einzelzimmer / Pflegestudios mit eigenem Bad und Notrufsystem',
      'Persönliche Einrichtung mit eigenen Möbeln und liebgewonnenen Erinnerungsstücken',
      'Respektvolle Begleitung auch bei Demenz und in der Palliative Care',
    ],
  },
  'betreutes-wohnen': {
    title: 'Betreutes Wohnen',
    lead: 'Eigenständig in den eigenen vier Wänden leben – mit der beruhigenden Gewissheit, dass Hilfe jederzeit nah ist.',
    image: '/images/stoeckli-garten.jpg',
    imageAlt: 'Historisches Stöckli mit blühendem Obstbaum im Garten',
    icon: Home,
    paragraphs: [
      'Unsere Seniorenwohnungen im Seniorenhof Iffwil (im Hof und im charmanten Stöckli) sowie im Seniorenhuus Moosseedorf richten sich an Menschen, die selbstständig wohnen möchten, aber die Nähe zur Gemeinschaft und Sicherheit schätzen.',
      'Sie bestimmen selbst, welche Dienstleistungen Sie nutzen: vom Notrufsystem über Mittagessen im Hofcafé bis hin zur Wohnungsreinigung oder gezielter Pflegeunterstützung.',
    ],
    bullets: [
      'Ruhige, altersgerechte 1.5- bis 2-Zimmer-Wohnungen',
      '24-Stunden-Notrufanbindung an unser Pflegeteam im Haus',
      'Wählbare Servicepakete für Mahlzeiten, Wäsche und Reinigung',
      'Teilnahme an allen Anlässen, Ausflügen und Gemeinschaftsangeboten',
    ],
  },
  tagesgastangebot: {
    title: 'Tagesgastangebot',
    lead: 'Gemeinschaft erleben, den Tag sinnvoll gestalten und pflegende Angehörige verlässlich entlasten.',
    image: '/images/bewohner-gemeinschaft.jpg',
    imageAlt: 'Fröhliche Gemeinschaft am Tisch beim gemeinsamen Nachmittag',
    icon: Sun,
    paragraphs: [
      'Als Tagesgast verbringen Sie einzelne oder mehrere Wochentage in unserer Hausgemeinschaft – ganz ohne Umzug. Sie geniessen frisch gekochte Mahlzeiten, anregende Gesellschaft, liebevolle Begleitung und bei Bedarf eine ruhige Rückzugsmöglichkeit.',
      'Für Angehörige schafft unser Tagesgastangebot wertvolle Verschnaufpausen im Alltag – mit dem guten Gefühl, ihre Liebsten in besten Händen zu wissen.',
    ],
    bullets: [
      'Flexibel buchbar für einzelne halbe oder ganze Tage',
      'Inklusive Mittagessen, Zvieri, Getränken und Alltagsaktivitäten',
      'Ruhemöglichkeit und professionelle pflegerische Begleitung nach Bedarf',
      'Auf Wunsch auch Kombination mit Übernachtung (2-Tages-Aufenthalt)',
    ],
  },
  'ferien-schnupperaufenthalt': {
    title: 'Ferien- oder Schnupperaufenthalt',
    lead: 'Erholung nach einem Spitalaufenthalt, Entlastung während der Ferienzeit oder ein unverbindliches Kennenlernen.',
    image: '/images/seniorenhuus-garten.jpg',
    imageAlt: 'Freundlicher Eingangsbereich und Garten des Seniorenhuus',
    icon: CalendarHeart,
    paragraphs: [
      'Manchmal braucht es für einige Tage oder Wochen ein wenig mehr Unterstützung – etwa zur Genesung, wenn Angehörige verreisen oder einfach, um das Leben im Seniorenhof oder Seniorenhuus unverbindlich auszuprobieren.',
      'Unsere möblierten Ferienzimmer bieten Ihnen vollen Komfort, persönliche Pflege und herzlichen Anschluss an die Hausgemeinschaft.',
    ],
    bullets: [
      'Aufenthalte ab wenigen Tagen bis zu mehreren Wochen möglich',
      'Vollständig und gemütlich eingerichtetes Zimmer mit eigenem Bad',
      'Alle Mahlzeiten, Pflegeleistungen und Alltagsangebote inklusive',
      'Ideal als entspannter Schritt vor einem späteren definitiven Einzug',
    ],
  },
  alltagsgestaltung: {
    title: 'Alltagsgestaltung',
    lead: 'Lebendige Tage voller kleiner Freuden: gemeinsam kochen, basteln, singen, ausfliegen oder einfach die Sonne geniessen.',
    image: '/images/alltag-ausflug.jpg',
    imageAlt: 'Bewohnerinnen und Bewohner bei einem fröhlichen Ausflug im Grünen mit Hund',
    icon: Sparkles,
    paragraphs: [
      'Alltagsgestaltung bedeutet bei uns kein straffes Unterhaltungsprogramm, sondern echte Teilhabe am Leben. Wir richten uns nach den Jahreszeiten, den Interessen der Bewohnenden und dem, was gerade Freude macht.',
      'Ob ein Ausflug an den Moossee, gemeinsames Backen, Jassen, Gedächtnistraining, Gartenarbeit oder ein spontaner Schwatz auf der Gartenbank – Mitmachen ist immer freiwillig und herzlich willkommen.',
    ],
    bullets: [
      'Begleitete Spaziergänge und Ausflüge in die nähere Umgebung',
      'Jahreszeitliche Feste, Musiknachmittage und kreatives Gestalten',
      'Einbezug in vertraute Alltagstätigkeiten wie Kochen, Backen oder Gartenpflege',
      'Raum für persönliche Hobbys, Lesen und ruhige Momente',
    ],
  },
  tierisches: {
    title: 'Tierisches',
    lead: 'Tiere berühren Herzen, schenken Nähe und bringen spontane Lebensfreude in unseren Alltag.',
    image: '/images/tierisches-kaninchen.jpg',
    imageAlt: 'Bewohner am Kaffeetisch mit kleinem schwarzem Zwergkaninchen',
    icon: PawPrint,
    paragraphs: [
      'Wer einmal gesehen hat, wie ein freundlicher Hund oder ein zutrauliches Zwergkaninchen ein Lächeln ins Gesicht zaubert, weiss um die besondere Kraft tierischer Begegnungen.',
      'In unseren Häusern sind gut erzogene Besuchshunde von Angehörigen sowie regelmässige Tierbesuche herzlich willkommen. In Iffwil gehören auch das ländliche Umfeld und die Natur direkt vor der Haustür zum täglichen Erleben.',
    ],
    bullets: [
      'Regelmässige, liebevoll begleitete Tierbesuche in der Gemeinschaft',
      'Besuchshunde von Angehörigen und Mitarbeitenden sind herzlich willkommen',
      'Spürbar beruhigende, aktivierende und verbindende Wirkung im Alltag',
      'Mitbringen eigener Haustiere nach persönlicher Absprache prüfbar',
    ],
  },
  'kaffee-gastronomie': {
    title: 'Kaffee und Gastronomie',
    lead: 'Frisch gekocht, regional verwurzelt und offen für alle: unser Hofcafé in Iffwil und die Gartenstube in Moosseedorf.',
    image: '/images/hofcafe-innen.jpg',
    imageAlt: 'Helles Hofcafé mit frischen Tulpen und gedeckten Tischen',
    icon: Coffee,
    paragraphs: [
      'Essen und Trinken halten Leib und Seele zusammen. In unserer eigenen Hofküche wird täglich frisch, abwechslungsreich und mit saisonalen Zutaten aus der Region gekocht – liebevoll abgestimmt auf die Wünsche und Bedürfnisse unserer Bewohnerinnen und Bewohner.',
      'Unser öffentliches Hofcafé in Iffwil und die gemütliche Gartenstube in Moosseedorf laden Angehörige, Nachbarn und Spaziergänger herzlich zum Verweilen ein – auf einen feinen Kaffee, ein Stück hausgemachten Kuchen oder ein gemütliches Mittagessen.',
    ],
    bullets: [
      'Täglich frisch zubereitete, saisonale Schweizer Küche aus der eigenen Hofküche',
      'Berücksichtigung individueller Diäten, Vorlieben und Unverträglichkeiten',
      'Offenes Hofcafé mit sonnigem Hofgarten für Bewohner, Angehörige und Dorfgäste',
      'Festliche Menüs an Feiertagen und auf Wunsch für Familienanlässe',
    ],
  },
};

export default function PflegtLaebePage({ section = 'uebersicht' }) {
  // Spezialseite: Gesundheit & Wohlfühlergänzungen
  if (section === 'gesundheit-wohlfuehlergaenzungen') {
    return (
      <div>
        <PageHeader
          eyebrow="PFLEGT LÄBE"
          title="Gesundheit & Wohlfühlergänzungen"
          lead="Ganzheitlich begleitet: Von der ärztlichen Versorgung über sanfte Naturheilpraktik bis zu Physiotherapie, Fusspflege und Coiffeur direkt im Haus."
          breadcrumbs={[
            { label: 'PFLEGT LÄBE', path: '/pflegt-laebe' },
            { label: 'Gesundheit & Wohlfühlergänzungen' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT LÄBE" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HEALTH_WELLNESS_OFFERS.map((offer, index) => (
              <article
                key={offer.title}
                className={`rounded-2xl border border-[#E2E3DF] border-t-4 bg-white p-6 shadow-2xs ${
                  index % 2 === 0 ? 'border-t-[#F89728]' : 'border-t-[#BED73B]'
                }`}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF4F4] text-[#1B7576]">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#1B7576]">{offer.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#525450]">
                  {offer.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1B7576]">
              Organisation ohne Aufwand für Sie
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#525450]">
              Unser Team koordiniert auf Wunsch sämtliche Termine mit Hausärztinnen,
              Therapeutinnen, Podologie und Coiffeuse direkt vor Ort – damit Sie sich entspannt
              zurücklehnen können.
            </p>
            <Link to="/kontakt" className="btn-primary mt-5">
              <span>Persönlich beraten lassen</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Einzelne Angebots-Unterseite
  if (section !== 'uebersicht' && OFFER_SECTIONS[section]) {
    const content = OFFER_SECTIONS[section];
    const Icon = content.icon;
    return (
      <div>
        <PageHeader
          eyebrow="PFLEGT LÄBE"
          title={content.title}
          lead={content.lead}
          breadcrumbs={[
            { label: 'PFLEGT LÄBE', path: '/pflegt-laebe' },
            { label: content.title },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT LÄBE" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF4E7] text-[#A65604]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#21211F]">
                {content.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6">
                <h2 className="text-xl font-bold text-[#1B7576]">Das erwartet Sie bei uns</h2>
                <ul className="mt-4 space-y-3">
                  {content.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-base text-[#21211F]">
                      <CheckCircle2
                        className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/kontakt" className="btn-primary">
                  <span>Unverbindlich anfragen</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link to="/aktuelles/freie-angebote" className="btn-outline">
                  <span>Aktuell freie Plätze ansehen</span>
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E3DF] shadow-xs">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  className="h-80 w-full object-cover sm:h-96"
                />
              </div>
              <div className="rounded-xl border border-[#BED73B] bg-[#F4F8E0]/60 p-6">
                <h3 className="text-lg font-bold text-[#21211F]">
                  Haben Sie Fragen zu diesem Angebot?
                </h3>
                <p className="mt-2 text-base text-[#525450]">
                  Wir nehmen uns gerne Zeit für ein persönliches Gespräch – telefonisch oder bei
                  einem Besuch in Iffwil oder Moosseedorf.
                </p>
                <div className="mt-4 space-y-1 text-sm font-bold text-[#1B7576]">
                  <p>Seniorenhof Iffwil: 031 761 09 55</p>
                  <p>Seniorenhuus Moosseedorf: 031 859 57 34</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Übersicht PFLEGT LÄBE
  const overviewCards = [
    { ...OFFER_SECTIONS['pflege-betreuung'], path: '/pflegt-laebe/pflege-betreuung' },
    { ...OFFER_SECTIONS['betreutes-wohnen'], path: '/pflegt-laebe/betreutes-wohnen' },
    { ...OFFER_SECTIONS.tagesgastangebot, path: '/pflegt-laebe/tagesgastangebot' },
    { ...OFFER_SECTIONS['ferien-schnupperaufenthalt'], path: '/pflegt-laebe/ferien-schnupperaufenthalt' },
    { ...OFFER_SECTIONS.alltagsgestaltung, path: '/pflegt-laebe/alltagsgestaltung' },
    {
      title: 'Gesundheit & Wohlfühlergänzungen',
      lead: 'Medizinische Betreuung, Naturheilpraktik, Physiotherapie, Fusspflege und Coiffeur unter einem Dach.',
      image: '/images/gartenfest-sommer.jpg',
      imageAlt: 'Sonniger Garten im Seniorenhof',
      path: '/pflegt-laebe/gesundheit-wohlfuehlergaenzungen',
    },
    { ...OFFER_SECTIONS.tierisches, path: '/pflegt-laebe/tierisches' },
    { ...OFFER_SECTIONS['kaffee-gastronomie'], path: '/pflegt-laebe/kaffee-gastronomie' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="PFLEGT LÄBE"
        title="Unser Angebot für ein lebenswertes Alter"
        lead="Von liebevoller Langzeitpflege über betreutes Wohnen und Tagesgastplätze bis zu unserem offenen Hofcafé – entdecken Sie alle Angebote unserer beiden Häuser."
        breadcrumbs={[{ label: 'PFLEGT LÄBE' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT LÄBE" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {overviewCards.map((card) => (
            <Link
              key={card.path}
              to={card.path}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E3DF] bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="text-xl font-bold text-[#1B7576] group-hover:text-[#21211F]">
                    {card.title}
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                    {card.lead}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-base font-bold text-[#1B7576]">
                  <span>Details ansehen</span>
                  <ArrowRight className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
