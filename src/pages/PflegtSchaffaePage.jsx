import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import ThinArrow from '../components/ThinArrow';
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
          eyebrow="PFLEGT SCHAFFÄ"
          title="Freie Stellen"
          lead="Offene Stellen im Seniorenhof Iffwil und im Seniorenhuus Moosseedorf. Auch Spontanbewerbungen lesen wir gerne."
          breadcrumbs={[
            { label: 'PFLEGT SCHAFFÄ', path: '/pflegt-schaffae' },
            { label: 'Freie Stellen' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="divide-y divide-[#DCDAD2]">
            {JOB_OPENINGS.map((job) => (
              <article
                key={job.id}
                className="grid grid-cols-1 gap-4 py-8 first:pt-0 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-4">
                  <p className="text-[15px] font-medium text-[#C9731A]">{job.pensum}</p>
                  <p className="mt-1 text-[14px] text-[#575752]">
                    {job.location} · {job.type}
                  </p>
                </div>
                <div className="md:col-span-6">
                  <h2 className="text-xl font-medium text-[#21211F]">{job.title}</h2>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">
                    {job.description}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    to="/kontakt"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#21211F] underline decoration-[#B9B7AE] underline-offset-4 hover:text-[#C9731A]"
                  >
                    Bewerben
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-[#DCDAD2] pt-10">
            <h2 className="text-2xl font-light text-[#21211F]">Keine passende Stelle dabei?</h2>
            <p className="mt-2 max-w-2xl text-[17px] text-[#575752]">
              Melden Sie sich trotzdem gerne kurz bei uns. Manchmal ergibt sich im Gespräch genau
              das richtige Pensum.
            </p>
            <div className="mt-6">
              <Link to="/kontakt" className="btn-amber">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section !== 'uebersicht' && CAREER_PAGES[section]) {
    const page = CAREER_PAGES[section];
    return (
      <div>
        <PageHeader
          eyebrow="PFLEGT SCHAFFÄ"
          title={page.title}
          lead={page.lead}
          breadcrumbs={[
            { label: 'PFLEGT SCHAFFÄ', path: '/pflegt-schaffae' },
            { label: page.title },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="space-y-4 text-[18px] leading-relaxed text-[#21211F]">
                {page.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-[#DCDAD2] pt-8">
                <p className="editorial-label">Was Sie erwartet</p>
                <ul className="mt-4 space-y-3 text-[17px] text-[#575752]">
                  {page.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#738832]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link to="/kontakt" className="btn-amber">
                  Unverbindlich melden
                </Link>
                <Link to="/pflegt-schaffae/freie-stellen" className="text-arrow-link">
                  <span>Alle freien Stellen</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="/images/team-senecasa.jpg"
                alt="Mitarbeitende der Senecasa AG"
                className="h-80 w-full object-cover"
              />
              <p className="mt-4 text-[15px] text-[#575752]">
                Fragen zu einer Stelle, einem Schnuppertag oder zur Freiwilligenarbeit? Rufen Sie
                uns einfach an oder schreiben Sie uns kurz.
              </p>
            </div>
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
        eyebrow="PFLEGT SCHAFFÄ"
        title="Arbeiten und mithelfen bei der Senecasa AG"
        lead="Ob als Fachperson, in der Lehre, im Praktikum, nach der Pensionierung oder als freiwillige Helferin – wir freuen uns auf Sie."
        breadcrumbs={[{ label: 'PFLEGT SCHAFFÄ' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src="/images/team-senecasa.jpg"
              alt="Vier Mitarbeitende der Senecasa AG"
              className="h-72 w-full object-cover sm:h-84"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-2xl font-light leading-snug text-[#21211F]">
              «In einem kleinen Haus kennt man sich – und hilft einander, wenn es streng wird.»
            </p>
            <span className="editorial-rule editorial-rule--olive mt-6" aria-hidden="true" />
            <p className="mt-5 text-[17px] text-[#575752]">
              Informieren Sie sich unten über unsere Stellen, Lehrstellen, Praktika und
              Möglichkeiten zur Freiwilligenarbeit.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#DCDAD2] border-t border-[#DCDAD2]">
          {overviewItems.map((item) => (
            <div
              key={item.path}
              className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-center"
            >
              <h2 className="text-xl font-medium text-[#21211F] md:col-span-5">{item.title}</h2>
              <p className="text-[16px] text-[#575752] md:col-span-5">{item.desc}</p>
              <div className="md:col-span-2 md:text-right">
                <Link to={item.path} className="text-arrow-link text-[15px]">
                  <span>Ansehen</span>
                  <ThinArrow className="h-3 w-8" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
