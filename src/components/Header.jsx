import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigation';
import { LOCATIONS } from '../data/locations';

export default function Header() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [pinnedDropdown, setPinnedDropdown] = useState(null);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setDesktopMenuOpen(false);
    setMobileMenuOpen(false);
    setExpandedMobileGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setDesktopMenuOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setDesktopMenuOpen(false);
        setMobileMenuOpen(false);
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
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#9FA4A5]/50 bg-[#EAEAEA]"
    >
      {/* Oberer grauer Header-Bereich: nur beide SVG-Logos + Burger-Button */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between gap-4 py-3.5 lg:py-4">
          <div className="flex items-center gap-3.5 sm:gap-6">
            <Link
              to={`/standorte/${LOCATIONS.iffwil.slug}`}
              className="flex min-h-[44px] items-center transition-opacity duration-200 hover:opacity-80"
              aria-label="Seniorenhof Iffwil – zur Standortseite"
            >
              <img
                src={LOCATIONS.iffwil.logo}
                alt="Logo Seniorenhof – PFLEGT LÄBE IM DORF IFFWIL"
                className="h-10 w-auto sm:h-12 lg:h-13"
              />
            </Link>

            <span className="h-9 w-px bg-[#9FA4A5] sm:h-12" aria-hidden="true" />

            <Link
              to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
              className="flex min-h-[44px] items-center transition-opacity duration-200 hover:opacity-80"
              aria-label="Seniorenhuus Moosseedorf – zur Standortseite"
            >
              <img
                src={LOCATIONS.moosseedorf.logo}
                alt="Logo Seniorenhuus – PFLEGT LÄBE AM MOOSSEE"
                className="h-10 w-auto sm:h-12 lg:h-13"
              />
            </Link>
          </div>

          {/* Desktop Menü-Button in Header-Farbe */}
          <div className="hidden lg:flex lg:items-center">
            <button
              type="button"
              onClick={() => {
                setDesktopMenuOpen((prev) => !prev);
                setOpenDropdown(null);
                setPinnedDropdown(null);
              }}
              aria-expanded={desktopMenuOpen}
              aria-controls="desktop-hamburger-panel"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[#9FA4A5]/70 bg-[#EAEAEA] px-4 py-2 text-[16px] font-semibold text-[#21211F] transition-colors duration-200 hover:border-[#1B7576] hover:text-[#1B7576]"
            >
              {desktopMenuOpen ? (
                <>
                  <X className="h-5 w-5" aria-hidden="true" />
                  <span>Schliessen</span>
                </>
              ) : (
                <>
                  <Menu className="h-5 w-5" aria-hidden="true" />
                  <span>Menü</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile & Tablet: nur Burger-Icon sichtbar */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-tile-menu"
              aria-label={mobileMenuOpen ? 'Menü schliessen' : 'Menü öffnen'}
              className="inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-sm border border-[#9FA4A5]/70 bg-[#EAEAEA] text-[#21211F] transition-colors duration-200 hover:border-[#1B7576] hover:text-[#1B7576]"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: schlichte einzeilige Hauptnavigation */}
      <nav
        aria-label="Hauptnavigation"
        className="hidden border-t border-[#9FA4A5]/45 bg-[#EAEAEA] lg:block"
      >
        <div className="mx-auto max-w-6xl px-6">
          <ul className="flex items-center justify-center gap-7 py-1">
            {NAVIGATION_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const active = isSectionActive(item);

              if (!hasChildren) {
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      className={`inline-flex min-h-[46px] items-center border-b-2 px-2 py-2 text-[16px] font-semibold transition-colors duration-200 ${
                        active
                          ? 'border-[#F89728] text-[#1B7576]'
                          : 'border-transparent text-[#21211F] hover:text-[#1B7576]'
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
                  onMouseEnter={() => {
                    if (!desktopMenuOpen) setOpenDropdown(item.id);
                  }}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex min-h-[46px] items-center border-b-2 px-2 py-2 text-[16px] font-semibold transition-colors duration-200 ${
                        active
                          ? 'border-[#F89728] text-[#1B7576]'
                          : 'border-transparent text-[#21211F] hover:text-[#1B7576]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setDesktopMenuOpen(false);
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
                      className="inline-flex min-h-[46px] items-center px-1 text-[#525454] transition-colors hover:text-[#1B7576]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F89728]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Schlichte Unterkacheln im Dropdown */}
                  {isOpen && (
                    <div
                      className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-1.5 ${
                        isWideDropdown ? 'w-[560px]' : 'w-[300px]'
                      }`}
                    >
                      <div className="max-h-[75vh] overflow-y-auto rounded-sm border border-[#DADCDC] bg-white p-2.5 shadow-md">
                        <ul
                          className={
                            isWideDropdown ? 'grid grid-cols-2 gap-2' : 'space-y-1.5'
                          }
                        >
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <NavLink
                                to={child.path}
                                className={({ isActive: childActive }) =>
                                  `block rounded-sm border px-3.5 py-2.5 transition-colors duration-150 ${
                                    childActive
                                      ? 'border-[#F89728] bg-[#F8F8F8]'
                                      : 'border-[#EAEAEA] bg-white hover:border-[#1B7576]/40 hover:bg-[#F8F8F8]'
                                  }`
                                }
                              >
                                <span className="block text-[15px] font-semibold leading-snug text-[#21211F]">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs leading-snug text-[#525454]">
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
        </div>
      </nav>

      {/* Desktop ausgeklapptes Burger-Menü (ohne Icons, ohne Anmelde-Button) */}
      {desktopMenuOpen && (
        <div
          id="desktop-hamburger-panel"
          className="hidden border-t border-[#9FA4A5]/50 bg-white shadow-md lg:block"
        >
          <div className="mx-auto max-w-6xl px-6 py-7">
            <div className="mb-5 border-b border-[#EAEAEA] pb-4">
              <Link
                to="/"
                aria-current={location.pathname === '/' ? 'page' : undefined}
                className="inline-flex min-h-[40px] items-center text-base font-semibold text-[#1B7576] hover:text-[#21211F] hover:underline"
              >
                Startseite
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-5">
              {NAVIGATION_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-sm border border-[#EAEAEA] bg-[#F8F8F8] p-5"
                >
                  <Link
                    to={item.path}
                    className="text-lg font-semibold text-[#1B7576] hover:text-[#21211F]"
                  >
                    {item.label}
                  </Link>

                  {item.children.length > 0 ? (
                    <ul className="mt-3 space-y-1 border-t border-[#DADCDC] pt-3">
                      {item.children.map((child) => (
                        <li key={child.path}>
                          <Link
                            to={child.path}
                            className="flex min-h-[34px] items-center rounded-sm px-2 py-1 text-[15px] text-[#21211F] transition-colors hover:bg-white hover:text-[#1B7576]"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 border-t border-[#DADCDC] pt-3 text-sm text-[#525454]">
                      Adressen, Kontaktformular und Unterlagen zum Herunterladen.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet: erst nach Klick auf Burger-Icon als Kacheln sichtbar (ohne Icons, ohne Anmelde-Button) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-tile-menu"
          aria-label="Mobile Kachel-Navigation"
          className="max-h-[calc(100vh-84px)] overflow-y-auto border-t border-[#9FA4A5]/45 bg-[#EAEAEA] px-6 py-4 shadow-md lg:hidden"
        >
          <div className="mx-auto max-w-6xl">
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="tile-interactive flex min-h-[50px] items-center rounded-sm border border-[#DADCDC] bg-white px-4 py-2.5 text-[16px] font-semibold text-[#21211F]"
                >
                  Startseite
                </Link>
              </li>
              {NAVIGATION_ITEMS.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const expanded = expandedMobileGroup === item.id;
                const active = isSectionActive(item);

                const tileStyle = active
                  ? 'border-[#1B7576] bg-white'
                  : 'border-[#DADCDC] bg-white';

                if (!hasChildren) {
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.path}
                        className={`tile-interactive flex min-h-[50px] items-center rounded-sm border px-4 py-2.5 text-[16px] font-semibold text-[#21211F] ${tileStyle}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className={`overflow-hidden rounded-sm border transition-colors ${tileStyle}`}
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        className="flex min-h-[50px] flex-1 items-center px-4 py-2.5 text-[16px] font-semibold text-[#21211F]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setExpandedMobileGroup(expanded ? null : item.id)}
                        aria-expanded={expanded}
                        aria-label={`${item.label} Unterpunkte ${expanded ? 'zuklappen' : 'aufklappen'}`}
                        className="flex min-h-[50px] min-w-[52px] items-center justify-center border-l border-[#EAEAEA] text-sm font-semibold text-[#1B7576]"
                      >
                        {expanded ? '−' : '+'}
                      </button>
                    </div>

                    {expanded && (
                      <ul className="space-y-1.5 border-t border-[#EAEAEA] bg-[#F8F8F8] p-2.5">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <Link
                              to={child.path}
                              className="flex min-h-[44px] items-center rounded-sm border border-[#EAEAEA] bg-white px-3.5 py-2 text-[15px] text-[#21211F] transition-colors hover:border-[#1B7576]/40 hover:text-[#1B7576]"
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
          </div>
        </nav>
      )}
    </header>
  );
}
