import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-[#F89728] bg-[#1B7576] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Standort 1: Seniorenhof Iffwil */}
          <div>
            <h2 className="text-xl font-bold text-white">{LOCATIONS.iffwil.name}</h2>
            <p className="mt-1 text-sm font-medium text-[#BED73B]">
              {LOCATIONS.iffwil.logoClaim}
            </p>
            <address className="mt-4 space-y-2 not-italic text-base text-white/95">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                <span>
                  {LOCATIONS.iffwil.address.street}
                  <br />
                  {LOCATIONS.iffwil.address.zipCity}
                </span>
              </p>
              <p>
                <a
                  href={LOCATIONS.iffwil.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-white hover:text-[#BED73B] hover:underline"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                  <span>Tel. {LOCATIONS.iffwil.address.phone}</span>
                </a>
              </p>
            </address>
            <Link
              to={`/standorte/${LOCATIONS.iffwil.slug}`}
              className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#BED73B] hover:underline"
            >
              <span>Zum Standort Iffwil</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Standort 2: Seniorenhuus Moosseedorf */}
          <div>
            <h2 className="text-xl font-bold text-white">{LOCATIONS.moosseedorf.name}</h2>
            <p className="mt-1 text-sm font-medium text-[#BED73B]">
              {LOCATIONS.moosseedorf.logoClaim}
            </p>
            <address className="mt-4 space-y-2 not-italic text-base text-white/95">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                <span>
                  {LOCATIONS.moosseedorf.address.street}
                  <br />
                  {LOCATIONS.moosseedorf.address.zipCity}
                </span>
              </p>
              <p>
                <a
                  href={LOCATIONS.moosseedorf.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-white hover:text-[#BED73B] hover:underline"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#F89728]" aria-hidden="true" />
                  <span>Tel. {LOCATIONS.moosseedorf.address.phone}</span>
                </a>
              </p>
            </address>
            <Link
              to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
              className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#BED73B] hover:underline"
            >
              <span>Zum Standort Moosseedorf</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Direktzugriff */}
          <div>
            <h2 className="text-xl font-bold text-white">Direkt zu</h2>
            <ul className="mt-4 space-y-1 text-base">
              <li>
                <Link
                  to="/pflegt-laebe/pflege-betreuung"
                  className="inline-flex min-h-[44px] items-center text-white/95 hover:text-[#BED73B] hover:underline"
                >
                  Pflege &amp; Betreuung
                </Link>
              </li>
              <li>
                <Link
                  to="/pflegt-laebe/tagesgastangebot"
                  className="inline-flex min-h-[44px] items-center text-white/95 hover:text-[#BED73B] hover:underline"
                >
                  Tagesgast &amp; Ferienaufenthalt
                </Link>
              </li>
              <li>
                <Link
                  to="/pflegt-laebe/kaffee-gastronomie"
                  className="inline-flex min-h-[44px] items-center text-white/95 hover:text-[#BED73B] hover:underline"
                >
                  Kaffee &amp; Gastronomie
                </Link>
              </li>
              <li>
                <Link
                  to="/pflegt-schaffae/freie-stellen"
                  className="inline-flex min-h-[44px] items-center text-white/95 hover:text-[#BED73B] hover:underline"
                >
                  PFLEGT SCHAFFÄ – Freie Stellen
                </Link>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="inline-flex min-h-[44px] items-center text-white/95 hover:text-[#BED73B] hover:underline"
                >
                  Kontakt &amp; Dokumentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Trägerschaft & Kontakt */}
          <div>
            <h2 className="text-xl font-bold text-white">Angebote der {COMPANY_INFO.name}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              {COMPANY_INFO.claim}. Zwei familiäre Standorte unter einem gemeinsamen Dach –
              herzlich, bodenständig und verlässlich.
            </p>
            <div className="mt-4 space-y-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-white hover:text-[#BED73B] hover:underline"
              >
                <Mail className="h-5 w-5 text-[#F89728]" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <p className="text-sm text-white/80">{COMPANY_INFO.domain}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Untere Fusszeile mit Rechtlichem */}
      <div className="border-t border-white/20 bg-[#145B5C]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-5 text-sm text-white/90 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} – Angebote der Senecasa AG
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/impressum"
              className="inline-flex min-h-[44px] items-center font-medium text-white hover:text-[#BED73B] hover:underline"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="inline-flex min-h-[44px] items-center font-medium text-white hover:text-[#BED73B] hover:underline"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
