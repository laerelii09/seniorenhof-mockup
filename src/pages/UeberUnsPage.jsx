import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import Reveal from '../components/Reveal';
import { TEAM_MEMBERS } from '../data/content';
import { COMPANY_INFO } from '../data/locations';

const TABS = [
  { label: 'Übersicht', path: '/ueber-uns' },
  { label: 'Philosophie', path: '/ueber-uns/philosophie' },
  { label: 'Geschichte', path: '/ueber-uns/geschichte' },
  { label: 'Trägerschaft', path: '/ueber-uns/traegerschaft' },
  { label: 'Team', path: '/ueber-uns/team' },
  { label: 'Bewohner-Gemeinschaften', path: '/ueber-uns/bewohner-gemeinschaften' },
];

const MILESTONES = [
  {
    period: 'Ursprung in Iffwil',
    title: 'Vom Chorrichterhof zum Seniorenhof',
    text: 'Aus dem ehemaligen Bauernhof mitten im Dorf Iffwil entstand nach einem behutsamen Umbau der heutige Seniorenhof mit Pflegestudios, Wohnungen im Stöckli und offenem Hofcafé.',
    image: './images/seniorenhof-aussen.jpg',
    alt: 'Seniorenhof Iffwil hinter einer Blumenwiese',
    border: 'border-t-[#F89728]',
  },
  {
    period: 'Seit 2019',
    title: 'Seniorenhuus am Moossee',
    text: 'Anfang 2019 übernahm der Seniorenhof die kleine Pflegewohnung am Badweg in Moosseedorf und baute sie zum Seniorenhuus aus. Im selben Jahr erhielt das Konzept den Innovationspreis von Curaviva Bern.',
    image: './images/seniorenhuus-aussen.jpg',
    alt: 'Seniorenhuus Moosseedorf mit Balkonen und Rasen',
    border: 'border-t-[#BED73B]',
  },
  {
    period: 'Heute & Zukunft',
    title: 'Gemeinsam unter der Senecasa AG',
    text: 'Heute gehören beide Standorte zur Senecasa AG. Sie behalten ihren eigenen Charakter im Dorf und am See, teilen sich aber Fachwissen, Küche und Leitung.',
    image: './images/stoeckli-garten.jpg',
    alt: 'Das Stöckli mit blühendem Obstbaum im Garten',
    border: 'border-t-[#1B7576]',
  },
];

export default function UeberUnsPage({ section = 'uebersicht' }) {
  const headers = {
    uebersicht: {
      title: 'Über uns',
      lead: 'Zwei kleine Häuser, ein gemeinsames Dach: Wer hinter der Senecasa AG steht und wie wir den Alltag gestalten.',
      crumb: 'Über uns',
    },
    philosophie: {
      title: 'Philosophie',
      lead: 'So viel Selbstständigkeit wie möglich, so viel Unterstützung und Sicherheit wie nötig.',
      crumb: 'Philosophie',
    },
    geschichte: {
      title: 'Geschichte',
      lead: 'Vom früheren Chorrichterhof in Iffwil bis zum Verbund mit dem Seniorenhuus am Moossee.',
      crumb: 'Geschichte',
    },
    traegerschaft: {
      title: 'Trägerschaft',
      lead: 'Die Senecasa AG führt den Seniorenhof Iffwil und das Seniorenhuus Moosseedorf eigenständig und regional verankert.',
      crumb: 'Trägerschaft',
    },
    team: {
      title: 'Team',
      lead: 'Die Menschen, die im Alltag für Pflege, Küche, Hauswirtschaft und persönliche Auskünfte da sind.',
      crumb: 'Team',
    },
    'bewohner-gemeinschaften': {
      title: 'Bewohner-Gemeinschaften',
      lead: 'Zusammen essen, plaudern oder einfach seine Ruhe haben – jeder Tag gehört den Menschen, die hier wohnen.',
      crumb: 'Bewohner-Gemeinschaften',
    },
  };

  const current = headers[section] || headers.uebersicht;
  const breadcrumbs =
    section === 'uebersicht'
      ? [{ label: 'Über uns' }]
      : [{ label: 'Über uns', path: '/ueber-uns' }, { label: current.crumb }];

  return (
    <div>
      <PageHeader title={current.title} lead={current.lead} breadcrumbs={breadcrumbs} />
      <SectionTabs items={TABS} ariaLabel="Unterseiten Über uns" />

      {/* 01 PHILOSOPHIE (weisses Band) */}
      {(section === 'uebersicht' || section === 'philosophie') && (
        <section className="border-b border-[#DADCDC] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F89728] text-sm font-bold text-[#21211F]">
                    01
                  </span>
                  <span className="text-sm font-semibold tracking-wide text-[#525454] uppercase">
                    Philosophie
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                  Wohnen wie daheim – mit der Sicherheit einer guten Pflege
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#525454]">
                  «{COMPANY_INFO.claim}» heisst für uns: Der Alltag richtet sich nicht nach starren
                  Heimregeln, sondern nach den Menschen, die bei uns wohnen. Wer gerne früh
                  aufsteht, trinkt seinen Kaffee früh. Wer lieber ausschlafen möchte, nimmt es
                  gemütlicher.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border-l-4 border-[#F89728] bg-[#F8F8F8] p-4">
                    <h3 className="font-semibold text-[#21211F]">Vertraute Umgebung</h3>
                    <p className="mt-1 text-[15px] text-[#525454]">
                      Eigene Möbel und persönliche Gegenstände geben jedem Zimmer Charakter.
                    </p>
                  </div>
                  <div className="border-l-4 border-[#BED73B] bg-[#F8F8F8] p-4">
                    <h3 className="font-semibold text-[#21211F]">Offene Türen im Dorf</h3>
                    <p className="mt-1 text-[15px] text-[#525454]">
                      Angehörige, Enkelkinder und Nachbarn gehören selbstverständlich dazu.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100} className="grid grid-cols-12 gap-4 lg:col-span-6">
                <div className="img-frame col-span-7">
                  <img
                    src="./images/ausblick-fenster.jpg"
                    alt="Blick durch das Holzfenster mit Spitzen-Vorhang hinaus in den Hofgarten"
                    className="h-80 w-full object-cover sm:h-96"
                  />
                </div>
                <div className="img-frame col-span-5 flex flex-col gap-4">
                  <img
                    src="./images/stoeckli-garten.jpg"
                    alt="Stöckli im blühenden Hofgarten"
                    className="h-38 w-full object-cover sm:h-46"
                  />
                  <img
                    src="./images/hofcafe-innen.jpg"
                    alt="Helles Hofcafé mit frischen Tulpen"
                    className="h-38 w-full object-cover sm:h-46"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 02 GESCHICHTE (hellgraues Band mit 3 bebilderten Meilenstein-Kacheln) */}
      {(section === 'uebersicht' || section === 'geschichte') && (
        <section className="border-b border-[#DADCDC] bg-[#F8F8F8] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#BED73B] text-sm font-bold text-[#21211F]">
                  02
                </span>
                <span className="text-sm font-semibold tracking-wide text-[#525454] uppercase">
                  Geschichte
                </span>
              </div>
              <h2 className="mt-4 max-w-2xl text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                Wie unsere beiden Häuser zusammengefunden haben
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {MILESTONES.map((step, index) => (
                <Reveal key={step.title} delay={index * 100}>
                  <article
                    className={`tile-interactive flex h-full flex-col overflow-hidden rounded-sm border border-[#DADCDC] border-t-4 bg-white ${step.border}`}
                  >
                    <div className="img-frame">
                      <img
                        src={step.image}
                        alt={step.alt}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <p className="text-sm font-semibold text-[#1B7576]">{step.period}</p>
                      <h3 className="mt-1.5 text-xl font-semibold text-[#21211F]">{step.title}</h3>
                      <p className="mt-3 text-[16px] leading-relaxed text-[#525454]">{step.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 03 TRÄGERSCHAFT (weisses Band) */}
      {(section === 'uebersicht' || section === 'traegerschaft') && (
        <section className="border-b border-[#DADCDC] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#1B7576] text-sm font-bold text-white">
                    03
                  </span>
                  <span className="text-sm font-semibold tracking-wide text-[#525454] uppercase">
                    Trägerschaft
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                  Die {COMPANY_INFO.name}
                </h2>
                <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
                  Die {COMPANY_INFO.name} trägt den Seniorenhof Iffwil und das Seniorenhuus
                  Moosseedorf. Beide Betriebe stehen auf der Pflegeheimliste des Kantons Bern. Die
                  Taxen sind transparent aufgebaut und richten sich nach den kantonalen Vorgaben
                  sowie den Limiten für Ergänzungsleistungen (EL).
                </p>
                <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#525454]">
                  Kurze Wege in der Führung erlauben es uns, rasch und unbürokratisch auf die
                  Anliegen von Bewohnenden, Angehörigen und Mitarbeitenden einzugehen.
                </p>
              </Reveal>

              <Reveal delay={100} className="space-y-4 lg:col-span-5">
                <div className="img-frame">
                  <img
                    src="./images/seniorenhuus-garten.jpg"
                    alt="Eingangsbereich und Garten des Seniorenhuus Moosseedorf"
                    className="h-56 w-full object-cover"
                  />
                </div>
                <div className="border border-[#DADCDC] bg-[#EAEAEA] p-6">
                  <div className="flex flex-wrap items-center justify-center gap-5">
                    <img
                      src="./images/logo-seniorenhof.svg"
                      alt="Logo Seniorenhof"
                      className="h-12 w-auto"
                    />
                    <span className="h-10 w-px bg-[#9FA4A5]" aria-hidden="true" />
                    <img
                      src="./images/logo-seniorenhuus.svg"
                      alt="Logo Seniorenhuus"
                      className="h-12 w-auto"
                    />
                  </div>
                  <p className="mt-4 text-center text-sm font-semibold text-[#21211F]">
                    Angebote der {COMPANY_INFO.name}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 04 TEAM (hellgraues Band) */}
      {(section === 'uebersicht' || section === 'team') && (
        <section className="border-b border-[#DADCDC] bg-[#F8F8F8] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F89728] text-sm font-bold text-[#21211F]">
                  04
                </span>
                <span className="text-sm font-semibold tracking-wide text-[#525454] uppercase">
                  Team
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                Die Menschen in unseren beiden Häusern
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <div className="img-frame">
                  <img
                    src="./images/team-senecasa.jpg"
                    alt="Mitarbeitende der Senecasa AG"
                    className="h-80 w-full object-cover object-left"
                  />
                </div>
                <p className="mt-4 text-[16px] text-[#525454]">
                  Ein beständiges, herzliches Team in Pflege, Küche, Hauswirtschaft und
                  Administration prägt unseren Alltag.
                </p>
                <Link to="/pflegt-schaffae" className="link-inline mt-2">
                  Mitarbeiten bei uns (PFLEGT SCHAFFÄ) →
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {TEAM_MEMBERS.map((member, index) => (
                  <Reveal key={member.name} delay={index * 70}>
                    <article className="tile-interactive h-full rounded-sm border border-[#DADCDC] bg-white p-6">
                      <h3 className="text-lg font-semibold text-[#21211F]">{member.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-[#1B7576]">{member.role}</p>
                      <p className="text-xs text-[#525454]">{member.location}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#525454]">
                        {member.bio}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 05 BEWOHNER-GEMEINSCHAFTEN (weisses Band) */}
      {(section === 'uebersicht' || section === 'bewohner-gemeinschaften') && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <Reveal className="grid grid-cols-12 gap-4 lg:col-span-6">
                <div className="img-frame col-span-12">
                  <img
                    src="./images/bewohner-gemeinschaft.jpg"
                    alt="Bewohnerinnen und Betreuerin am Tisch beim Hüte-Anprobieren"
                    className="h-64 w-full object-cover sm:h-72"
                  />
                </div>
                <div className="img-frame col-span-6">
                  <img
                    src="./images/alltag-ausflug.jpg"
                    alt="Gemeinsamer Ausflug draussen mit Hund"
                    className="h-40 w-full object-cover"
                  />
                </div>
                <div className="img-frame col-span-6">
                  <img
                    src="./images/gartenfest-sommer.jpg"
                    alt="Sommerfest im Hofgarten"
                    className="h-40 w-full object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={100} className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#BED73B] text-sm font-bold text-[#21211F]">
                    05
                  </span>
                  <span className="text-sm font-semibold tracking-wide text-[#525454] uppercase">
                    Gemeinschaft
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold text-[#1B7576] sm:text-3xl">
                  Bewohner-Gemeinschaften
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#525454]">
                  In unseren überschaubaren Wohngruppen kennt man einander. Man sitzt am Mittag
                  gemeinsam am Tisch, spielt am Nachmittag eine Runde oder trinkt draussen einen
                  Kaffee. Wer lieber für sich bleibt, zieht sich ins eigene Zimmer zurück.
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-[#525454]">
                  Wer Freude daran hat, hilft beim Rüsten, beim Blumen giessen oder beim Tischdecken
                  mit – ganz freiwillig und ohne Druck.
                </p>
                <Link to="/pflegt-laebe/alltagsgestaltung" className="link-inline mt-5">
                  Mehr zur Alltagsgestaltung →
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
