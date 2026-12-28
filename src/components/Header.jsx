import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigation';
import { COMPANY_INFO, LOCATIONS } from '../data/locations';

export default function Header() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [pinnedDropdown, setPinnedDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isSectionActive = (item) => {
    if (item.path === '/') return location.pathname === '/';
    return location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4D7D8] bg-[#EAEAEA] shadow-xs">
      {/* Dezenter Akzentstreifen in den Hauptfarben Orange & Grün */}
      <div className="brand-accent-bar" aria-hidden="true" />

      {/* Oberer grauer Logobereich: Zwei gleichwertige SVG-Logos + gemeinsamer Claim */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3 lg:py-4">
          {/* Desktop & Tablet: Beide SVG-Logos + vertikale Trennlinie + verbindender Claim */}
          <div className="flex flex-1 items-center justify-between gap-4 lg:justify-start lg:gap-8">
            <div className="flex items-center gap-3 sm:gap-5">
              <Link
                to={`/standorte/${LOCATIONS.iffwil.slug}`}
                className="group flex min-h-[44px] items-center rounded-lg px-2 py-1 transition-colors hover:bg-white/60"
                aria-label="Seniorenhof Iffwil – zur Standortseite"
              >
                <img
                  src={LOCATIONS.iffwil.logo}
                  alt="Logo Seniorenhof – PFLEGT LÄBE IM DORF IFFWIL"
                  className="h-11 w-auto sm:h-14 lg:h-16"
                />
              </Link>

              <span
                className="h-10 w-px bg-[#9FA4A5]/70 sm:h-12 lg:h-14"
                aria-hidden="true"
              />

              <Link
                to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
                className="group flex min-h-[44px] items-center rounded-lg px-2 py-1 transition-colors hover:bg-white/60"
                aria-label="Seniorenhuus Moosseedorf – zur Standortseite"
              >
                <img
                  src={LOCATIONS.moosseedorf.logo}
                  alt="Logo Seniorenhuus – PFLEGT LÄBE AM MOOSSEE"
                  className="h-11 w-auto sm:h-14 lg:h-16"
                />
              </Link>
            </div>

            {/* Verbindender Claim → Klick führt zur Startseite */}
            <div className="hidden xl:flex xl:flex-1 xl:items-center xl:justify-end">
              <Link
                to="/"
                className="group inline-flex flex-col items-end rounded-lg px-3 py-2 text-right transition-colors hover:bg-white/60"
                aria-label="Startseite Senecasa AG – PFLEGT LÄBE IM DORF UND AM SEE"
              >
                <span className="text-xs font-semibold tracking-wider text-[#525450] uppercase">
                  {COMPANY_INFO.name}
                </span>
                <span className="mt-0.5 text-sm font-bold tracking-wide text-[#1B7576] group-hover:text-[#21211F]">
                  {COMPANY_INFO.claim}
                </span>
                <span className="mt-1 h-0.5 w-24 rounded-full bg-[#BED73B]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Mobile: Klar beschrifteter „Menü“-Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-lg border border-[#9FA4A5] bg-white px-4 py-2 text-base font-semibold text-[#21211F] shadow-2xs transition-colors hover:border-[#1B7576] hover:bg-[#F8F8F6]"
            >
              {mobileOpen ? (
                <>
                  <X className="h-5 w-5 text-[#1B7576]" aria-hidden="true" />
                  <span>Schliessen</span>
                </>
              ) : (
                <>
                  <Menu className="h-5 w-5 text-[#1B7576]" aria-hidden="true" />
                  <span>Menü</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Kompakter Claim-Streifen für Tablet/Mobile */}
        <div className="flex items-center justify-between border-t border-[#D4D7D8]/80 py-1.5 xl:hidden">
          <Link
            to="/"
            className="inline-flex min-h-[36px] items-center gap-2 text-xs font-bold tracking-wide text-[#1B7576] hover:text-[#21211F] sm:text-sm"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#F89728]" aria-hidden="true" />
            <span>{COMPANY_INFO.claim}</span>
          </Link>
          <span className="hidden text-xs font-medium text-[#525450] sm:inline">
            {COMPANY_INFO.name}
          </span>
        </div>
      </div>

      {/* Desktop-Navigationsleiste sauber auf/unter der grauen Header-Fläche */}
      <nav
        ref={navRef}
        aria-label="Hauptnavigation"
        className="hidden border-t border-[#D4D7D8] bg-white/95 lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-1 py-1.5">
            {NAVIGATION_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const active = isSectionActive(item);

              if (!hasChildren) {
                return (
                  <li key={item.id} className="ml-2">
                    <NavLink
                      to={item.path}
                      className={`inline-flex min-h-[44px] items-center rounded-lg px-5 py-2 text-base font-bold transition-colors ${
                        active
                          ? 'bg-[#1B7576] text-white'
                          : 'bg-[#F89728] text-[#21211F] hover:bg-[#E58315]'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              const isOpen = openDropdown === item.id || pinnedDropdown === item.id;
              const isWideDropdown = item.children.length > 5;

              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.path}
                      className={`inline-flex min-h-[44px] items-center rounded-l-lg px-3.5 py-2 text-base font-semibold transition-colors ${
                        active
                          ? 'bg-[#EAF4F4] text-[#1B7576]'
                          : 'text-[#21211F] hover:bg-[#F8F8F6] hover:text-[#1B7576]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (pinnedDropdown === item.id) {
                          setPinnedDropdown(null);
                          setOpenDropdown(null);
                        } else {
                          setPinnedDropdown(item.id);
                          setOpenDropdown(item.id);
                        }
                      }}
                      aria-expanded={isOpen}
                      aria-label={`Untermenü ${item.label} öffnen`}
                      className={`inline-flex min-h-[44px] items-center rounded-r-lg px-1.5 py-2 transition-colors ${
                        active
                          ? 'bg-[#EAF4F4] text-[#1B7576]'
                          : 'text-[#525450] hover:bg-[#F8F8F6] hover:text-[#1B7576]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#F89728]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Dropdown-Panel (kompaktes 2-Spalten-Grid bei vielen Unterpunkten) */}
                  {isOpen && (
                    <div
                      className={`absolute left-0 top-full z-50 pt-1 ${
                        isWideDropdown ? 'w-[580px]' : 'w-80'
                      }`}
                    >
                      <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-[#D4D7D8] bg-white shadow-lg">
                        <div className="h-1 bg-[#BED73B]" aria-hidden="true" />
                        <ul
                          className={
                            isWideDropdown
                              ? 'grid grid-cols-2 divide-x divide-y divide-[#F0F1EE]'
                              : 'divide-y divide-[#F0F1EE] py-1'
                          }
                        >
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <NavLink
                                to={child.path}
                                className={({ isActive: childActive }) =>
                                  `block h-full px-4 py-3 transition-colors ${
                                    childActive
                                      ? 'bg-[#FEF4E7] text-[#21211F]'
                                      : 'hover:bg-[#F8F8F6]'
                                  }`
                                }
                              >
                                <span className="block text-[15px] font-semibold leading-snug text-[#21211F]">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-1 block text-xs leading-snug text-[#525450]">
                                    {child.description}
                                  </span>
                                )}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Ruhiger Telefon-Direkthinweis */}
          <div className="hidden items-center gap-4 text-sm text-[#525450] xl:flex">
            <a
              href={LOCATIONS.iffwil.address.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#21211F] hover:text-[#1B7576]"
            >
              <Phone className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
              <span>Iffwil: {LOCATIONS.iffwil.address.phone}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Mobiles barrierefreies Drawer-Menü */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-[#D4D7D8] bg-white shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-3xl px-4 py-4">
            <div className="mb-3">
              <Link
                to="/"
                className="flex min-h-[48px] items-center justify-between rounded-lg bg-[#F8F8F6] px-4 py-3 text-base font-bold text-[#1B7576]"
              >
                <span>Startseite</span>
                <span className="text-xs font-semibold text-[#525450]">Senecasa AG</span>
              </Link>
            </div>

            <ul className="space-y-2">
              {NAVIGATION_ITEMS.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const expanded = expandedMobileGroup === item.id;

                if (!hasChildren) {
                  return (
                    <li key={item.id} className="pt-2">
                      <Link
                        to={item.path}
                        className="btn-primary w-full justify-center text-center"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className="overflow-hidden rounded-lg border border-[#E2E3DF] bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        className="flex min-h-[50px] flex-1 items-center px-4 py-3 text-base font-bold text-[#21211F] hover:text-[#1B7576]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileGroup(expanded ? null : item.id)
                        }
                        aria-expanded={expanded}
                        aria-label={`${item.label} Unterpunkte ${expanded ? 'zuklappen' : 'aufklappen'}`}
                        className="flex min-h-[50px] min-w-[54px] items-center justify-center border-l border-[#E2E3DF] bg-[#F8F8F6] text-[#1B7576]"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            expanded ? 'rotate-180 text-[#F89728]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {expanded && (
                      <ul className="divide-y divide-[#F0F1EE] border-t border-[#E2E3DF] bg-[#F8F8F6]">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <Link
                              to={child.path}
                              className="flex min-h-[48px] items-center px-5 py-3 text-base font-medium text-[#21211F] hover:bg-[#FEF4E7] hover:text-[#1B7576]"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Direkte Telefonnummern im mobilen Menü */}
            <div className="mt-5 grid grid-cols-1 gap-2 rounded-lg bg-[#EAF4F4] p-4 sm:grid-cols-2">
              <a
                href={LOCATIONS.iffwil.address.phoneHref}
                className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1B7576]"
              >
                <Phone className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                <span>Iffwil: {LOCATIONS.iffwil.address.phone}</span>
              </a>
              <a
                href={LOCATIONS.moosseedorf.address.phoneHref}
                className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1B7576]"
              >
                <Phone className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                <span>Moosseedorf: {LOCATIONS.moosseedorf.address.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
