import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { DOWNLOAD_DOCUMENTS } from '../data/content';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

const INITIAL_FORM = {
  standort: 'Seniorenhof Iffwil',
  anliegen: 'Besichtigung / Kennenlernen',
  vorname: '',
  nachname: '',
  telefon: '',
  email: '',
  nachricht: '',
  datenschutz: false,
};

export default function KontaktPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [downloadedDoc, setDownloadedDoc] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.vorname.trim()) {
      nextErrors.vorname = 'Bitte geben Sie Ihren Vornamen ein.';
    }
    if (!formData.nachname.trim()) {
      nextErrors.nachname = 'Bitte geben Sie Ihren Nachnamen ein.';
    }
    if (!formData.telefon.trim() && !formData.email.trim()) {
      nextErrors.kontakt =
        'Bitte geben Sie mindestens eine Telefonnummer oder eine E-Mail-Adresse an, damit wir Sie erreichen können.';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Bitte prüfen Sie das Format Ihrer E-Mail-Adresse.';
    }
    if (!formData.nachricht.trim() || formData.nachricht.trim().length < 10) {
      nextErrors.nachricht =
        'Bitte beschreiben Sie Ihr Anliegen kurz (mindestens 10 Zeichen).';
    }
    if (!formData.datenschutz) {
      nextErrors.datenschutz =
        'Bitte bestätigen Sie die Kenntnisnahme unserer Datenschutzerklärung.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name] || errors.kontakt) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        if (name === 'telefon' || name === 'email') delete copy.kontakt;
        return copy;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Kontakt & Dokumentation"
        title="Wir sind gerne persönlich für Sie da"
        lead="Ob Anmeldung, unverbindliche Besichtigung, Frage zu freien Plätzen oder Bewerbung – rufen Sie uns an oder senden Sie uns eine Nachricht."
        breadcrumbs={[{ label: 'Kontakt' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Direktkontakt beide Standorte */}
        <section aria-labelledby="direktkontakt-heading" className="mb-14">
          <h2 id="direktkontakt-heading" className="sr-only">
            Kontaktdaten der beiden Standorte
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc) => (
              <div
                key={loc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E3DF] border-t-4 border-t-[#F89728] bg-white p-6 shadow-2xs sm:p-8"
              >
                <div>
                  <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-12 w-auto" />
                  <div className="mt-5 space-y-2.5 text-base text-[#21211F]">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                      <span>
                        <strong>{loc.name}</strong>
                        <br />
                        {loc.address.street}, {loc.address.zipCity}
                      </span>
                    </p>
                    <p>
                      <a
                        href={loc.address.phoneHref}
                        className="inline-flex min-h-[44px] items-center gap-2.5 font-bold text-[#1B7576] hover:underline"
                      >
                        <Phone className="h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                        <span>Tel. {loc.address.phone}</span>
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="inline-flex min-h-[44px] items-center gap-2.5 text-[#525450] hover:text-[#1B7576] hover:underline"
                      >
                        <Mail className="h-5 w-5 shrink-0 text-[#1B7576]" aria-hidden="true" />
                        <span>{COMPANY_INFO.email}</span>
                      </a>
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-[#E2E3DF] pt-4 text-sm text-[#525450]">
                  Telefonisch erreichbar: Montag bis Freitag, 08:00 – 17:00 Uhr (Pflege rund um die Uhr).
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Anmelde- & Kontaktformular + Dokumentation */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Interaktives Anmeldeformular */}
          <section
            aria-labelledby="formular-heading"
            className="rounded-2xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 sm:p-8 lg:col-span-7"
          >
            <h2 id="formular-heading" className="text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
              Anmelde- &amp; Anfrageformular
            </h2>
            <p className="mt-2 text-base text-[#525450]">
              Füllen Sie das Formular bequem online aus. Wir melden uns in der Regel innert eines
              Arbeitstags persönlich bei Ihnen.
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border-2 border-[#BED73B] bg-white p-6 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-7 w-7 shrink-0 text-[#4B5B0E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-[#1B7576]">
                      Herzlichen Dank für Ihre Nachricht, {formData.vorname} {formData.nachname}!
                    </h3>
                    <p className="mt-2 text-base text-[#21211F]">
                      Ihre Anfrage zum Thema <strong>«{formData.anliegen}»</strong> für den
                      Standort <strong>{formData.standort}</strong> wurde erfolgreich übermittelt.
                      Unser Team meldet sich raschmöglichst persönlich bei Ihnen.
                    </p>
                    <p className="mt-3 text-sm text-[#525450]">
                      Hinweis: Dies ist ein interaktives Mockup – es wurden keine Daten an einen
                      externen Server gesendet.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-outline mt-5"
                    >
                      Weitere Anfrage senden
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border-2 border-[#ED1C24] bg-white p-4 text-sm text-[#21211F]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-[#ED1C24]">
                        Bitte prüfen Sie Ihre Angaben:
                      </p>
                      <p className="mt-0.5 text-[#525450]">
                        Einzelne Pflichtfelder sind noch unvollständig oder fehlerhaft ausgefüllt.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="standort"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      Gewünschter Standort
                    </label>
                    <select
                      id="standort"
                      name="standort"
                      value={formData.standort}
                      onChange={handleChange}
                      className="mt-1.5 h-[50px] w-full rounded-lg border border-[#9FA4A5] bg-white px-4 text-base text-[#21211F]"
                    >
                      <option value="Seniorenhof Iffwil">Seniorenhof Iffwil</option>
                      <option value="Seniorenhuus Moosseedorf">Seniorenhuus Moosseedorf</option>
                      <option value="Beide Standorte / Beratung">Beide Standorte / Beratung</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="anliegen"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      Ihr Anliegen
                    </label>
                    <select
                      id="anliegen"
                      name="anliegen"
                      value={formData.anliegen}
                      onChange={handleChange}
                      className="mt-1.5 h-[50px] w-full rounded-lg border border-[#9FA4A5] bg-white px-4 text-base text-[#21211F]"
                    >
                      <option value="Besichtigung / Kennenlernen">Besichtigung / Kennenlernen</option>
                      <option value="Anmeldung Pflege & Betreuung">Anmeldung Pflege &amp; Betreuung</option>
                      <option value="Betreutes Wohnen">Betreutes Wohnen</option>
                      <option value="Tagesgast / Ferienaufenthalt">Tagesgast / Ferienaufenthalt</option>
                      <option value="Bewerbung / PFLEGT SCHAFFÄ">Bewerbung / PFLEGT SCHAFFÄ</option>
                      <option value="Allgemeine Frage">Allgemeine Frage</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="vorname"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      Vorname <span className="text-[#ED1C24]">*</span>
                    </label>
                    <input
                      id="vorname"
                      name="vorname"
                      type="text"
                      autoComplete="given-name"
                      value={formData.vorname}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.vorname)}
                      className={`mt-1.5 min-h-[48px] w-full rounded-lg border bg-white px-4 py-2.5 text-base ${
                        errors.vorname ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                      placeholder="z. B. Maria"
                    />
                    {errors.vorname && (
                      <p className="mt-1 text-sm font-medium text-[#ED1C24]">
                        {errors.vorname}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="nachname"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      Nachname <span className="text-[#ED1C24]">*</span>
                    </label>
                    <input
                      id="nachname"
                      name="nachname"
                      type="text"
                      autoComplete="family-name"
                      value={formData.nachname}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.nachname)}
                      className={`mt-1.5 min-h-[48px] w-full rounded-lg border bg-white px-4 py-2.5 text-base ${
                        errors.nachname ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                      placeholder="z. B. Muster"
                    />
                    {errors.nachname && (
                      <p className="mt-1 text-sm font-medium text-[#ED1C24]">
                        {errors.nachname}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="telefon"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      Telefonnummer
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      autoComplete="tel"
                      value={formData.telefon}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.kontakt)}
                      className={`mt-1.5 min-h-[48px] w-full rounded-lg border bg-white px-4 py-2.5 text-base ${
                        errors.kontakt ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                      placeholder="z. B. 031 761 00 00"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-base font-semibold text-[#21211F]"
                    >
                      E-Mail-Adresse
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email || errors.kontakt)}
                      className={`mt-1.5 min-h-[48px] w-full rounded-lg border bg-white px-4 py-2.5 text-base ${
                        errors.email || errors.kontakt ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                      placeholder="name@beispiel.ch"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm font-medium text-[#ED1C24]">{errors.email}</p>
                    )}
                  </div>
                </div>
                {errors.kontakt && (
                  <p className="text-sm font-medium text-[#ED1C24]">{errors.kontakt}</p>
                )}

                <div>
                  <label
                    htmlFor="nachricht"
                    className="block text-base font-semibold text-[#21211F]"
                  >
                    Ihre Nachricht / Fragen <span className="text-[#ED1C24]">*</span>
                  </label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    rows={4}
                    value={formData.nachricht}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.nachricht)}
                    className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-base ${
                      errors.nachricht ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                    }`}
                    placeholder="Wobei dürfen wir Sie unterstützen? Teilen Sie uns gerne auch mit, wann wir Sie telefonisch am besten erreichen."
                  />
                  {errors.nachricht && (
                    <p className="mt-1 text-sm font-medium text-[#ED1C24]">
                      {errors.nachricht}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="datenschutz"
                      checked={formData.datenschutz}
                      onChange={handleChange}
                      className="mt-1.5 h-5 w-5 rounded border-[#9FA4A5] accent-[#1B7576]"
                    />
                    <span className="text-sm leading-relaxed text-[#525450]">
                      Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage
                      verwendet werden. Weitere Informationen finden Sie in unserer{' '}
                      <Link
                        to="/datenschutz"
                        className="font-semibold text-[#1B7576] underline"
                      >
                        Datenschutzerklärung
                      </Link>
                      . <span className="text-[#ED1C24]">*</span>
                    </span>
                  </label>
                  {errors.datenschutz && (
                    <p className="mt-1 text-sm font-medium text-[#ED1C24]">
                      {errors.datenschutz}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send className="h-5 w-5" aria-hidden="true" />
                  <span>Anfrage unverbindlich absenden</span>
                </button>
              </form>
            )}
          </section>

          {/* Dokumentation / Downloads */}
          <section
            aria-labelledby="downloads-heading"
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#E2E3DF] bg-white p-6 shadow-2xs sm:p-8">
              <span className="inline-block rounded-full bg-[#F4F8E0] px-3.5 py-1 text-sm font-bold text-[#4B5B0E]">
                Dokumentation &amp; Downloads
              </span>
              <h2
                id="downloads-heading"
                className="mt-3 text-2xl font-extrabold text-[#1B7576]"
              >
                Unterlagen zum Herunterladen
              </h2>
              <p className="mt-2 text-base text-[#525450]">
                Alle wichtigen Dokumente zu unseren Standorten, Angeboten und Tarifen übersichtlich
                zusammengestellt. Auf Wunsch senden wir Ihnen alles auch gerne per Post zu.
              </p>

              <div className="mt-6 space-y-4">
                {DOWNLOAD_DOCUMENTS.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E3DF] bg-[#F8F8F6] p-4 transition-colors hover:border-[#F89728]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FEF4E7] text-[#A65604]">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-[#21211F]">{doc.title}</h3>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#1B7576] ring-1 ring-[#E2E3DF]">
                            {doc.locationTag}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#525450]">{doc.subtitle}</p>
                        <p className="mt-1 text-xs font-medium text-[#525450]">{doc.meta}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDownloadedDoc(doc)}
                      className="btn-outline w-full justify-center py-2 text-sm"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Dokument herunterladen</span>
                    </button>
                  </div>
                ))}
              </div>

              {downloadedDoc && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-xl border border-[#BED73B] bg-[#F4F8E0] p-4 text-sm text-[#21211F]"
                >
                  <p className="font-bold text-[#4B5B0E]">
                    Download-Vorschau: {downloadedDoc.title}
                  </p>
                  <p className="mt-1">
                    Im finalen Webauftritt startet hier der direkte PDF-Download ({downloadedDoc.meta}).
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
