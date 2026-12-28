import { Link } from 'react-router-dom';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#DCDAD2] bg-[#F1F0EB] text-[#21211F]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Spalte 1: Seniorenhof Iffwil */}
          <div>
            <p className="editorial-label">Standort Dorf</p>
            <h2 className="mt-2 text-xl font-medium text-[#21211F]">{LOCATIONS.iffwil.name}</h2>
            <address className="mt-4 not-italic text-[16px] leading-relaxed text-[#575752]">
              <p>{LOCATIONS.iffwil.address.street}</p>
              <p>{LOCATIONS.iffwil.address.zipCity}</p>
              <p className="mt-2">
                <a
                  href={LOCATIONS.iffwil.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-medium text-[#21211F] transition-colors hover:text-[#C9731A]"
                >
                  Tel. {LOCATIONS.iffwil.address.phone}
                </a>
              </p>
            </address>
            <Link
              to={`/standorte/${LOCATIONS.iffwil.slug}`}
              className="inline-flex min-h-[44px] items-center text-[15px] text-[#738832] hover:underline"
            >
              Standort Iffwil ansehen
            </Link>
          </div>

          {/* Spalte 2: Seniorenhuus Moosseedorf */}
          <div>
            <p className="editorial-label">Standort See</p>
            <h2 className="mt-2 text-xl font-medium text-[#21211F]">
              {LOCATIONS.moosseedorf.name}
            </h2>
            <address className="mt-4 not-italic text-[16px] leading-relaxed text-[#575752]">
              <p>{LOCATIONS.moosseedorf.address.street}</p>
              <p>{LOCATIONS.moosseedorf.address.zipCity}</p>
              <p className="mt-2">
                <a
                  href={LOCATIONS.moosseedorf.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-medium text-[#21211F] transition-colors hover:text-[#C9731A]"
                >
                  Tel. {LOCATIONS.moosseedorf.address.phone}
                </a>
              </p>
            </address>
            <Link
              to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
              className="inline-flex min-h-[44px] items-center text-[15px] text-[#738832] hover:underline"
            >
              Standort Moosseedorf ansehen
            </Link>
          </div>

          {/* Spalte 3: Trägerschaft & Links */}
          <div>
            <p className="editorial-label">Trägerschaft</p>
            <h2 className="mt-2 text-xl font-medium text-[#21211F]">
              Angebote der {COMPANY_INFO.name}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#575752]">
              {COMPANY_INFO.claim}.
              <br />
              Administration: Montag bis Freitag, 08:00 – 17:00 Uhr.
            </p>
            <ul className="mt-4 space-y-1 text-[15px]">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex min-h-[40px] items-center text-[#21211F] hover:text-[#C9731A]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="inline-flex min-h-[40px] items-center text-[#21211F] hover:text-[#C9731A]"
                >
                  Kontakt &amp; Unterlagen
                </Link>
              </li>
              <li>
                <Link
                  to="/pflegt-schaffae/freie-stellen"
                  className="inline-flex min-h-[40px] items-center text-[#21211F] hover:text-[#C9731A]"
                >
                  Offene Stellen
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Ruhige Abschlusslinie */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DCDAD2] pt-6 text-[14px] text-[#575752] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · {COMPANY_INFO.domain}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/impressum"
              className="inline-flex min-h-[44px] items-center text-[#21211F] hover:text-[#C9731A]"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="inline-flex min-h-[44px] items-center text-[#21211F] hover:text-[#C9731A]"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
