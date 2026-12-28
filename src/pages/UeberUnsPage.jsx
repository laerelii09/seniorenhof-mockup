import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Heart, History, ShieldCheck, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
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
      title: 'Über uns – Menschlich, nah und verlässlich',
      lead: 'Unter dem Dach der Senecasa AG verbinden wir familiäre Wärme mit professioneller Pflege an zwei Standorten in der Region Bern.',
      crumb: 'Über uns',
    },
    philosophie: {
      title: 'Unsere Philosophie – PFLEGT LÄBE',
      lead: 'So viel Selbstbestimmung wie möglich, so viel Sicherheit und Unterstützung wie nötig.',
      crumb: 'Philosophie',
    },
    geschichte: {
      title: 'Unsere Geschichte',
      lead: 'Vom historischen Chorrichterhof in Iffwil bis zum heutigen Verbund mit dem Seniorenhuus am Moossee.',
      crumb: 'Geschichte',
    },
    traegerschaft: {
      title: 'Trägerschaft – Senecasa AG',
      lead: 'Klar strukturiert, regional verankert und langfristig orientiert für das Wohl unserer Bewohnerinnen und Bewohner.',
      crumb: 'Trägerschaft',
    },
    team: {
      title: 'Unser Team',
      lead: 'Menschen mit Fachkompetenz, Herzlichkeit und Freude am persönlichen Kontakt prägen unseren Alltag.',
      crumb: 'Team',
    },
    'bewohner-gemeinschaften': {
      title: 'Bewohner-Gemeinschaften',
      lead: 'Überschaubare Hausgemeinschaften, in denen man einander kennt, mitgestaltet und sich daheim fühlt.',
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

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* PHILOSOPHIE */}
        {(section === 'uebersicht' || section === 'philosophie') && (
          <section className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <Heart className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                <span>Wie zu Hause – mit der Sicherheit eines Pflegeheims</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
                Unser Leitgedanke <strong>«{COMPANY_INFO.claim}»</strong> steht für ein
                würdevolles, normales und lebendiges Alltagsleben im Alter. Bei uns bestimmen nicht
                starre Heimabläufe den Tag, sondern die persönlichen Gewohnheiten, Wünsche und
                Fähigkeiten jeder einzelnen Bewohnerin und jedes einzelnen Bewohners.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E2E3DF] bg-[#F8F8F6] p-5">
                  <h3 className="font-bold text-[#1B7576]">Selbstbestimmung achten</h3>
                  <p className="mt-1.5 text-base text-[#525450]">
                    Eigene Möbel, gewohnte Tagesrhythmen und persönliche Entscheidungen haben bei
                    uns ihren festen Platz.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E2E3DF] bg-[#F8F8F6] p-5">
                  <h3 className="font-bold text-[#1B7576]">Offene Häuser im Dorf</h3>
                  <p className="mt-1.5 text-base text-[#525450]">
                    Angehörige, Freunde, Kinder und Nachbarn sind jederzeit willkommen – unsere
                    Häuser sind Teil des Dorfes.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E3DF] shadow-xs">
                <img
                  src="/images/ausblick-fenster.jpg"
                  alt="Blick durch ein gemütliches Holzfenster mit Spitzen-Vorhang in den grünen Hofgarten"
                  className="h-96 w-full object-cover"
                />
              </div>
            </div>
          </section>
        )}

        {/* GESCHICHTE */}
        {(section === 'uebersicht' || section === 'geschichte') && (
          <section className="mb-16 rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-10">
            <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
              <History className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
              <span>Unsere Geschichte in Meilensteinen</span>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-[#E2E3DF] bg-white p-6">
                <span className="inline-block rounded-full bg-[#FEF4E7] px-3 py-1 text-sm font-bold text-[#A65604]">
                  Ursprung in Iffwil
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#21211F]">Vom Chorrichterhof zum Seniorenhof</h3>
                <p className="mt-2 text-base text-[#525450]">
                  Aus dem geschichtsträchtigen Berner Bauernhof mitten im Dorf entstand nach
                  behutsamer Erneuerung ein wohnlicher Lebensort für Seniorinnen und Senioren.
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E3DF] bg-white p-6">
                <span className="inline-block rounded-full bg-[#F4F8E0] px-3 py-1 text-sm font-bold text-[#4B5B0E]">
                  Seit 2019
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#21211F]">Seniorenhuus am Moossee</h3>
                <p className="mt-2 text-base text-[#525450]">
                  Anfang 2019 wurde die Pflegewohnung am Badweg in Moosseedorf übernommen und zum
                  heutigen Seniorenhuus ausgebaut – ausgezeichnet mit dem Innovationspreis von
                  Curaviva Bern.
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E3DF] bg-white p-6">
                <span className="inline-block rounded-full bg-[#EAF4F4] px-3 py-1 text-sm font-bold text-[#1B7576]">
                  Heute &amp; Zukunft
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#21211F]">Senecasa AG – Zwei Standorte</h3>
                <p className="mt-2 text-base text-[#525450]">
                  Unter dem gemeinsamen Dach der Senecasa AG entwickeln wir unser familiäres
                  Wohn- und Betreuungsmodell stetig weiter – bodenständig und zeitgemäss.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* TRÄGERSCHAFT */}
        {(section === 'uebersicht' || section === 'traegerschaft') && (
          <section className="mb-16">
            <div className="rounded-2xl border border-[#E2E3DF] bg-white p-6 shadow-2xs sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                    <Building2 className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                    <span>Trägerschaft: Die {COMPANY_INFO.name}</span>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
                    Die <strong>{COMPANY_INFO.name}</strong> ist die gemeinsame Trägerin des{' '}
                    <strong>Seniorenhofs Iffwil</strong> und des{' '}
                    <strong>Seniorenhuus Moosseedorf</strong>. Als eigenständige, regional
                    verwurzelte Trägerschaft legen wir Wert auf kurze Entscheidungswege, transparente
                    Tarife und eine nachhaltige Qualitätssicherung.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-base text-[#525450]">
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                      <span>Kantonale Betriebsbewilligung und anerkannte Pflegeheimliste Kanton Bern</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                      <span>Faire, transparente Taxordnung abgestimmt auf Ergänzungsleistungen (EL)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#4B5B0E]" aria-hidden="true" />
                      <span>Enge Zusammenarbeit im regionalen Verbund PFLEGT LÄBE</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col items-center gap-4 rounded-xl bg-[#EAEAEA] p-6 lg:col-span-4">
                  <img
                    src="/images/logo-seniorenhof.svg"
                    alt="Logo Seniorenhof"
                    className="h-14 w-auto"
                  />
                  <div className="h-px w-32 bg-[#9FA4A5]" aria-hidden="true" />
                  <img
                    src="/images/logo-seniorenhuus.svg"
                    alt="Logo Seniorenhuus"
                    className="h-14 w-auto"
                  />
                  <p className="text-center text-xs font-bold tracking-wider text-[#1B7576] uppercase">
                    Angebote der {COMPANY_INFO.name}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TEAM */}
        {(section === 'uebersicht' || section === 'team') && (
          <section className="mb-16">
            <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
              <Users className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
              <span>Unser Team &amp; Ansprechpersonen</span>
            </h2>
            <p className="mt-3 max-w-3xl text-lg text-[#525450]">
              Hinter einem guten Haus stehen verlässliche Menschen. Unsere Mitarbeitenden in Pflege,
              Betreuung, Küche, Hauswirtschaft und Administration arbeiten Hand in Hand.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.name}
                    className="rounded-xl border border-[#E2E3DF] bg-white p-6 shadow-2xs"
                  >
                    <p className="text-xs font-bold tracking-wide text-[#A65604] uppercase">
                      {member.location}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#21211F]">{member.name}</h3>
                    <p className="text-sm font-semibold text-[#1B7576]">{member.role}</p>
                    <p className="mt-3 text-base text-[#525450]">{member.bio}</p>
                  </article>
                ))}
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6]">
                  <img
                    src="/images/team-senecasa.jpg"
                    alt="Mitarbeitende der Senecasa AG in fröhlicher Runde"
                    className="h-72 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#1B7576]">
                      Möchten Sie Teil unseres Teams werden?
                    </h3>
                    <p className="mt-2 text-base text-[#525450]">
                      Entdecken Sie unsere offenen Stellen, Lehrstellen und flexiblen
                      Einsatzmöglichkeiten.
                    </p>
                    <Link to="/pflegt-schaffae" className="btn-primary mt-4">
                      <span>Zu PFLEGT SCHAFFÄ</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BEWOHNER-GEMEINSCHAFTEN */}
        {(section === 'uebersicht' || section === 'bewohner-gemeinschaften') && (
          <section className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#E2E3DF] bg-[#F4F8E0]/50 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/images/bewohner-gemeinschaft.jpg"
                alt="Bewohnerinnen und Betreuerin sitzen lachend mit verschiedenen Hüten am Tisch"
                className="h-80 w-full rounded-xl object-cover shadow-xs"
              />
            </div>
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#BED73B] px-3.5 py-1 text-sm font-bold text-[#21211F]">
                Gemeinschaft erleben
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                Bewohner-Gemeinschaften mit Herz
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#21211F]">
                In unseren überschaubaren Wohngruppen entsteht echte Vertrautheit. Man isst
                gemeinsam am grossen Tisch, plaudert bei einer Tasse Kaffee, feiert Geburtstage
                und respektiert gleichzeitig das Bedürfnis nach Rückzug im eigenen Zimmer.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#525450]">
                Wer mag, hilft beim Rüsten von Gemüse, beim Tischdecken oder beim Blumenpflegen –
                ganz ohne Zwang, einfach so, wie es Freude bereitet.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/pflegt-laebe/alltagsgestaltung" className="btn-petrol">
                  <span>Alltagsgestaltung entdecken</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/kontakt" className="btn-outline">
                  <span>Haus kennenlernen</span>
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
