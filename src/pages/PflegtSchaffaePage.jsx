import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import Reveal from '../components/Reveal';
import { JOB_OPENINGS } from '../data/content';

const TABS = [
  { label: 'Übersicht', path: '/pflegt-schaffae' },
  { label: 'Arbeitgeberin', path: '/pflegt-schaffae/arbeitgeberin' },
  { label: 'Freie Stellen', path: '/pflegt-schaffae/freie-stellen' },
  { label: 'Pensionierte & Wiedereinstieg', path: '/pflegt-schaffae/pensionierte-wiedereinsteigerinnen' },
  { label: 'Praktikum', path: '/pflegt-schaffae/praktikum' },
  { label: 'Lehrstellen', path: '/pflegt-schaffae/lehrstellen' },
  { label: 'Freiwilligenarbeit', path: '/pflegt-schaffae/freiwilligenarbeit' },
];

const CAREER_PAGES = {
  arbeitgeberin: {
    title: 'Die Senecasa AG als Arbeitgeberin',
    lead: 'Überschaubare Teams, direkte Absprachen und eine Arbeit, bei der man abends weiss, wofür man sie gemacht hat.',
    image: './images/team-senecasa.jpg',
    imageAlt: 'Mitarbeitende der Senecasa AG',
    secondaryImage: './images/seniorenhof-aussen.jpg',
    secondaryAlt: 'Seniorenhof Iffwil im Grünen',
    body: [
      'Bei der Senecasa AG arbeiten Sie in kleinen Häusern, in denen man einander kennt und direkt miteinander spricht. Gute Ideen landen nicht in einer Schublade, sondern werden im Team besprochen und umgesetzt.',
      'Wir achten auf faire Dienstpläne, unterstützen Weiterbildungen und legen Wert auf einen ruhigen, respektvollen Umgang miteinander – in der Pflege genauso wie in Küche, Hauswirtschaft und Büro.',
    ],
    points: [
      'Unkomplizierte, respektvolle Zusammenarbeit in kleinen Teams',
      'Kurze Entscheidungswege und Mitsprache im Arbeitsalltag',
      'Zeitgemässe Anstellungsbedingungen und Unterstützung bei Weiterbildungen',
      'Kostenlose Parkplätze und gute ÖV-Verbindungen nach Iffwil und Moosseedorf',
    ],
  },
  'pensionierte-wiedereinsteigerinnen': {
    title: 'Angebote für Pensionierte oder Wiedereinsteigerinnen',
    lead: 'Erfahrung zählt. Wir bieten kleine, planbare Pensen für Menschen, die wieder einsteigen oder nach der Pensionierung weiter mithelfen möchten.',
    image: './images/hofcafe-innen.jpg',
    imageAlt: 'Freundliche Atmosphäre im Hofcafé',
    secondaryImage: './images/bewohner-gemeinschaft.jpg',
    secondaryAlt: 'Gemeinsame Nachmittage in der Stube',
    body: [
      'Nach einer Familienpause wieder in den Beruf zurückkehren oder nach der Pensionierung mit einem kleinen Pensum aktiv bleiben: Beides passt sehr gut zu unseren beiden Häusern.',
      'Wir nehmen uns Zeit für eine ruhige Einarbeitung und schauen gemeinsam, welche Tage und Aufgaben für Sie stimmen.',
    ],
    points: [
      'Kleine Pensen ab 20 % oder vereinbarte Einsätze ohne Zeitdruck',
      'Sorgfältige Einarbeitung und Auffrischung vor Ort',
      'Ruhe und Lebenserfahrung werden von Bewohnenden und Team geschätzt',
      'Einsatz in Iffwil oder Moosseedorf möglich',
    ],
  },
  praktikum: {
    title: 'Praktikumsangebot',
    lead: 'Vor einer Ausbildung oder einem Studium in die Praxis schauen und den Alltag in einem kleinen Haus kennenlernen.',
    image: './images/alltag-ausflug.jpg',
    imageAlt: 'Begleiteter Ausflug mit Bewohnerinnen und Bewohnern',
    secondaryImage: './images/seniorenhuus-aussen.jpg',
    secondaryAlt: 'Seniorenhuus Moosseedorf',
    body: [
      'Ein Praktikum im Seniorenhof oder im Seniorenhuus eignet sich als Vorpraktikum für eine Lehre im Gesundheitswesen, als Zwischenjahr oder zur beruflichen Orientierung.',
      'Sie laufen von Anfang an im Team mit, haben eine feste Ansprechperson und übernehmen Schritt für Schritt eigene Aufgaben.',
    ],
    points: [
      'Dauer flexibel zwischen 3 und 12 Monaten',
      'Feste Begleitung durch erfahrene Berufsbildnerinnen',
      'Einblick in Pflege, Betreuung und Alltagsgestaltung',
      'Gute Möglichkeit, danach eine Lehrstelle bei uns anzutreten',
    ],
  },
  lehrstellen: {
    title: 'Lehrstellen',
    lead: 'Eine solide Berufslehre in einem familiären Betrieb, in dem man den Beruf von Grund auf lernt.',
    image: './images/bewohner-gemeinschaft.jpg',
    imageAlt: 'Herzlicher Alltag mit Bewohnerinnen',
    secondaryImage: './images/team-senecasa.jpg',
    secondaryAlt: 'Team der Senecasa AG',
    body: [
      'Wir bilden gerne junge Menschen aus. Weil unsere Häuser überschaubar sind, kennen Lernende alle Bereiche, bauen echte Beziehungen zu den Bewohnerinnen und Bewohnern auf und werden eng begleitet.',
    ],
    points: [
      'Fachfrau / Fachmann Gesundheit EFZ (FaGe)',
      'Assistentin / Assistent Gesundheit und Soziales EBA (AGS)',
      'Fachfrau / Fachmann Hauswirtschaft EFZ oder Praktiker/in EBA',
      'Schnuppertage sind jederzeit nach Absprache möglich',
    ],
  },
  freiwilligenarbeit: {
    title: 'Freiwilligenarbeit',
    lead: 'Einen Nachmittag Zeit schenken – für einen Spaziergang, eine Runde Jassen, Vorlesen oder Mithilfe an einem Fest.',
    image: './images/gartenfest-sommer.jpg',
    imageAlt: 'Gemeinsamer Sommernachmittag im Hofgarten',
    secondaryImage: './images/tierisches-kaninchen.jpg',
    secondaryAlt: 'Gemeinsame Kaffeepause in der Stube',
    body: [
      'Freiwillige sind eine grosse Bereicherung für unseren Alltag. Manchmal ist es ein Spaziergang an den Moossee, manchmal einfach ein ruhiger Schwatz beim Kaffee oder das Vorlesen aus der Zeitung.',
      'Sie bestimmen selbst, wie oft und wofür Sie kommen möchten. Wir führen Sie gut ein und sind bei Fragen jederzeit für Sie da.',
    ],
    points: [
      'Spaziergänge, Ausflüge oder gemeinsame Kaffeerunden',
      'Jassen, Vorlesen, Musizieren oder Basteln',
      'Mithilfe bei Festen und Nachmittagen im Hofgarten',
      'Feste Ansprechperson und Spesenregelung',
    ],
  },
};

export default function PflegtSchaffaePage({ section = 'uebersicht' }) {
  if (section === 'freie-stellen') {
    return (
      <div>
        <PageHeader
          title="Freie Stellen"
          lead="Offene Stellen im Seniorenhof Iffwil und im Seniorenhuus Moosseedorf. Auch Spontanbewerbungen lesen wir gerne."
          breadcrumbs={[
            { label: 'PFLEGT SCHAFFÄ', path: '/pflegt-schaffae' },
            { label: 'Freie Stellen' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="divide-y divide-[#DADCDC]">
            {JOB_OPENINGS.map((job, index) => (
              <Reveal key={job.id} delay={index * 60}>
                <article className="grid grid-cols-1 gap-4 py-7 first:pt-0 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="text-[15px] font-semibold text-[#1B7576]">{job.pensum}</p>
                    <p className="mt-1 text-sm text-[#525454]">
                      {job.location} · {job.type}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="text-xl font-semibold text-[#21211F]">{job.title}</h2>
                    <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-[#525454]">
                      {job.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 border-t border-[#DADCDC] pt-8">
            <p className="max-w-2xl text-[17px] text-[#525454]">
              Interessiert an einer Stelle oder möchten Sie sich spontan melden?
            </p>
            <Link to="/kontakt" className="link-inline mt-2">
              Jetzt bewerben oder Kontakt aufnehmen →
            </Link>
          </Reveal>
        </div>
      </div>
    );
  }

  if (section !== 'uebersicht' && CAREER_PAGES[section]) {
    const page = CAREER_PAGES[section];
    return (
      <div>
        <PageHeader
          title={page.title}
          lead={page.lead}
          breadcrumbs={[
            { label: 'PFLEGT SCHAFFÄ', path: '/pflegt-schaffae' },
            { label: page.title },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="max-w-2xl space-y-4 text-[18px] leading-relaxed text-[#21211F]">
                {page.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#DADCDC] pt-8">
                <h2 className="text-xl font-semibold text-[#1B7576]">Was Sie erwartet</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] text-[#525454]">
                  {page.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <Link to="/kontakt" className="link-inline mt-6">
                Unverbindlich melden →
              </Link>
            </Reveal>

            <Reveal delay={100} className="space-y-5 lg:col-span-5">
              <div className="img-frame">
                <img
                  src={page.image}
                  alt={page.imageAlt}
                  className="h-72 w-full object-cover object-left"
                />
              </div>
              {page.secondaryImage && (
                <div className="img-frame">
                  <img
                    src={page.secondaryImage}
                    alt={page.secondaryAlt}
                    className="h-52 w-full object-cover object-left"
                  />
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    );
  }

  const overviewItems = [
    {
      title: 'Die Senecasa AG als Arbeitgeberin',
      desc: 'Wie wir zusammenarbeiten und was unsere beiden Standorte ausmacht.',
      path: '/pflegt-schaffae/arbeitgeberin',
    },
    {
      title: 'Freie Stellen',
      desc: 'Aktuell offene Stellen in Pflege, Betreuung, Hauswirtschaft und Gastronomie.',
      path: '/pflegt-schaffae/freie-stellen',
    },
    {
      title: 'Angebote für Pensionierte oder Wiedereinsteigerinnen',
      desc: 'Kleine, flexible Pensen und ruhige Einarbeitung für erfahrene Hände.',
      path: '/pflegt-schaffae/pensionierte-wiedereinsteigerinnen',
    },
    {
      title: 'Praktikumsangebot',
      desc: 'Praxiserfahrung vor einer Ausbildung oder einem Studium.',
      path: '/pflegt-schaffae/praktikum',
    },
    {
      title: 'Lehrstellen',
      desc: 'Ausbildung in Pflege und Hauswirtschaft mit enger Begleitung.',
      path: '/pflegt-schaffae/lehrstellen',
    },
    {
      title: 'Freiwilligenarbeit',
      desc: 'Zeit schenken bei Spaziergängen, Spielen oder Anlässen.',
      path: '/pflegt-schaffae/freiwilligenarbeit',
    },
  ];

  return (
    <div>
      <PageHeader
        title="PFLEGT SCHAFFÄ – Arbeiten bei uns"
        lead="Ob als Fachperson, in der Lehre, im Praktikum, nach der Pensionierung oder als freiwillige Helferin – wir freuen uns auf Sie."
        breadcrumbs={[{ label: 'PFLEGT SCHAFFÄ' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="img-frame lg:col-span-6">
            <img
              src="./images/team-senecasa.jpg"
              alt="Vier Mitarbeitende der Senecasa AG"
              className="h-72 w-full object-cover object-left sm:h-80"
            />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <h2 className="text-2xl font-semibold text-[#1B7576]">
              Überschaubare Teams, kurze Wege
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
              In einem kleinen Haus kennt man sich – und hilft einander, wenn es streng wird. Unten
              finden Sie unsere offenen Stellen, Lehrstellen, Praktika und Möglichkeiten zur
              Freiwilligenarbeit.
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-[#DADCDC] border-t border-[#DADCDC]">
          {overviewItems.map((item, index) => (
            <Reveal key={item.path} delay={index * 45}>
              <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
                <h3 className="text-lg font-semibold text-[#21211F] md:col-span-5">{item.title}</h3>
                <p className="text-[16px] text-[#525454] md:col-span-5">{item.desc}</p>
                <div className="md:col-span-2 md:text-right">
                  <Link to={item.path} className="link-inline text-[15px]">
                    Ansehen →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
