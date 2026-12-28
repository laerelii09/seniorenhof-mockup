import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import ThinArrow from '../components/ThinArrow';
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
      <PageHeader
        eyebrow="Über uns"
        title={current.title}
        lead={current.lead}
        breadcrumbs={breadcrumbs}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten Über uns" />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        {/* PHILOSOPHIE */}
        {(section === 'uebersicht' || section === 'philosophie') && (
          <section className="mb-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="editorial-label">Unser Leitgedanke</span>
              <h2 className="mt-2 text-2xl font-normal text-[#21211F] sm:text-3xl">
                Wohnen wie daheim – mit der Sicherheit einer guten Pflege
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[#575752]">
                «{COMPANY_INFO.claim}» heisst für uns: Der Alltag richtet sich nicht nach starren
                Heimregeln, sondern nach den Menschen, die bei uns wohnen. Wer gerne früh aufsteht,
                trinkt seinen Kaffee früh. Wer lieber ausschlafen möchte, nimmt es gemütlicher.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                Eigene Möbel und vertraute Gegenstände geben einem Zimmer Charakter. Genauso wichtig
                ist uns, dass unsere Häuser offen bleiben – für Angehörige, Enkelkinder, Freunde
                und Nachbarn aus dem Dorf.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/ausblick-fenster.jpg"
                alt="Blick durch das Holzfenster mit Spitzen-Vorhang hinaus in den Hofgarten"
                className="h-96 w-full object-cover"
              />
            </div>
          </section>
        )}

        {/* GESCHICHTE */}
        {(section === 'uebersicht' || section === 'geschichte') && (
          <section className="mb-20 border-t border-[#DCDAD2] pt-14">
            <span className="editorial-label">Entwicklung</span>
            <h2 className="mt-2 text-2xl font-normal text-[#21211F] sm:text-3xl">
              Wie unsere beiden Häuser zusammengefunden haben
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
              <div className="border-t border-[#C9731A] pt-5">
                <p className="text-[14px] font-medium text-[#C9731A]">Ursprung in Iffwil</p>
                <h3 className="mt-2 text-xl font-medium text-[#21211F]">
                  Vom Chorrichterhof zum Seniorenhof
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[#575752]">
                  Aus dem ehemaligen Bauernhof mitten im Dorf Iffwil entstand nach einem behutsamen
                  Umbau der heutige Seniorenhof mit Pflegestudios, Wohnungen im Stöckli und offenem
                  Hofcafé.
                </p>
              </div>
              <div className="border-t border-[#738832] pt-5">
                <p className="text-[14px] font-medium text-[#738832]">Seit 2019</p>
                <h3 className="mt-2 text-xl font-medium text-[#21211F]">
                  Seniorenhuus am Moossee
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[#575752]">
                  Anfang 2019 übernahm der Seniorenhof die kleine Pflegewohnung am Badweg in
                  Moosseedorf und baute sie zum Seniorenhuus aus. Im selben Jahr erhielt das Konzept
                  den Innovationspreis von Curaviva Bern.
                </p>
              </div>
              <div className="border-t border-[#B9B7AE] pt-5">
                <p className="text-[14px] font-medium text-[#575752]">Heute</p>
                <h3 className="mt-2 text-xl font-medium text-[#21211F]">
                  Gemeinsam unter der Senecasa AG
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[#575752]">
                  Heute gehören beide Standorte zur Senecasa AG. Sie behalten ihren eigenen
                  Charakter im Dorf und am See, teilen sich aber Fachwissen, Küche und Leitung.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* TRÄGERSCHAFT */}
        {(section === 'uebersicht' || section === 'traegerschaft') && (
          <section className="mb-20 border-t border-[#DCDAD2] pt-14">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="editorial-label">Organisation</span>
                <h2 className="mt-2 text-2xl font-normal text-[#21211F] sm:text-3xl">
                  Trägerschaft: {COMPANY_INFO.name}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                  Die {COMPANY_INFO.name} trägt den Seniorenhof Iffwil und das Seniorenhuus
                  Moosseedorf. Beide Betriebe stehen auf der Pflegeheimliste des Kantons Bern. Die
                  Taxen sind transparent aufgebaut und richten sich nach den kantonalen Vorgaben
                  sowie den Limiten für Ergänzungsleistungen (EL).
                </p>
                <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                  Kurze Wege in der Führung erlauben es uns, rasch und unbürokratisch auf die
                  Anliegen von Bewohnenden, Angehörigen und Mitarbeitenden einzugehen.
                </p>
              </div>
              <div className="bg-[#ECECE8] p-8 lg:col-span-5">
                <div className="flex flex-col items-center gap-5">
                  <img
                    src="/images/logo-seniorenhof.svg"
                    alt="Logo Seniorenhof"
                    className="h-14 w-auto"
                  />
                  <span className="h-px w-24 bg-[#B9B7AE]" aria-hidden="true" />
                  <img
                    src="/images/logo-seniorenhuus.svg"
                    alt="Logo Seniorenhuus"
                    className="h-14 w-auto"
                  />
                  <p className="mt-2 text-center text-xs tracking-[0.12em] text-[#575752] uppercase">
                    Angebote der {COMPANY_INFO.name}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TEAM */}
        {(section === 'uebersicht' || section === 'team') && (
          <section className="mb-20 border-t border-[#DCDAD2] pt-14">
            <span className="editorial-label">Ansprechpersonen</span>
            <h2 className="mt-2 text-2xl font-normal text-[#21211F] sm:text-3xl">Unser Team</h2>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="divide-y divide-[#DCDAD2] lg:col-span-7">
                {TEAM_MEMBERS.map((member) => (
                  <div key={member.name} className="py-6 first:pt-0">
                    <p className="text-[13px] tracking-[0.06em] text-[#738832] uppercase">
                      {member.location}
                    </p>
                    <h3 className="mt-1 text-xl font-medium text-[#21211F]">{member.name}</h3>
                    <p className="text-[15px] font-medium text-[#C9731A]">{member.role}</p>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">{member.bio}</p>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-5">
                <img
                  src="/images/team-senecasa.jpg"
                  alt="Mitarbeitende der Senecasa AG"
                  className="h-72 w-full object-cover"
                />
                <p className="mt-4 text-[16px] text-[#575752]">
                  Möchten Sie bei uns mitarbeiten oder ein Praktikum machen?
                </p>
                <Link to="/pflegt-schaffae" className="text-arrow-link mt-2">
                  <span>Zu PFLEGT SCHAFFÄ</span>
                  <ThinArrow />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* BEWOHNER-GEMEINSCHAFTEN */}
        {(section === 'uebersicht' || section === 'bewohner-gemeinschaften') && (
          <section className="border-t border-[#DCDAD2] pt-14">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <img
                  src="/images/bewohner-gemeinschaft.jpg"
                  alt="Bewohnerinnen und Betreuerin am Tisch beim Hüte-Anprobieren"
                  className="h-80 w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="editorial-label">Zusammenleben</span>
                <h2 className="mt-2 text-2xl font-normal text-[#21211F] sm:text-3xl">
                  Bewohner-Gemeinschaften
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#575752]">
                  In unseren überschaubaren Wohngruppen kennt man einander. Man sitzt am Mittag
                  gemeinsam am Tisch, spielt am Nachmittag eine Runde oder trinkt draussen einen
                  Kaffee. Wer lieber für sich bleibt, zieht sich ins eigene Zimmer zurück.
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-[#575752]">
                  Wer Freude daran hat, hilft beim Rüsten, beim Blumen giessen oder beim Tischdecken
                  mit – ganz freiwillig und ohne Druck.
                </p>
                <Link to="/pflegt-laebe/alltagsgestaltung" className="text-arrow-link mt-5">
                  <span>Mehr zur Alltagsgestaltung</span>
                  <ThinArrow />
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
