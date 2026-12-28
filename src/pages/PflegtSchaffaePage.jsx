import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Heart,
  Sparkles,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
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
    lead: 'Familiäre Teams, flache Hierarchien und eine sinnstiftende Aufgabe, bei der der Mensch wirklich im Mittelpunkt steht.',
    icon: Award,
    body: [
      'Bei der Senecasa AG arbeiten Sie nicht in einem anonymen Grossbetrieb, sondern in zwei überschaubaren Häusern mit echtem Teamgeist. Man kennt sich, hilft einander und gestaltet den Alltag gemeinsam.',
      'Wir schätzen Eigenverantwortung, fördern Weiterbildungen und achten auf verlässliche Dienstpläne, damit Beruf, Familie und Freizeit gut zusammenpassen.',
    ],
    points: [
      'Herzliche, respektvolle Du-Kultur auf Augenhöhe',
      'Kurze Entscheidungswege und Mitgestaltungsmöglichkeiten im Alltag',
      'Zeitgemässe Anstellungsbedingungen und gezielte Weiterbildungsunterstützung',
      'Kostenlose Parkplätze und gute ÖV-Anbindung in Iffwil und Moosseedorf',
    ],
  },
  'pensionierte-wiedereinsteigerinnen': {
    title: 'Angebote für Pensionierte oder Wiedereinsteigerinnen',
    lead: 'Ihre Lebenserfahrung und Fachkompetenz sind unbezahlbar – wir bieten flexible Modelle ganz nach Ihren Möglichkeiten.',
    icon: Sparkles,
    body: [
      'Sie möchten nach einer Familienpause wieder in die Pflege, Betreuung oder Hauswirtschaft einsteigen? Oder Sie sind frisch pensioniert und haben Lust, mit einem kleinen Pensum weiterhin sinnvoll tätig zu sein?',
      'Bei uns finden Sie eine sorgfältige Einarbeitung, wertschätzende Teams und flexible Einsatzpläne ohne unnötigen Druck.',
    ],
    points: [
      'Kleine, planbare Pensen ab 20 % oder stundenweise Einsätze nach Absprache',
      'Begleiteter Wiedereinstieg mit persönlicher Einarbeitung und Auffrischung',
      'Wertschätzung für Lebenserfahrung, Ruhe und menschliche Reife',
      'Einsatz im Seniorenhof Iffwil oder im Seniorenhuus Moosseedorf möglich',
    ],
  },
  praktikum: {
    title: 'Praktikumsangebot',
    lead: 'Praxisnah hineinschnuppern, Menschen begegnen und wertvolle Erfahrungen für Ausbildung oder Studium sammeln.',
    icon: Users,
    body: [
      'Ob als Vorpraktikum für eine Ausbildung im Gesundheits- und Sozialbereich, als Zwischenjahr oder zur beruflichen Orientierung: Ein Praktikum bei der Senecasa AG gibt Ihnen einen ehrlichen, vielfältigen Einblick in Pflege, Betreuung und Alltagsgestaltung.',
      'Während Ihrer gesamten Praktikumszeit werden Sie persönlich begleitet und können schrittweise Verantwortung übernehmen.',
    ],
    points: [
      'Praktikumsdauer flexibel von 3 bis 12 Monaten',
      'Persönliche Begleitung durch erfahrene Berufsbildnerinnen',
      'Einblick in Pflege, Alltagsgestaltung und interdisziplinäre Zusammenarbeit',
      'Gute Chancen auf eine anschliessende Lehrstelle im Betrieb',
    ],
  },
  lehrstellen: {
    title: 'Lehrstellen mit Zukunft',
    lead: 'Fundierte Ausbildung in einem familiären Umfeld – wir begleiten junge Menschen Schritt für Schritt in einen sinnvollen Beruf.',
    icon: GraduationCap,
    body: [
      'Die Ausbildung von Nachwuchskräften liegt uns besonders am Herzen. In unseren überschaubaren Häusern lernen Lernende den Beruf von Grund auf kennen, bauen echte Beziehungen zu den Bewohnenden auf und werden eng und wohlwollend begleitet.',
    ],
    points: [
      'Fachfrau / Fachmann Gesundheit EFZ (FaGe)',
      'Assistentin / Assistent Gesundheit und Soziales EBA (AGS)',
      'Fachfrau / Fachmann Hauswirtschaft EFZ oder Hauswirtschaftspraktiker/in EBA',
      'Schnuppertage jederzeit nach Vereinbarung möglich',
    ],
  },
  freiwilligenarbeit: {
    title: 'Freiwilligenarbeit',
    lead: 'Zeit schenken, Freude teilen: Freiwillige bereichern unseren Alltag mit kleinen und grossen Begegnungen.',
    icon: Heart,
    body: [
      'Ein gemeinsamer Spaziergang durch Iffwil oder an den Moossee, eine Runde Jassen, Vorlesen aus der Zeitung oder Mithilfe bei einem Sommerfest – freiwilliges Engagement schenkt Lebensqualität auf beiden Seiten.',
      'Sie bestimmen selbst, wie viel Zeit Sie einbringen möchten. Wir begleiten Sie gut eingeführt und laden unsere Freiwilligen regelmässig zu einem gemeinsamen Dankeschön-Anlass ein.',
    ],
    points: [
      'Spaziergänge, Ausflüge oder gemeinsame Kaffeepausen',
      'Spielenachmittage, Vorlesen, Musizieren oder kreatives Gestalten',
      'Mithilfe bei Festen und Veranstaltungen im Dorf',
      'Klare Ansprechperson, Spesenregelung und herzliche Wertschätzung',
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
          lead="Entdecken Sie unsere aktuellen offenen Stellen in Iffwil und Moosseedorf – oder senden Sie uns gerne Ihre Spontanbewerbung."
          breadcrumbs={[
            { label: 'PFLEGT SCHAFFÄ', path: '/pflegt-schaffae' },
            { label: 'Freie Stellen' },
          ]}
        />
        <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {JOB_OPENINGS.map((job) => (
              <article
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E3DF] bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="rounded-full bg-[#FEF4E7] px-3 py-1 text-[#A65604]">
                      {job.pensum}
                    </span>
                    <span className="rounded-full bg-[#EAF4F4] px-3 py-1 text-[#1B7576]">
                      {job.location}
                    </span>
                    <span className="rounded-full bg-[#F4F8E0] px-3 py-1 text-[#4B5B0E]">
                      {job.type}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#21211F]">{job.title}</h2>
                  <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                    {job.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link to="/kontakt" className="btn-primary">
                    <span>Unkompliziert bewerben</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1B7576]">
              Nichts Passendes dabei? Spontanbewerbungen sind willkommen!
            </h2>
            <p className="mt-2 max-w-3xl text-base text-[#525450]">
              Manchmal entsteht die richtige Stelle durch die richtige Begegnung. Melden Sie sich
              gerne direkt bei uns für ein unverbindliches Gespräch.
            </p>
            <Link to="/kontakt" className="btn-petrol mt-5">
              <span>Kontakt aufnehmen</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (section !== 'uebersicht' && CAREER_PAGES[section]) {
    const page = CAREER_PAGES[section];
    const Icon = page.icon;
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

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF4E7] text-[#A65604]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#21211F]">
                {page.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6">
                <h2 className="text-xl font-bold text-[#1B7576]">Das bieten wir Ihnen</h2>
                <ul className="mt-4 space-y-3">
                  {page.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base text-[#21211F]">
                      <CheckCircle2
                        className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/kontakt" className="btn-primary">
                  <span>Jetzt unverbindlich melden</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link to="/pflegt-schaffae/freie-stellen" className="btn-outline">
                  <span>Alle freien Stellen ansehen</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E3DF] shadow-xs">
                <img
                  src="/images/team-senecasa.jpg"
                  alt="Mitarbeitende der Senecasa AG freuen sich auf Verstärkung"
                  className="h-80 w-full object-cover"
                />
                <div className="bg-[#F8F8F6] p-6">
                  <p className="text-base font-bold text-[#1B7576]">
                    Direkter Draht zu unserer Leitung
                  </p>
                  <p className="mt-2 text-base text-[#525450]">
                    Fragen zu Stellen, Schnuppertagen oder Freiwilligenarbeit? Rufen Sie uns einfach
                    an oder schreiben Sie uns über das Kontaktformular.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Übersicht PFLEGT SCHAFFÄ
  return (
    <div>
      <PageHeader
        eyebrow="PFLEGT SCHAFFÄ"
        title="Arbeiten und mitwirken bei der Senecasa AG"
        lead="Ob als Fachperson, Lernende, Praktikant, Wiedereinsteigerin, pensionierte Verstärkung oder Freiwillige – bei uns zählt das Miteinander."
        breadcrumbs={[{ label: 'PFLEGT SCHAFFÄ' }]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten PFLEGT SCHAFFÄ" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Die Senecasa AG als Arbeitgeberin',
              desc: 'Unsere Kultur, unsere Werte und weshalb sich unsere Teams in Iffwil und Moosseedorf wohlfühlen.',
              path: '/pflegt-schaffae/arbeitgeberin',
              icon: Award,
            },
            {
              title: 'Freie Stellen',
              desc: 'Aktuell offene Stellen in Pflege, Betreuung, Hauswirtschaft und Gastronomie.',
              path: '/pflegt-schaffae/freie-stellen',
              icon: Briefcase,
            },
            {
              title: 'Pensionierte & Wiedereinsteigerinnen',
              desc: 'Flexible Pensen, persönliche Einarbeitung und grosse Wertschätzung für Ihre Erfahrung.',
              path: '/pflegt-schaffae/pensionierte-wiedereinsteigerinnen',
              icon: Sparkles,
            },
            {
              title: 'Praktikumsangebot',
              desc: 'Praxisnahe Einblicke in einen lebendigen, menschlichen Berufsalltag.',
              path: '/pflegt-schaffae/praktikum',
              icon: Users,
            },
            {
              title: 'Lehrstellen',
              desc: 'Fundierte Berufslehren (FaGe, AGS, Hauswirtschaft) mit persönlicher Begleitung.',
              path: '/pflegt-schaffae/lehrstellen',
              icon: GraduationCap,
            },
            {
              title: 'Freiwilligenarbeit',
              desc: 'Zeit schenken bei Spaziergängen, Spielen oder Anlässen in beiden Häusern.',
              path: '/pflegt-schaffae/freiwilligenarbeit',
              icon: Heart,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E3DF] border-t-4 border-t-[#F89728] bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF4E7] text-[#A65604]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#1B7576] group-hover:text-[#21211F]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-base text-[#525450]">{item.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-base font-bold text-[#1B7576]">
                  <span>Mehr erfahren</span>
                  <ArrowRight className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
