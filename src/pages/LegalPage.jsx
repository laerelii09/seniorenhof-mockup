import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

const PRIVACY_SECTIONS = [
  { id: 'verantwortliche-stelle', label: '1. Verantwortliche Stelle' },
  { id: 'grundsaetze', label: '2. Grundsätze der Datenbearbeitung' },
  { id: 'kontaktformular', label: '3. Kontaktformular & Anfragen' },
  { id: 'server-logfiles', label: '4. Besuch unserer Webseite (Logfiles)' },
  { id: 'weitergabe-sicherheit', label: '5. Datensicherheit & Weitergabe' },
  { id: 'aufbewahrung', label: '6. Aufbewahrungsdauer' },
  { id: 'rechte', label: '7. Ihre Rechte nach revDSG' },
];

export default function LegalPage({ type = 'impressum' }) {
  if (type === 'datenschutz') {
    return (
      <div>
        <PageHeader
          title="Datenschutzerklärung"
          lead="Der sorgfältige Umgang mit Ihren Personendaten ist uns wichtig. Nachfolgend informieren wir Sie transparent über die Datenbearbeitung auf unserer Webseite gemäss dem Schweizer Datenschutzgesetz (revDSG)."
          breadcrumbs={[{ label: 'Datenschutz' }]}
        />

        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Inhaltsverzeichnis links */}
            <aside className="lg:col-span-4">
              <div className="rounded-sm border border-[#DADCDC] bg-[#F8F8F8] p-6 lg:sticky lg:top-40">
                <h2 className="text-base font-semibold text-[#1B7576]">Inhaltsübersicht</h2>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {PRIVACY_SECTIONS.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById(item.id)
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[36px] items-center text-left text-[#525454] transition-colors hover:text-[#1B7576] hover:underline"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[#DADCDC] pt-4 text-xs text-[#525454]">
                  Stand: Dezember 2026
                </p>
              </div>
            </aside>

            {/* Strukturierter Haupttext rechts */}
            <div className="space-y-12 text-[17px] leading-relaxed text-[#525454] lg:col-span-8">
              <Reveal>
                <section id="verantwortliche-stelle" className="scroll-mt-40">
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    1. Verantwortliche Stelle
                  </h2>
                  <p className="mt-3">
                    Verantwortlich für die Datenbearbeitung auf dieser Webseite ({COMPANY_INFO.domain}
                    ) ist die <strong className="font-semibold text-[#21211F]">{COMPANY_INFO.name}</strong>:
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-5 rounded-sm border border-[#DADCDC] bg-[#F8F8F8] p-6 sm:grid-cols-2">
                    <div>
                      <p className="font-semibold text-[#21211F]">{LOCATIONS.iffwil.fullName}</p>
                      <p className="mt-1 text-[15px]">
                        {LOCATIONS.iffwil.address.street}
                        <br />
                        {LOCATIONS.iffwil.address.zipCity}
                        <br />
                        Tel. {LOCATIONS.iffwil.address.phone}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#21211F]">{LOCATIONS.moosseedorf.fullName}</p>
                      <p className="mt-1 text-[15px]">
                        {LOCATIONS.moosseedorf.address.street}
                        <br />
                        {LOCATIONS.moosseedorf.address.zipCity}
                        <br />
                        Tel. {LOCATIONS.moosseedorf.address.phone}
                      </p>
                    </div>
                    <div className="border-t border-[#DADCDC] pt-4 text-[15px] sm:col-span-2">
                      E-Mail für Datenschutzanfragen:{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold text-[#1B7576] underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="grundsaetze"
                  className="scroll-mt-40 border-t border-[#DADCDC] pt-10"
                >
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    2. Grundsätze der Datenbearbeitung
                  </h2>
                  <p className="mt-3">
                    Wir bearbeiten Personendaten im Einklang mit dem Schweizer Bundesgesetz über den
                    Datenschutz (revDSG). Wir erheben nur jene Daten, die für den jeweiligen Zweck
                    tatsächlich erforderlich sind, und behandeln insbesondere gesundheitsbezogene
                    oder familiäre Angaben besonders vertraulich.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="kontaktformular"
                  className="scroll-mt-40 border-t border-[#DADCDC] pt-10"
                >
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    3. Kontaktformular &amp; Anfragen
                  </h2>
                  <p className="mt-3">
                    Wenn Sie uns über das{' '}
                    <Link to="/kontakt" className="font-semibold text-[#1B7576] underline">
                      Kontaktformular
                    </Link>{' '}
                    eine Nachricht senden, werden folgende Angaben von Ihnen bearbeitet:
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    <li>
                      <strong className="font-semibold text-[#21211F]">Pflichtangaben:</strong>{' '}
                      Name, E-Mail-Adresse, Inhalt Ihrer Nachricht sowie Ihre Bestätigung der
                      Datenschutzerklärung (Checkbox).
                    </li>
                    <li>
                      <strong className="font-semibold text-[#21211F]">Freiwillige Angaben:</strong>{' '}
                      Gewünschter Standort (Iffwil oder Moosseedorf), Art des Anliegens sowie Ihre
                      Telefonnummer für einen Rückruf.
                    </li>
                  </ul>
                  <div className="mt-5 border-l-4 border-[#F89728] bg-[#F8F8F8] p-5 text-[16px]">
                    <p className="font-semibold text-[#21211F]">Zweck &amp; Einwilligung</p>
                    <p className="mt-1">
                      Ihre Angaben aus dem Kontaktformular verwenden wir ausschliesslich, um Ihr
                      Anliegen zu prüfen, Ihre Anfrage zu beantworten oder eine gewünschte
                      Besichtigung bzw. Anmeldung vorzubereiten. Mit dem Anhaken der
                      Datenschutz-Checkbox willigen Sie in diese Bearbeitung ein. Sie können Ihre
                      Einwilligung jederzeit formlos per E-Mail widerrufen.
                    </p>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="server-logfiles"
                  className="scroll-mt-40 border-t border-[#DADCDC] pt-10"
                >
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    4. Besuch unserer Webseite (Server-Logfiles)
                  </h2>
                  <p className="mt-3">
                    Beim Aufruf unserer Webseite speichert der Hosting-Anbieter aus technischen
                    Gründen automatisch Zugriffsdaten in sogenannten Server-Logfiles (z. B. Datum
                    und Uhrzeit des Zugriffs, aufgerufene Seite, Browsertyp und gekürzte
                    IP-Adresse). Diese Daten dienen ausschliesslich dem sicheren und stabilen
                    Betrieb der Webseite und lassen keine Rückschlüsse auf Ihre Person zu.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="weitergabe-sicherheit"
                  className="scroll-mt-40 border-t border-[#DADCDC] pt-10"
                >
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    5. Datensicherheit &amp; Weitergabe an Dritte
                  </h2>
                  <p className="mt-3">
                    Unsere Webseite nutzt eine verschlüsselte Übertragung (SSL/TLS), damit Ihre
                    Eingaben im Kontaktformular bei der Übermittlung geschützt sind. Eine Weitergabe
                    Ihrer Daten an unbeteiligte Dritte erfolgt nicht – ausser dies ist für die
                    Bearbeitung Ihres Anliegens ausdrücklich gewünscht oder gesetzlich vorgeschrieben.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section
                  id="aufbewahrung"
                  className="scroll-mt-40 border-t border-[#DADCDC] pt-10"
                >
                  <h2 className="text-2xl font-semibold text-[#1B7576]">6. Aufbewahrungsdauer</h2>
                  <p className="mt-3">
                    Wir speichern Personendaten aus Kontaktanfragen nur so lange, wie dies zur
                    Bearbeitung Ihres Anliegens oder aufgrund gesetzlicher Aufbewahrungspflichten
                    erforderlich ist. Danach werden die Daten gelöscht oder anonymisiert.
                  </p>
                </section>
              </Reveal>

              <Reveal>
                <section id="rechte" className="scroll-mt-40 border-t border-[#DADCDC] pt-10">
                  <h2 className="text-2xl font-semibold text-[#1B7576]">
                    7. Ihre Rechte nach Schweizer Datenschutzgesetz (revDSG)
                  </h2>
                  <p className="mt-3">Sie haben im Rahmen des geltenden Datenschutzrechts das Recht auf:</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>Auskunft über die bei uns gespeicherten Personendaten,</li>
                    <li>Berichtigung unrichtiger oder unvollständiger Angaben,</li>
                    <li>Löschung Ihrer Daten, sofern keine gesetzlichen Pflichten entgegenstehen,</li>
                    <li>Herausgabe bestimmter Personendaten in einem gängigen Format,</li>
                    <li>Widerruf einer einmal erteilten Einwilligung (z. B. beim Kontaktformular).</li>
                  </ul>
                  <p className="mt-4">
                    Für Anliegen zu Ihren Rechten wenden Sie sich bitte direkt an{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-[#1B7576] underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    . Zuständige Aufsichtsbehörde in der Schweiz ist der Eidgenössische Datenschutz-
                    und Öffentlichkeitsbeauftragte (EDÖB).
                  </p>
                </section>
              </Reveal>

              <div className="border-t border-[#DADCDC] pt-6">
                <Link to="/kontakt" className="link-inline">
                  Zurück zum Kontaktformular →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Impressum"
        lead="Angaben zur Betreiberin dieser Webseite und zu unseren beiden Standorten."
        breadcrumbs={[{ label: 'Impressum' }]}
      />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="max-w-2xl space-y-10 text-[17px] leading-relaxed text-[#525454]">
          <section className="border-b border-[#DADCDC] pb-8">
            <h2 className="text-xl font-semibold text-[#1B7576]">Trägerschaft &amp; Herausgeberin</h2>
            <p className="mt-3 font-semibold text-[#21211F]">{COMPANY_INFO.name}</p>
            <p>
              Leitung: {COMPANY_INFO.leitung}
              <br />
              Web: {COMPANY_INFO.domain}
              <br />
              E-Mail: {COMPANY_INFO.email}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-[#21211F]">{LOCATIONS.iffwil.name}</h3>
                <p className="mt-1">
                  {LOCATIONS.iffwil.address.street}
                  <br />
                  {LOCATIONS.iffwil.address.zipCity}
                  <br />
                  Tel. {LOCATIONS.iffwil.address.phone}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#21211F]">{LOCATIONS.moosseedorf.name}</h3>
                <p className="mt-1">
                  {LOCATIONS.moosseedorf.address.street}
                  <br />
                  {LOCATIONS.moosseedorf.address.zipCity}
                  <br />
                  Tel. {LOCATIONS.moosseedorf.address.phone}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1B7576]">Haftungsausschluss</h2>
            <p className="mt-3">
              Alle Angaben auf dieser Webseite werden sorgfältig geprüft. Für die Richtigkeit,
              Vollständigkeit und Aktualität können wir dennoch keine Gewähr übernehmen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1B7576]">Urheberrechte</h2>
            <p className="mt-3">
              Texte, Fotos und Logos auf dieser Webseite gehören der {COMPANY_INFO.name}. Eine
              Weiterverwendung bedarf unserer vorgängigen Zustimmung.
            </p>
          </section>

          <div className="border-t border-[#DADCDC] pt-6">
            <Link to="/datenschutz" className="link-inline">
              Zur Datenschutzerklärung →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
