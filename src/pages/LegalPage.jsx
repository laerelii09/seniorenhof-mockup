import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

export default function LegalPage({ type = 'impressum' }) {
  if (type === 'datenschutz') {
    return (
      <div>
        <PageHeader
          eyebrow="Rechtliches"
          title="Datenschutzerklärung"
          lead="Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir bearbeiten Personendaten sorgfältig und gemäss dem Schweizer Datenschutzgesetz (DSG)."
          breadcrumbs={[{ label: 'Datenschutz' }]}
        />

        <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-base leading-relaxed text-[#21211F] sm:px-6 lg:px-8 lg:py-16">
          <section>
            <h2 className="text-2xl font-bold text-[#1B7576]">1. Verantwortliche Stelle</h2>
            <p className="mt-3 text-[#525450]">
              Verantwortlich für die Datenbearbeitung auf dieser Webseite ist die{' '}
              <strong className="text-[#21211F]">{COMPANY_INFO.name}</strong> (Seniorenhof Iffwil,{' '}
              {LOCATIONS.iffwil.address.street}, {LOCATIONS.iffwil.address.zipCity}, und Seniorenhuus
              Moosseedorf, {LOCATIONS.moosseedorf.address.street}, {LOCATIONS.moosseedorf.address.zipCity}).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1B7576]">
              2. Erhebung und Bearbeitung von Personendaten
            </h2>
            <p className="mt-3 text-[#525450]">
              Wir bearbeiten Personendaten, die Sie uns im Rahmen einer Kontaktaufnahme, Anmeldung,
              Besichtigungsanfrage oder Bewerbung freiwillig mitteilen (z. B. Name, Telefonnummer,
              E-Mail-Adresse, gewünschter Standort und Inhalt Ihrer Anfrage). Diese Daten werden
              ausschliesslich zur Bearbeitung Ihres Anliegens verwendet und nicht ohne Ihre
              Einwilligung an unbeteiligte Dritte weitergegeben.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1B7576]">3. Aufbewahrung &amp; Datensicherheit</h2>
            <p className="mt-3 text-[#525450]">
              Wir treffen angemessene technische und organisatorische Sicherheitsmassnahmen, um Ihre
              Daten vor unbefugtem Zugriff, Verlust oder Missbrauch zu schützen. Personendaten werden
              nur so lange aufbewahrt, wie es für den jeweiligen Zweck oder aufgrund gesetzlicher
              Vorgaben erforderlich ist.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1B7576]">4. Ihre Rechte</h2>
            <p className="mt-3 text-[#525450]">
              Sie haben jederzeit das Recht auf Auskunft über Ihre bei uns gespeicherten Daten sowie
              auf Berichtigung oder Löschung, sofern keine gesetzlichen Aufbewahrungspflichten
              entgegenstehen. Wenden Sie sich dazu bitte direkt an{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-[#1B7576] underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>

          <div className="pt-4">
            <Link to="/kontakt" className="btn-outline">
              Zurück zum Kontakt
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Rechtliches"
        title="Impressum"
        lead="Angaben zur Betreiberin dieser Webseite und unseren beiden Standorten."
        breadcrumbs={[{ label: 'Impressum' }]}
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-base leading-relaxed text-[#21211F] sm:px-6 lg:px-8 lg:py-16">
        <section className="rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[#1B7576]">Herausgeberin &amp; Trägerschaft</h2>
          <p className="mt-3 font-bold text-[#21211F]">{COMPANY_INFO.name}</p>
          <p className="text-[#525450]">
            Leitung: {COMPANY_INFO.leitung}
            <br />
            Web: {COMPANY_INFO.domain}
            <br />
            E-Mail: {COMPANY_INFO.email}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E2E3DF] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-[#1B7576]">{LOCATIONS.iffwil.name}</h3>
              <p className="mt-1 text-[#525450]">
                {LOCATIONS.iffwil.address.street}
                <br />
                {LOCATIONS.iffwil.address.zipCity}
                <br />
                Tel. {LOCATIONS.iffwil.address.phone}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1B7576]">{LOCATIONS.moosseedorf.name}</h3>
              <p className="mt-1 text-[#525450]">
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
          <h2 className="text-2xl font-bold text-[#1B7576]">Haftungsausschluss</h2>
          <p className="mt-3 text-[#525450]">
            Alle Inhalte dieser Webseite wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit,
            Vollständigkeit und Aktualität der bereitgestellten Informationen übernehmen wir jedoch
            keine Gewähr. Haftungsansprüche gegen die {COMPANY_INFO.name} wegen Schäden materieller
            oder immaterieller Art werden im gesetzlich zulässigen Umfang ausgeschlossen.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#1B7576]">Urheberrechte</h2>
          <p className="mt-3 text-[#525450]">
            Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos, Logos und anderen
            Dateien auf dieser Webseite gehören ausschliesslich der {COMPANY_INFO.name} oder den
            speziell genannten Rechtsinhabern.
          </p>
        </section>

        <div className="pt-4">
          <Link to="/datenschutz" className="btn-outline">
            Zur Datenschutzerklärung
          </Link>
        </div>
      </div>
    </div>
  );
}
