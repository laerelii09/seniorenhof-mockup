import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-50 border-b border-[#DCDAD2] bg-[#ECECE8]">
      {/* Ruhiger grauer Header mit beiden bestehenden SVG-Logos */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-6 py-3.5 lg:py-4">
          <div className="flex flex-1 items-center justify-between gap-6 lg:justify-start lg:gap-9">
            <div className="flex items-center gap-3.5 sm:gap-6">
              <Link
                to={`/standorte/${LOCATIONS.iffwil.slug}`}
                className="flex min-h-[44px] items-center py-0.5 transition-opacity hover:opacity-80"
                aria-label="Seniorenhof Iffwil – zur Standortseite"
              >
                <img
                  src={LOCATIONS.iffwil.logo}
                  alt="Logo Seniorenhof – PFLEGT LÄBE IM DORF IFFWIL"
                  className="h-11 w-auto sm:h-13 lg:h-15"
                />
              </Link>

              <span
                className="h-10 w-px bg-[#B9B7AE] sm:h-12"
                aria-hidden="true"
              />

              <Link
                to={`/standorte/${LOCATIONS.moosseedorf.slug}`}
                className="flex min-h-[44px] items-center py-0.5 transition-opacity hover:opacity-80"
                aria-label="Seniorenhuus Moosseedorf – zur Standortseite"
              >
                <img
                  src={LOCATIONS.moosseedorf.logo}
                  alt="Logo Seniorenhuus – PFLEGT LÄBE AM MOOSSEE"
                  className="h-11 w-auto sm:h-13 lg:h-15"
                />
              </Link>
            </div>

            {/* Verbindender Claim (Klick → Startseite) */}
            <div className="hidden xl:flex xl:flex-1 xl:items-center xl:justify-end">
              <Link
                to="/"
                className="group flex flex-col items-end py-1 text-right"
                aria-label="Startseite Senecasa AG – PFLEGT LÄBE IM DORF UND AM SEE"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-[#575752] uppercase">
                  {COMPANY_INFO.name}
                </span>
                <span className="mt-0.5 text-[15px] font-medium tracking-[0.06em] text-[#21211F] transition-colors group-hover:text-[#C9731A]">
                  {COMPANY_INFO.claim}
                </span>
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
              className="inline-flex min-h-[46px] min-w-[46px] items-center justify-center gap-2 rounded-[3px] border border-[#B9B7AE] bg-white px-4 py-2 text-[15px] font-medium text-[#21211F] transition-colors hover:border-[#21211F]"
            >
              {mobileOpen ? (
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
        </div>

        {/* Kompakter Claim für Tablet/Mobile */}
        <div className="flex items-center justify-between border-t border-[#DCDAD2] py-1.5 xl:hidden">
          <Link
            to="/"
            className="inline-flex min-h-[34px] items-center text-xs font-medium tracking-[0.08em] text-[#21211F] hover:text-[#C9731A] sm:text-[13px]"
          >
            {COMPANY_INFO.claim}
          </Link>
          <span className="hidden text-xs text-[#575752] sm:inline">{COMPANY_INFO.name}</span>
        </div>
      </div>

      {/* Desktop-Navigationsleiste: ruhig, weiss, klare Abstände */}
      <nav
        ref={navRef}
        aria-label="Hauptnavigation"
        className="hidden border-t border-[#DCDAD2] bg-white lg:block"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <ul className="flex items-center gap-1">
            {NAVIGATION_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const active = isSectionActive(item);

              if (!hasChildren) {
                return (
                  <li key={item.id} className="ml-3 py-2">
                    <NavLink
                      to={item.path}
                      className={`inline-flex min-h-[44px] items-center rounded-[3px] px-5 py-2 text-[15px] font-medium tracking-[0.03em] transition-colors ${
                        active
                          ? 'bg-[#235D5E] text-white'
                          : 'bg-[#C9731A] text-white hover:bg-[#AE6112]'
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
                      className={`inline-flex min-h-[54px] items-center border-b-2 px-3 py-2 text-[15px] font-medium tracking-[0.02em] transition-colors ${
                        active
                          ? 'border-[#C9731A] text-[#21211F]'
                          : 'border-transparent text-[#21211F] hover:text-[#738832]'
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
                      className="inline-flex min-h-[54px] items-center px-1 text-[#575752] transition-colors hover:text-[#21211F]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#C9731A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div
                      className={`absolute left-0 top-full z-50 ${
                        isWideDropdown ? 'w-[540px]' : 'w-72'
                      }`}
                    >
                      <div className="max-h-[75vh] overflow-y-auto border border-[#DCDAD2] bg-white shadow-sm">
                        <ul
                          className={
                            isWideDropdown
                              ? 'grid grid-cols-2 divide-y divide-[#ECECE8]'
                              : 'divide-y divide-[#ECECE8]'
                          }
                        >
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <NavLink
                                to={child.path}
                                className={({ isActive: childActive }) =>
                                  `flex min-h-[48px] items-center px-5 py-3 text-[15px] leading-snug transition-colors ${
                                    childActive
                                      ? 'bg-[#F7F6F2] font-medium text-[#C9731A]'
                                      : 'text-[#21211F] hover:bg-[#F7F6F2] hover:text-[#738832]'
                                  }`
                                }
                              >
                                {child.label}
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

          {/* Ruhige Telefonnummer rechts (analog bad-ammannsegg.ch) */}
          <div className="hidden items-center text-[14px] text-[#575752] xl:flex">
            <a
              href={LOCATIONS.iffwil.address.phoneHref}
              className="inline-flex min-h-[44px] items-center font-medium text-[#738832] transition-colors hover:text-[#21211F]"
            >
              T {LOCATIONS.iffwil.address.phone}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobiles Drawer-Menü */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100vh-116px)] overflow-y-auto border-t border-[#DCDAD2] bg-white lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-2xl px-5 py-5">
            <ul className="divide-y divide-[#ECECE8]">
              <li>
                <Link
                  to="/"
                  className="flex min-h-[50px] items-center text-[16px] font-medium text-[#21211F] hover:text-[#C9731A]"
                >
                  Startseite
                </Link>
              </li>
              {NAVIGATION_ITEMS.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const expanded = expandedMobileGroup === item.id;

                if (!hasChildren) {
                  return (
                    <li key={item.id} className="pt-4">
                      <Link to={item.path} className="btn-amber w-full justify-center">
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        className="flex min-h-[50px] flex-1 items-center text-[16px] font-medium text-[#21211F]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setExpandedMobileGroup(expanded ? null : item.id)}
                        aria-expanded={expanded}
                        aria-label={`${item.label} Unterpunkte ${expanded ? 'zuklappen' : 'aufklappen'}`}
                        className="flex min-h-[50px] min-w-[50px] items-center justify-center text-[#575752]"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            expanded ? 'rotate-180 text-[#C9731A]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {expanded && (
                      <ul className="mb-3 ml-3 border-l border-[#DCDAD2] pl-4">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <Link
                              to={child.path}
                              className="flex min-h-[44px] items-center py-1.5 text-[15px] text-[#575752] hover:text-[#C9731A]"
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

            <div className="mt-6 border-t border-[#DCDAD2] pt-4 text-sm text-[#575752]">
              <p>
                Seniorenhof Iffwil:{' '}
                <a href={LOCATIONS.iffwil.address.phoneHref} className="font-medium text-[#21211F] underline">
                  {LOCATIONS.iffwil.address.phone}
                </a>
              </p>
              <p className="mt-1">
                Seniorenhuus Moosseedorf:{' '}
                <a href={LOCATIONS.moosseedorf.address.phoneHref} className="font-medium text-[#21211F] underline">
                  {LOCATIONS.moosseedorf.address.phone}
                </a>
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
