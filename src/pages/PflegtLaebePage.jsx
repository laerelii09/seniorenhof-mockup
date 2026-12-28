import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import ThinArrow from '../components/ThinArrow';
import { HEALTH_WELLNESS_OFFERS } from '../data/content';
import { LOCATIONS } from '../data/locations';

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
    lead: 'Ruhige, verlässliche Pflege rund um die Uhr – abgestimmt auf das, was jede Bewohnerin und jeder Bewohner braucht.',
    image: '/images/ausblick-fenster.jpg',
    imageAlt: 'Blick durch das Holzfenster auf den grünen Garten',
    paragraphs: [
      'Im Seniorenhof Iffwil und im Seniorenhuus Moosseedorf begleiten wir Menschen mit unterschiedlichem Pflegebedarf – von kleiner Hilfe im Alltag bis zur umfassenden Pflege und einer ruhigen Begleitung in der letzten Lebensphase.',
      'Unsere Pflegenden betreuen ihre festen Gruppen. So entstehen Vertrauen und Kontinuität – und auch Angehörige wissen immer, an wen sie sich wenden können.',
    ],
    bullets: [
      'Pflege und Präsenz rund um die Uhr durch ausgebildete Fachpersonen',
      'Helle Einzelzimmer mit eigenem Bad und Notruf',
      'Eigene Möbel und persönliche Gegenstände sind sehr willkommen',
      'Einfühlsame Begleitung auch bei Demenz und in der Palliative Care',
    ],
  },
  'betreutes-wohnen': {
    title: 'Betreutes Wohnen',
    lead: 'Eigenständig in der eigenen Wohnung leben – und wissen, dass im Haus jemand da ist, wenn man Hilfe braucht.',
    image: '/images/stoeckli-garten.jpg',
    imageAlt: 'Das Stöckli mit blühendem Obstbaum im Garten',
    paragraphs: [
      'Unsere Wohnungen im Hof, im Stöckli in Iffwil und im Seniorenhuus Moosseedorf eignen sich für Menschen, die noch selbstständig sind, sich aber mehr Sicherheit und gelegentliche Gesellschaft wünschen.',
      'Sie entscheiden selbst, welche Leistungen Sie beziehen möchten: vom Notruf über das Mittagessen im Hofcafé bis zur Wohnungsreinigung oder Pflegeunterstützung.',
    ],
    bullets: [
      'Ruhige, altersgerechte 1.5- bis 2-Zimmer-Wohnungen',
      '24-Stunden-Notruf direkt zum Pflegeteam im Haus',
      'Frei wählbare Leistungen für Mahlzeiten, Wäsche und Reinigung',
      'Offene Teilnahme an Anlässen, Ausflügen und im Hofcafé',
    ],
  },
  tagesgastangebot: {
    title: 'Tagesgastangebot',
    lead: 'Einzelne Tage in guter Gesellschaft verbringen – und pflegende Angehörige gezielt entlasten.',
    image: '/images/bewohner-gemeinschaft.jpg',
    imageAlt: 'Bewohnerinnen und Betreuerin beim gemeinsamen Nachmittag am Tisch',
    paragraphs: [
      'Als Tagesgast kommen Sie an einem oder mehreren Wochentagen zu uns, ohne umzuziehen. Sie essen mit uns zu Mittag, trinken am Nachmittag einen Kaffee, machen bei Lust und Laune bei den Aktivitäten mit und können sich zwischendurch ausruhen.',
      'Für Angehörige bedeutet das ein paar verlässliche Stunden für sich – mit der Ruhe, dass ihre Liebsten gut aufgehoben sind.',
    ],
    bullets: [
      'Einzelne halbe oder ganze Wochentage buchbar',
      'Mittagessen, Zvieri, Getränke und Begleitung im Alltag inbegriffen',
      'Ruhemöglichkeit und pflegerische Unterstützung bei Bedarf',
      'Auf Wunsch auch als 2-Tages-Aufenthalt mit Übernachtung',
    ],
  },
  'ferien-schnupperaufenthalt': {
    title: 'Ferien- oder Schnupperaufenthalt',
    lead: 'Für ein paar Tage oder Wochen zu uns kommen – zur Erholung, als Entlastung oder zum unverbindlichen Kennenlernen.',
    image: '/images/seniorenhuus-garten.jpg',
    imageAlt: 'Eingangsbereich und Garten des Seniorenhuus in Moosseedorf',
    paragraphs: [
      'Nach einem Spitalaufenthalt, während der Ferien von Angehörigen oder einfach, um das Leben bei uns in Ruhe auszuprobieren: In unseren möblierten Ferienzimmern sind Sie für kürzere oder längere Zeit zu Gast.',
      'Alle Mahlzeiten, Pflegeleistungen und Alltagsangebote sind dabei. Viele unserer heutigen Bewohnerinnen und Bewohner haben das Haus zuerst über einen Schnupperaufenthalt kennengelernt.',
    ],
    bullets: [
      'Von wenigen Tagen bis zu mehreren Wochen möglich',
      'Vollständig eingerichtetes Einzelzimmer mit eigenem Bad',
      'Sämtliche Mahlzeiten, Pflege und Aktivitäten inbegriffen',
      'Unverbindlicher erster Schritt vor einem möglichen späteren Einzug',
    ],
  },
  alltagsgestaltung: {
    title: 'Alltagsgestaltung',
    lead: 'Gemeinsam kochen, jassen, spazieren gehen oder einfach draussen sitzen – jeder Tag darf leicht bleiben.',
    image: '/images/alltag-ausflug.jpg',
    imageAlt: 'Bewohnerinnen und Bewohner bei einem sonnigen Ausflug draussen mit Hund',
    paragraphs: [
      'Bei uns gibt es keinen gedrängten Animationsplan. Wir orientieren uns an den Jahreszeiten und an dem, was den Bewohnerinnen und Bewohnern Freude macht.',
      'Mal geht es auf einen Ausflug an den Moossee, mal wird zusammen gebacken, gesungen, gejasst oder im Garten gearbeitet. Niemand muss mitmachen – wer lieber liest oder die Ruhe geniesst, tut genau das.',
    ],
    bullets: [
      'Begleitete Spaziergänge und kleine Ausflüge in die Umgebung',
      'Jahreszeitliche Feste, Stubenmusik und gemeinsames Singen',
      'Wer möchte, hilft beim Kochen, Backen oder in der Gartenpflege mit',
      'Viel Raum für eigene Hobbys und ruhige Stunden',
    ],
  },
  tierisches: {
    title: 'Tierisches',
    lead: 'Tiere bringen Ruhe, Nähe und spontane Freude in unsere Stuben.',
    image: '/images/tierisches-kaninchen.jpg',
    imageAlt: 'Bewohner am Holztisch mit kleinem schwarzem Zwergkaninchen neben der Kaffeetasse',
    paragraphs: [
      'Viele unserer Bewohnerinnen und Bewohner sind mit Tieren aufgewachsen. Wenn ein freundlicher Hund durch die Stube läuft oder ein kleines Kaninchen auf dem Tisch gestreichelt wird, löst das oft sofort ein Lächeln aus.',
      'Gut erzogene Besuchshunde von Angehörigen und Mitarbeitenden sind bei uns willkommen. Auch regelmässige Tierbesuche gehören fest zu unserem Alltag.',
    ],
    bullets: [
      'Regelmässige, ruhig begleitete Tierbesuche im Haus',
      'Besuchshunde von Angehörigen sind jederzeit willkommen',
      'Ländliche Umgebung in Iffwil und Natur am Moossee direkt vor der Tür',
      'Mitbringen eines eigenen Haustiers prüfen wir gerne im persönlichen Gespräch',
    ],
  },
  'kaffee-gastronomie': {
    title: 'Kaffee und Gastronomie',
    lead: 'Jeden Tag frisch gekocht – im öffentlichen Hofcafé in Iffwil und in der Gartenstube in Moosseedorf.',
    image: '/images/hofcafe-innen.jpg',
    imageAlt: 'Helles Hofcafé mit Tulpenstrauss und gedeckten Tischen',
    paragraphs: [
      'In unserer eigenen Hofküche wird täglich frisch, saisonal und ohne Umwege gekocht. Wir achten auf gewohnte Schweizer Hausmannskost ebenso wie auf persönliche Vorlieben und nötige Diäten.',
      'Das Hofcafé in Iffwil und die Gartenstube in Moosseedorf stehen nicht nur Bewohnenden offen: Angehörige, Nachbarn und Spaziergänger sind auf einen Kaffee, ein Stück Kuchen oder ein Mittagessen herzlich willkommen.',
    ],
    bullets: [
      'Täglich frisch zubereitete, saisonale Mahlzeiten aus der eigenen Küche',
      'Rücksicht auf Diäten, Unverträglichkeiten und persönliche Wünsche',
      'Öffentliches Hofcafé mit Hofgarten für Gäste aus dem Dorf und Besuch',
      'Feine Menüs für Feiertage und auf Wunsch für kleine Familienfeste',
    ],
  },
};

export default function PflegtLaebePage({ section = 'uebersicht' }) {
  if (section === 'gesundheit-wohlfuehlergaenzungen') {
    return (
      <div>
        <PageHeader
          eyebrow="PFLEGT LÄBE"
          title="Gesundheit & Wohlfühlergänzungen"
          lead="Ärztliche Betreuung, sanfte naturheilpraktische Pflege, Physiotherapie, Fusspflege und Coiffeur – direkt bei uns im Haus."
          breadcrumbs={[
            { label: 'PFLEGT LÄBE', path: '/pflegt-laebe' },
            { label: 'Gesundheit & Wohlfühlergänzungen' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT LÄBE" />

        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="divide-y divide-[#DCDAD2]">
            {HEALTH_WELLNESS_OFFERS.map((offer) => (
              <article
                key={offer.title}
                className="grid grid-cols-1 gap-4 py-8 first:pt-0 md:grid-cols-12"
              >
                <h2 className="text-xl font-medium text-[#21211F] md:col-span-4">
                  {offer.title}
                </h2>
                <p className="text-[17px] leading-relaxed text-[#575752] md:col-span-8">
                  {offer.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-[#DCDAD2] pt-10">
            <p className="max-w-2xl text-[17px] text-[#575752]">
              Alle Termine mit Ärztinnen, Physiotherapie, Podologie oder Coiffeur organisieren wir
              auf Wunsch direkt für Sie.
            </p>
            <div className="mt-6">
              <Link to="/kontakt" className="btn-amber">
                Fragen besprechen
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section !== 'uebersicht' && OFFER_SECTIONS[section]) {
    const content = OFFER_SECTIONS[section];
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

        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="space-y-4 text-[18px] leading-relaxed text-[#21211F]">
                {content.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-[#DCDAD2] pt-8">
                <p className="editorial-label">Auf einen Blick</p>
                <ul className="mt-4 space-y-3 text-[17px] text-[#575752]">
                  {content.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9731A]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link to="/kontakt" className="btn-amber">
                  Unverbindlich anfragen
                </Link>
                <Link to="/aktuelles/freie-angebote" className="text-arrow-link">
                  <span>Freie Plätze ansehen</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={content.image}
                alt={content.imageAlt}
                className="h-80 w-full object-cover sm:h-96"
              />
              <div className="mt-6 border-t border-[#DCDAD2] pt-5 text-[15px] text-[#575752]">
                <p className="font-medium text-[#21211F]">Fragen zu diesem Angebot?</p>
                <p className="mt-1">
                  Seniorenhof Iffwil:{' '}
                  <a href={LOCATIONS.iffwil.address.phoneHref} className="text-[#738832] hover:underline">
                    {LOCATIONS.iffwil.address.phone}
                  </a>
                </p>
                <p>
                  Seniorenhuus Moosseedorf:{' '}
                  <a href={LOCATIONS.moosseedorf.address.phoneHref} className="text-[#738832] hover:underline">
                    {LOCATIONS.moosseedorf.address.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const overviewList = [
    { ...OFFER_SECTIONS['pflege-betreuung'], path: '/pflegt-laebe/pflege-betreuung' },
    { ...OFFER_SECTIONS['betreutes-wohnen'], path: '/pflegt-laebe/betreutes-wohnen' },
    { ...OFFER_SECTIONS.tagesgastangebot, path: '/pflegt-laebe/tagesgastangebot' },
    { ...OFFER_SECTIONS['ferien-schnupperaufenthalt'], path: '/pflegt-laebe/ferien-schnupperaufenthalt' },
    { ...OFFER_SECTIONS.alltagsgestaltung, path: '/pflegt-laebe/alltagsgestaltung' },
    {
      title: 'Gesundheit & Wohlfühlergänzungen',
      lead: 'Medizinische Betreuung, Naturheilpraktik, Physiotherapie, Fusspflege und Coiffeur direkt im Haus.',
      image: '/images/gartenfest-sommer.jpg',
      imageAlt: 'Hofgarten im Sommer',
      path: '/pflegt-laebe/gesundheit-wohlfuehlergaenzungen',
    },
    { ...OFFER_SECTIONS.tierisches, path: '/pflegt-laebe/tierisches' },
    { ...OFFER_SECTIONS['kaffee-gastronomie'], path: '/pflegt-laebe/kaffee-gastronomie' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="PFLEGT LÄBE"
        title="Unsere Angebote im Überblick"
        lead="Wohnen, Pflege, Tagesgastplätze, Ferienzimmer, Alltagsgestaltung und Gastronomie im Seniorenhof Iffwil und im Seniorenhuus Moosseedorf."
        breadcrumbs={[{ label: 'PFLEGT LÄBE' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT LÄBE" />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="divide-y divide-[#DCDAD2]">
          {overviewList.map((item) => (
            <article
              key={item.path}
              className="grid grid-cols-1 items-center gap-8 py-10 first:pt-0 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="md:col-span-6">
                <h2 className="text-2xl font-normal text-[#21211F]">{item.title}</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-[#575752]">{item.lead}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <Link to={item.path} className="text-arrow-link text-[15px]">
                  <span>Mehr</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
