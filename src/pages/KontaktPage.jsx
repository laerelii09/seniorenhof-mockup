import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { DOWNLOAD_DOCUMENTS } from '../data/content';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

const INITIAL_FORM = {
  standort: 'Seniorenhof Iffwil',
  anliegen: 'Besichtigung / Kennenlernen',
  name: '',
  email: '',
  telefon: '',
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
    if (!formData.name.trim()) {
      nextErrors.name = 'Bitte geben Sie Ihren Namen ein.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Bitte prüfen Sie das Format Ihrer E-Mail-Adresse.';
    }
    if (!formData.nachricht.trim() || formData.nachricht.trim().length < 10) {
      nextErrors.nachricht = 'Bitte schreiben Sie kurz, worum es geht (mindestens 10 Zeichen).';
    }
    if (!formData.datenschutz) {
      nextErrors.datenschutz = 'Bitte bestätigen Sie die Datenschutzerklärung.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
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
      const firstErrorKey = ['name', 'email', 'nachricht', 'datenschutz'].find(
        (key) => validationErrors[key]
      );
      if (firstErrorKey) {
        window.requestAnimationFrame(() => {
          document.getElementById(firstErrorKey)?.focus();
        });
      }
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
        title="Kontakt & Dokumentation"
        lead="Rufen Sie uns an, schreiben Sie uns eine Nachricht über das Kontaktformular oder laden Sie unsere Unterlagen herunter."
        breadcrumbs={[{ label: 'Kontakt' }]}
      />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* Beide Standorte mit Bildern */}
        <section
          aria-label="Adressen und Telefonnummern"
          className="mb-16 grid grid-cols-1 gap-10 border-b border-[#DADCDC] pb-14 md:grid-cols-2"
        >
          {[LOCATIONS.iffwil, LOCATIONS.moosseedorf].map((loc, index) => (
            <Reveal key={loc.id} delay={index * 90}>
              <div className="tile-interactive overflow-hidden rounded-sm border border-[#DADCDC] bg-white">
                <div className="img-frame">
                  <img
                    src={loc.heroImage}
                    alt={`${loc.fullName} Aussenansicht`}
                    className="h-48 w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
                    <h2 className="text-xl font-semibold text-[#1B7576]">{loc.fullName}</h2>
                    <img src={loc.logo} alt={`Logo ${loc.fullName}`} className="h-11 w-auto shrink-0" />
                  </div>
                  <div className="mt-4 space-y-1.5 text-[16px] text-[#21211F]">
                    <p className="flex items-center gap-2.5 text-[#525454]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#F89728]" aria-hidden="true" />
                      <span>
                        {loc.address.street}, {loc.address.zipCity}
                      </span>
                    </p>
                    <p>
                      <a
                        href={loc.address.phoneHref}
                        className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-[#1B7576] hover:underline"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#1B7576]" aria-hidden="true" />
                        <span>Tel. {loc.address.phone}</span>
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="inline-flex min-h-[40px] items-center gap-2.5 text-[#525454] hover:text-[#1B7576] hover:underline"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#1B7576]" aria-hidden="true" />
                        <span>{COMPANY_INFO.email}</span>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        {/* Formular & Downloads (bestehendes Layout beibehalten) */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <section
              aria-labelledby="formular-heading"
              className="rounded-sm border border-[#DADCDC] bg-[#F8F8F8] p-6 sm:p-8"
            >
              <h2 id="formular-heading" className="text-2xl font-semibold text-[#1B7576]">
                Kontaktformular
              </h2>
              <p className="mt-2 max-w-2xl text-[16px] text-[#525454]">
                Schreiben Sie uns direkt. Wir melden uns in der Regel innert eines Arbeitstags
                persönlich bei Ihnen. Pflichtfelder sind mit{' '}
                <span className="font-semibold text-[#ED1C24]">*</span> markiert.
              </p>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 border-l-4 border-[#BED73B] bg-white p-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-[#1B7576]">
                      Vielen Dank für Ihre Nachricht, {formData.name}.
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#525454]">
                      Ihre Anfrage zum Thema «{formData.anliegen}» ({formData.standort}) wurde
                      erfasst. Wir melden uns baldmöglichst an{' '}
                      <strong className="font-semibold text-[#21211F]">{formData.email}</strong>.
                    </p>
                    <button type="button" onClick={handleReset} className="link-inline mt-4">
                      Weitere Nachricht schreiben →
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="border-l-4 border-[#ED1C24] bg-white px-5 py-4 text-[15px] text-[#21211F]"
                    >
                      <p className="font-semibold text-[#ED1C24]">Bitte prüfen Sie Ihre Eingaben.</p>
                      <p className="mt-0.5 text-[#525454]">
                        Einzelne Pflichtfelder sind noch leer oder unvollständig.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="standort"
                        className="block text-[15px] font-semibold text-[#21211F]"
                      >
                        Standort
                      </label>
                      <select
                        id="standort"
                        name="standort"
                        value={formData.standort}
                        onChange={handleChange}
                        className="mt-1.5 h-[48px] w-full rounded-sm border border-[#9FA4A5] bg-white px-3.5 text-[16px] text-[#21211F]"
                      >
                        <option value="Seniorenhof Iffwil">Seniorenhof Iffwil</option>
                        <option value="Seniorenhuus Moosseedorf">Seniorenhuus Moosseedorf</option>
                        <option value="Beide Standorte">Beide Standorte / Beratung</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="anliegen"
                        className="block text-[15px] font-semibold text-[#21211F]"
                      >
                        Anliegen
                      </label>
                      <select
                        id="anliegen"
                        name="anliegen"
                        value={formData.anliegen}
                        onChange={handleChange}
                        className="mt-1.5 h-[48px] w-full rounded-sm border border-[#9FA4A5] bg-white px-3.5 text-[16px] text-[#21211F]"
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

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[15px] font-semibold text-[#21211F]"
                    >
                      Name <span className="text-[#ED1C24]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Vor- und Nachname"
                      className={`mt-1.5 h-[48px] w-full rounded-sm border bg-white px-3.5 text-[16px] ${
                        errors.name ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1 text-sm text-[#ED1C24]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[15px] font-semibold text-[#21211F]"
                      >
                        E-Mail <span className="text-[#ED1C24]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="name@beispiel.ch"
                        className={`mt-1.5 h-[48px] w-full rounded-sm border bg-white px-3.5 text-[16px] ${
                          errors.email ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1 text-sm text-[#ED1C24]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="telefon"
                        className="block text-[15px] font-semibold text-[#21211F]"
                      >
                        Telefon (optional)
                      </label>
                      <input
                        id="telefon"
                        name="telefon"
                        type="tel"
                        autoComplete="tel"
                        value={formData.telefon}
                        onChange={handleChange}
                        placeholder="031 761 00 00"
                        className="mt-1.5 h-[48px] w-full rounded-sm border border-[#9FA4A5] bg-white px-3.5 text-[16px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="nachricht"
                      className="block text-[15px] font-semibold text-[#21211F]"
                    >
                      Nachricht <span className="text-[#ED1C24]">*</span>
                    </label>
                    <textarea
                      id="nachricht"
                      name="nachricht"
                      rows={5}
                      value={formData.nachricht}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.nachricht)}
                      aria-describedby={errors.nachricht ? 'error-nachricht' : undefined}
                      className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-[16px] ${
                        errors.nachricht ? 'border-[#ED1C24]' : 'border-[#9FA4A5]'
                      }`}
                      placeholder="Wie dürfen wir Ihnen weiterhelfen?"
                    />
                    {errors.nachricht && (
                      <p id="error-nachricht" className="mt-1 text-sm text-[#ED1C24]">
                        {errors.nachricht}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                      <input
                        id="datenschutz"
                        type="checkbox"
                        name="datenschutz"
                        checked={formData.datenschutz}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.datenschutz)}
                        aria-describedby={errors.datenschutz ? 'error-datenschutz' : undefined}
                        className="mt-1.5 h-5 w-5 accent-[#1B7576]"
                      />
                      <span className="text-sm leading-relaxed text-[#525454]">
                        Ich habe die{' '}
                        <Link to="/datenschutz" className="font-semibold text-[#1B7576] underline">
                          Datenschutzerklärung
                        </Link>{' '}
                        gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung meiner
                        Anfrage verwendet werden. <span className="text-[#ED1C24]">*</span>
                      </span>
                    </label>
                    {errors.datenschutz && (
                      <p id="error-datenschutz" className="mt-1 text-sm text-[#ED1C24]">
                        {errors.datenschutz}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary">
                    Nachricht absenden
                  </button>
                </form>
              )}
            </section>
          </Reveal>

          {/* Dokumentation & Downloads */}
          <Reveal
            delay={100}
            className="lg:col-span-5 lg:border-l lg:border-[#DADCDC] lg:pl-10"
          >
            <section aria-labelledby="downloads-heading">
              <h2 id="downloads-heading" className="text-2xl font-semibold text-[#1B7576]">
                Dokumentation &amp; Downloads
              </h2>
              <p className="mt-2 text-[16px] text-[#525454]">
                Flyer, Bewohnerdokumentation und aktuelle Tarife als PDF.
              </p>

              <ul className="mt-8 divide-y divide-[#DADCDC] border-y border-[#DADCDC]">
                {DOWNLOAD_DOCUMENTS.map((doc) => (
                  <li key={doc.id} className="py-5">
                    <p className="text-sm text-[#525454]">
                      {doc.locationTag} · {doc.meta}
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold text-[#21211F]">{doc.title}</h3>
                    <p className="mt-1 text-[15px] text-[#525454]">{doc.subtitle}</p>
                    <button
                      type="button"
                      onClick={() => setDownloadedDoc(doc)}
                      className="link-inline mt-2 text-[15px]"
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
                  className="mt-6 border-l-4 border-[#F89728] bg-[#F8F8F8] p-4 text-sm text-[#21211F]"
                >
                  <p className="font-semibold">Vorschau: {downloadedDoc.title}</p>
                  <p className="mt-1 text-[#525454]">
                    Auf der fertigen Webseite startet hier direkt der PDF-Download (
                    {downloadedDoc.meta}).
                  </p>
                </div>
              )}
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
