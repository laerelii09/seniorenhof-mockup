import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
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
        'Bitte geben Sie eine Telefonnummer oder eine E-Mail-Adresse an, damit wir Sie erreichen.';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Bitte prüfen Sie die E-Mail-Adresse.';
    }
    if (!formData.nachricht.trim() || formData.nachricht.trim().length < 10) {
      nextErrors.nachricht = 'Bitte schreiben Sie kurz, worum es geht (mindestens 10 Zeichen).';
    }
    if (!formData.datenschutz) {
      nextErrors.datenschutz = 'Bitte bestätigen Sie den Hinweis zum Datenschutz.';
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
        title="Kontakt"
        lead="Rufen Sie uns an, schreiben Sie uns eine Nachricht oder laden Sie unsere Unterlagen herunter. Wir nehmen uns gerne Zeit für Ihre Fragen."
        breadcrumbs={[{ label: 'Kontakt' }]}
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        {/* Beide Standorte nebeneinander, offen mit feinen Linien */}
        <section
          aria-label="Adressen und Telefonnummern"
          className="mb-16 grid grid-cols-1 gap-10 border-b border-[#DCDAD2] pb-14 md:grid-cols-2 md:gap-14"
        >
          {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc) => (
            <div key={loc.id}>
              <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-12 w-auto" />
              <div className="mt-5 space-y-1 text-[17px] text-[#21211F]">
                <p className="font-medium">{loc.name}</p>
                <p className="text-[#575752]">
                  {loc.address.street}, {loc.address.zipCity}
                </p>
                <p className="pt-2">
                  <a
                    href={loc.address.phoneHref}
                    className="inline-flex min-h-[44px] items-center font-medium text-[#738832] hover:underline"
                  >
                    Tel. {loc.address.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex min-h-[40px] items-center text-[#575752] hover:text-[#21211F] hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
              <p className="mt-3 text-[14px] text-[#575752]">
                Administration: Montag bis Freitag, 08:00 – 17:00 Uhr.
              </p>
            </div>
          ))}
        </section>

        {/* Formular links, Dokumentation rechts */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Anmelde- & Anfrageformular */}
          <section aria-labelledby="formular-heading" className="lg:col-span-7">
            <span className="editorial-label">Schreiben Sie uns</span>
            <h2
              id="formular-heading"
              className="mt-2 text-2xl font-light text-[#21211F] sm:text-3xl"
            >
              Anmelde- &amp; Anfrageformular
            </h2>
            <p className="mt-3 text-[16px] text-[#575752]">
              Wir melden uns in der Regel innert eines Arbeitstags bei Ihnen.
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border-l-2 border-[#738832] bg-[#F2F5E9] p-6"
              >
                <h3 className="text-xl font-medium text-[#21211F]">
                  Vielen Dank für Ihre Anfrage, {formData.vorname} {formData.nachname}.
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">
                  Wir haben Ihre Nachricht zum Thema «{formData.anliegen}» ({formData.standort})
                  erhalten und melden uns bald persönlich bei Ihnen.
                </p>
                <p className="mt-3 text-[14px] text-[#575752]">
                  Mockup-Hinweis: Es wurden keine Daten an einen externen Server übermittelt.
                </p>
                <button type="button" onClick={handleReset} className="btn-line mt-5">
                  Weitere Nachricht schreiben
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="border-l-2 border-[#B91C1C] bg-[#FDF2F2] px-5 py-4 text-[15px] text-[#21211F]"
                  >
                    <p className="font-medium text-[#B91C1C]">Bitte prüfen Sie Ihre Eingaben.</p>
                    <p className="mt-0.5 text-[#575752]">
                      Einzelne Felder sind noch leer oder unvollständig.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="standort"
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      Standort
                    </label>
                    <select
                      id="standort"
                      name="standort"
                      value={formData.standort}
                      onChange={handleChange}
                      className="mt-1.5 h-[50px] w-full rounded-[3px] border border-[#B9B7AE] bg-white px-4 text-[16px] text-[#21211F]"
                    >
                      <option value="Seniorenhof Iffwil">Seniorenhof Iffwil</option>
                      <option value="Seniorenhuus Moosseedorf">Seniorenhuus Moosseedorf</option>
                      <option value="Beide Standorte">Beide Standorte / Beratung</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="anliegen"
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      Anliegen
                    </label>
                    <select
                      id="anliegen"
                      name="anliegen"
                      value={formData.anliegen}
                      onChange={handleChange}
                      className="mt-1.5 h-[50px] w-full rounded-[3px] border border-[#B9B7AE] bg-white px-4 text-[16px] text-[#21211F]"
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
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      Vorname <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="vorname"
                      name="vorname"
                      type="text"
                      autoComplete="given-name"
                      value={formData.vorname}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.vorname)}
                      className={`mt-1.5 h-[50px] w-full rounded-[3px] border bg-white px-4 text-[16px] ${
                        errors.vorname ? 'border-[#B91C1C]' : 'border-[#B9B7AE]'
                      }`}
                    />
                    {errors.vorname && (
                      <p className="mt-1 text-[14px] text-[#B91C1C]">{errors.vorname}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="nachname"
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      Nachname <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="nachname"
                      name="nachname"
                      type="text"
                      autoComplete="family-name"
                      value={formData.nachname}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.nachname)}
                      className={`mt-1.5 h-[50px] w-full rounded-[3px] border bg-white px-4 text-[16px] ${
                        errors.nachname ? 'border-[#B91C1C]' : 'border-[#B9B7AE]'
                      }`}
                    />
                    {errors.nachname && (
                      <p className="mt-1 text-[14px] text-[#B91C1C]">{errors.nachname}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="telefon"
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      Telefon
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      autoComplete="tel"
                      value={formData.telefon}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.kontakt)}
                      className={`mt-1.5 h-[50px] w-full rounded-[3px] border bg-white px-4 text-[16px] ${
                        errors.kontakt ? 'border-[#B91C1C]' : 'border-[#B9B7AE]'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[15px] font-medium text-[#21211F]"
                    >
                      E-Mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email || errors.kontakt)}
                      className={`mt-1.5 h-[50px] w-full rounded-[3px] border bg-white px-4 text-[16px] ${
                        errors.email || errors.kontakt ? 'border-[#B91C1C]' : 'border-[#B9B7AE]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[14px] text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>
                </div>
                {errors.kontakt && (
                  <p className="text-[14px] text-[#B91C1C]">{errors.kontakt}</p>
                )}

                <div>
                  <label
                    htmlFor="nachricht"
                    className="block text-[15px] font-medium text-[#21211F]"
                  >
                    Nachricht <span className="text-[#B91C1C]">*</span>
                  </label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    rows={4}
                    value={formData.nachricht}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.nachricht)}
                    className={`mt-1.5 w-full rounded-[3px] border bg-white px-4 py-3 text-[16px] ${
                      errors.nachricht ? 'border-[#B91C1C]' : 'border-[#B9B7AE]'
                    }`}
                    placeholder="Worum geht es und wann erreichen wir Sie am besten?"
                  />
                  {errors.nachricht && (
                    <p className="mt-1 text-[14px] text-[#B91C1C]">{errors.nachricht}</p>
                  )}
                </div>

                <div>
                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="datenschutz"
                      checked={formData.datenschutz}
                      onChange={handleChange}
                      className="mt-1.5 h-5 w-5 accent-[#235D5E]"
                    />
                    <span className="text-[14px] leading-relaxed text-[#575752]">
                      Ich bin einverstanden, dass meine Angaben zur Beantwortung dieser Anfrage
                      verwendet werden. Hinweise dazu stehen in der{' '}
                      <Link to="/datenschutz" className="text-[#21211F] underline">
                        Datenschutzerklärung
                      </Link>
                      . <span className="text-[#B91C1C]">*</span>
                    </span>
                  </label>
                  {errors.datenschutz && (
                    <p className="mt-1 text-[14px] text-[#B91C1C]">{errors.datenschutz}</p>
                  )}
                </div>

                <button type="submit" className="btn-amber">
                  Anfrage absenden
                </button>
              </form>
            )}
          </section>

          {/* Dokumentation & Downloads */}
          <section
            aria-labelledby="downloads-heading"
            className="lg:col-span-5 lg:border-l lg:border-[#DCDAD2] lg:pl-10"
          >
            <span className="editorial-label">Unterlagen</span>
            <h2
              id="downloads-heading"
              className="mt-2 text-2xl font-light text-[#21211F] sm:text-3xl"
            >
              Dokumentation &amp; Downloads
            </h2>
            <p className="mt-3 text-[16px] text-[#575752]">
              Flyer, Bewohnerdokumentation und aktuelle Tarife als PDF. Auf Wunsch senden wir Ihnen
              die Unterlagen auch per Post.
            </p>

            <ul className="mt-8 divide-y divide-[#DCDAD2] border-y border-[#DCDAD2]">
              {DOWNLOAD_DOCUMENTS.map((doc) => (
                <li key={doc.id} className="py-5">
                  <p className="text-[12px] tracking-[0.12em] text-[#738832] uppercase">
                    {doc.locationTag} · {doc.meta}
                  </p>
                  <h3 className="mt-1 text-[18px] font-medium text-[#21211F]">{doc.title}</h3>
                  <p className="mt-1 text-[15px] text-[#575752]">{doc.subtitle}</p>
                  <button
                    type="button"
                    onClick={() => setDownloadedDoc(doc)}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-[#21211F] underline decoration-[#B9B7AE] underline-offset-4 hover:text-[#C9731A]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>PDF herunterladen</span>
                  </button>
                </li>
              ))}
            </ul>

            {downloadedDoc && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 border-l-2 border-[#C9731A] bg-[#F8EFE4] p-4 text-[14px] text-[#21211F]"
              >
                <p className="font-medium">Vorschau: {downloadedDoc.title}</p>
                <p className="mt-1 text-[#575752]">
                  Auf der fertigen Webseite startet hier direkt der PDF-Download (
                  {downloadedDoc.meta}).
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
