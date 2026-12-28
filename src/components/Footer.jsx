import { Link } from 'react-router-dom';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-[#BED73B] bg-[#1B7576] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold text-white">{LOCATIONS.iffwil.name}</h2>
            <address className="mt-3 not-italic text-[16px] leading-relaxed text-white/90">
              <p>{LOCATIONS.iffwil.address.street}</p>
              <p>{LOCATIONS.iffwil.address.zipCity}</p>
              <p className="mt-2">
                <a
                  href={LOCATIONS.iffwil.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-semibold text-white hover:text-[#BED73B]"
                >
                  Tel. {LOCATIONS.iffwil.address.phone}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">{LOCATIONS.moosseedorf.name}</h2>
            <address className="mt-3 not-italic text-[16px] leading-relaxed text-white/90">
              <p>{LOCATIONS.moosseedorf.address.street}</p>
              <p>{LOCATIONS.moosseedorf.address.zipCity}</p>
              <p className="mt-2">
                <a
                  href={LOCATIONS.moosseedorf.address.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-semibold text-white hover:text-[#BED73B]"
                >
                  Tel. {LOCATIONS.moosseedorf.address.phone}
                </a>
              </p>
            </address>
          </div>

          <div>
            <Link to="/" aria-label="Startseite – pflegt Läbe im Dorf und am See">
              <img
                src="./images/logo-pflegt-laebe.svg"
                alt="Logo pflegt Läbe – im Dorf und am See"
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">
              Angebote der {COMPANY_INFO.name}
              <br />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex min-h-[44px] items-center text-white underline hover:text-[#BED73B]"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/25 pt-6 text-sm text-white/85 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/impressum"
              className="inline-flex min-h-[44px] items-center text-white hover:text-[#BED73B]"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="inline-flex min-h-[44px] items-center text-white hover:text-[#BED73B]"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
