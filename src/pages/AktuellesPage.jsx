import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CalendarDays, CheckCircle2, MapPin, Newspaper } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import { EVENTS, FREE_OFFERS, JOB_OPENINGS, NEWS_ITEMS } from '../data/content';

const TABS = [
  { label: 'Übersicht', path: '/aktuelles' },
  { label: 'News', path: '/aktuelles/news' },
  { label: 'Veranstaltungen', path: '/aktuelles/veranstaltungen' },
  { label: 'Freie Stellen', path: '/aktuelles/freie-stellen' },
  { label: 'Freie Angebote', path: '/aktuelles/freie-angebote' },
];

const STATUS_BADGE = {
  green: 'bg-[#F4F8E0] text-[#4B5B0E] ring-[#BED73B]',
  orange: 'bg-[#FEF4E7] text-[#A65604] ring-[#F89728]/60',
  petrol: 'bg-[#EAF4F4] text-[#1B7576] ring-[#1B7576]/40',
};

export default function AktuellesPage({ section = 'uebersicht' }) {
  const headerConfig = {
    uebersicht: {
      title: 'Aktuelles aus Iffwil & Moosseedorf',
      lead: 'Neuigkeiten aus dem Alltag, kommende Veranstaltungen, freie Zimmer und offene Stellen auf einen Blick.',
      crumb: 'Aktuelles',
    },
    news: {
      title: 'News & Einblicke',
      lead: 'Authentische Momente, Rückblicke auf Feste und Geschichten aus unseren Hausgemeinschaften.',
      crumb: 'News',
    },
    veranstaltungen: {
      title: 'Veranstaltungen & Termine',
      lead: 'Begegnungen sind das Herzstück unserer Häuser – Gäste, Angehörige und Nachbarn sind jederzeit willkommen.',
      crumb: 'Veranstaltungen',
    },
    'freie-stellen': {
      title: 'Freie Stellen',
      lead: 'Verstärken Sie unser engagiertes Team im Seniorenhof Iffwil oder im Seniorenhuus Moosseedorf.',
      crumb: 'Freie Stellen',
    },
    'freie-angebote': {
      title: 'Freie Angebote & Plätze',
      lead: 'Aktuelle Verfügbarkeiten für Pflegestudios, Betreutes Wohnen, Ferienzimmer und Tagesgastplätze.',
      crumb: 'Freie Angebote',
    },
  };

  const current = headerConfig[section] || headerConfig.uebersicht;
  const breadcrumbs =
    section === 'uebersicht'
      ? [{ label: 'Aktuelles' }]
      : [{ label: 'Aktuelles', path: '/aktuelles' }, { label: current.crumb }];

  return (
    <div>
      <PageHeader
        eyebrow="Aktuelles"
        title={current.title}
        lead={current.lead}
        breadcrumbs={breadcrumbs}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten Aktuelles" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* NEWS */}
        {(section === 'uebersicht' || section === 'news') && (
          <section className="mb-16">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <Newspaper className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                <span>Neuigkeiten aus unseren Häusern</span>
              </h2>
              {section === 'uebersicht' && (
                <Link
                  to="/aktuelles/news"
                  className="text-base font-bold text-[#1B7576] hover:underline"
                >
                  Alle News →
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {(section === 'uebersicht' ? NEWS_ITEMS.slice(0, 2) : NEWS_ITEMS).map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E2E3DF] bg-white shadow-2xs"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-60 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-full bg-[#F4F8E0] px-3 py-0.5 font-bold text-[#4B5B0E]">
                        {item.category}
                      </span>
                      <span className="font-medium text-[#525450]">{item.date}</span>
                      <span className="text-[#9FA4A5]">·</span>
                      <span className="font-medium text-[#1B7576]">{item.location}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#21211F]">{item.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[#525450]">
                      {section === 'news' ? item.content : item.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* VERANSTALTUNGEN */}
        {(section === 'uebersicht' || section === 'veranstaltungen') && (
          <section className="mb-16">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <CalendarDays className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                <span>Kommende Veranstaltungen</span>
              </h2>
              {section === 'uebersicht' && (
                <Link
                  to="/aktuelles/veranstaltungen"
                  className="text-base font-bold text-[#1B7576] hover:underline"
                >
                  Alle Termine →
                </Link>
              )}
            </div>

            <div className="space-y-4">
              {EVENTS.map((evt) => (
                <article
                  key={evt.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E3DF] bg-[#F8F8F6] p-6 md:flex-row md:items-center"
                >
                  <div className="max-w-3xl">
                    <p className="text-sm font-bold text-[#A65604]">
                      {evt.date} · {evt.time}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#21211F]">{evt.title}</h3>
                    <p className="mt-2 text-base text-[#525450]">{evt.description}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B7576]">
                      <MapPin className="h-4 w-4 text-[#F89728]" aria-hidden="true" />
                      {evt.location}
                    </p>
                  </div>
                  <Link to="/kontakt" className="btn-outline shrink-0">
                    <span>Fragen / Anmeldung</span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* FREIE ANGEBOTE */}
        {(section === 'uebersicht' || section === 'freie-angebote') && (
          <section className="mb-16">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <CheckCircle2 className="h-7 w-7 text-[#4B5B0E]" aria-hidden="true" />
                <span>Aktuell freie Angebote</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {FREE_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E3DF] bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#1B7576]">{offer.location}</span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                          STATUS_BADGE[offer.statusTone] || STATUS_BADGE.green
                        }`}
                      >
                        {offer.status}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#21211F]">{offer.type}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                      {offer.details}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link to="/kontakt" className="btn-primary">
                      <span>Unverbindlich anfragen</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* FREIE STELLEN */}
        {(section === 'uebersicht' || section === 'freie-stellen') && (
          <section>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-2.5 text-2xl font-extrabold text-[#1B7576] sm:text-3xl">
                <Briefcase className="h-7 w-7 text-[#F89728]" aria-hidden="true" />
                <span>Aktuelle offene Stellen</span>
              </h2>
              <Link
                to="/pflegt-schaffae/arbeitgeberin"
                className="text-base font-bold text-[#1B7576] hover:underline"
              >
                Mehr zu PFLEGT SCHAFFÄ →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {JOB_OPENINGS.map((job) => (
                <article
                  key={job.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E3DF] bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-[#FEF4E7] px-3 py-1 text-[#A65604]">
                        {job.pensum}
                      </span>
                      <span className="rounded-full bg-[#EAF4F4] px-3 py-1 text-[#1B7576]">
                        {job.location}
                      </span>
                      <span className="rounded-full bg-[#F4F8E0] px-3 py-1 text-[#4B5B0E]">
                        {job.type}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#21211F]">{job.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#525450]">
                      {job.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link to="/kontakt" className="btn-petrol">
                      <span>Jetzt bewerben / Kontakt aufnehmen</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
