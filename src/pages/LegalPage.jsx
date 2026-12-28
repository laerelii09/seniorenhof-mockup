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
          lead="Wir gehen sorgfältig mit Ihren Daten um und richten uns nach dem Schweizer Datenschutzgesetz (DSG)."
          breadcrumbs={[{ label: 'Datenschutz' }]}
        />

        <div className="mx-auto max-w-3xl space-y-10 px-5 py-14 text-[17px] leading-relaxed text-[#575752] sm:px-8 lg:py-20">
          <section>
            <h2 className="text-xl font-medium text-[#21211F]">1. Verantwortliche Stelle</h2>
            <p className="mt-3">
              Verantwortlich für diese Webseite ist die{' '}
              <strong className="font-medium text-[#21211F]">{COMPANY_INFO.name}</strong> (
              {LOCATIONS.iffwil.name}, {LOCATIONS.iffwil.address.street},{' '}
              {LOCATIONS.iffwil.address.zipCity}, sowie {LOCATIONS.moosseedorf.name},{' '}
              {LOCATIONS.moosseedorf.address.street}, {LOCATIONS.moosseedorf.address.zipCity}).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#21211F]">
              2. Bearbeitung von Personendaten
            </h2>
            <p className="mt-3">
              Wenn Sie uns per Formular, Telefon oder E-Mail schreiben, verwenden wir Ihre Angaben
              (z. B. Name, Telefonnummer, E-Mail-Adresse und Anliegen) ausschliesslich, um Ihre
              Anfrage zu beantworten. Wir geben keine Daten ohne Ihr Einverständnis an unbeteiligte
              Dritte weiter.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#21211F]">3. Aufbewahrung &amp; Sicherheit</h2>
            <p className="mt-3">
              Wir schützen Ihre Angaben mit geeigneten technischen und organisatorischen Massnahmen
              und bewahren sie nur so lange auf, wie es für die Bearbeitung oder aufgrund
              gesetzlicher Vorgaben nötig ist.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#21211F]">4. Auskunft &amp; Löschung</h2>
            <p className="mt-3">
              Sie können jederzeit Auskunft über Ihre gespeicherten Daten verlangen oder deren
              Berichtigung und Löschung beantragen. Schreiben Sie dazu an{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#21211F] underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>

          <div className="border-t border-[#DCDAD2] pt-6">
            <Link to="/kontakt" className="btn-line">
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
        lead="Angaben zur Betreiberin dieser Webseite und zu unseren beiden Standorten."
        breadcrumbs={[{ label: 'Impressum' }]}
      />

      <div className="mx-auto max-w-3xl space-y-10 px-5 py-14 text-[17px] leading-relaxed text-[#575752] sm:px-8 lg:py-20">
        <section className="border-b border-[#DCDAD2] pb-8">
          <h2 className="text-xl font-medium text-[#21211F]">Trägerschaft &amp; Herausgeberin</h2>
          <p className="mt-3 font-medium text-[#21211F]">{COMPANY_INFO.name}</p>
          <p>
            Leitung: {COMPANY_INFO.leitung}
            <br />
            Web: {COMPANY_INFO.domain}
            <br />
            E-Mail: {COMPANY_INFO.email}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-medium text-[#21211F]">{LOCATIONS.iffwil.name}</h3>
              <p className="mt-1">
                {LOCATIONS.iffwil.address.street}
                <br />
                {LOCATIONS.iffwil.address.zipCity}
                <br />
                Tel. {LOCATIONS.iffwil.address.phone}
              </p>
            </div>
            <div>
              <h3 className="font-medium text-[#21211F]">{LOCATIONS.moosseedorf.name}</h3>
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
          <h2 className="text-xl font-medium text-[#21211F]">Haftungsausschluss</h2>
          <p className="mt-3">
            Alle Angaben auf dieser Webseite werden sorgfältig geprüft. Für die Richtigkeit,
            Vollständigkeit und Aktualität können wir dennoch keine Gewähr übernehmen.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-[#21211F]">Urheberrechte</h2>
          <p className="mt-3">
            Texte, Fotos und Logos auf dieser Webseite gehören der {COMPANY_INFO.name}. Eine
            Weiterverwendung bedarf unserer vorgängigen Zustimmung.
          </p>
        </section>

        <div className="border-t border-[#DCDAD2] pt-6">
          <Link to="/datenschutz" className="btn-line">
            Zur Datenschutzerklärung
          </Link>
        </div>
      </div>
    </div>
  );
}
