import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import ThinArrow from '../components/ThinArrow';
import { EVENTS, FREE_OFFERS, JOB_OPENINGS, NEWS_ITEMS } from '../data/content';

const TABS = [
  { label: 'Übersicht', path: '/aktuelles' },
  { label: 'News', path: '/aktuelles/news' },
  { label: 'Veranstaltungen', path: '/aktuelles/veranstaltungen' },
  { label: 'Freie Stellen', path: '/aktuelles/freie-stellen' },
  { label: 'Freie Angebote', path: '/aktuelles/freie-angebote' },
];

export default function AktuellesPage({ section = 'uebersicht' }) {
  const headerConfig = {
    uebersicht: {
      title: 'Aktuelles',
      lead: 'Neuigkeiten aus beiden Häusern, kommende Termine, freie Zimmer und offene Stellen.',
      crumb: 'Aktuelles',
    },
    news: {
      title: 'News aus dem Alltag',
      lead: 'Kleine Berichte und Rückblicke aus dem Seniorenhof Iffwil und dem Seniorenhuus Moosseedorf.',
      crumb: 'News',
    },
    veranstaltungen: {
      title: 'Veranstaltungen',
      lead: 'Kaffee am Mittwoch, Musik in der Stube und Tage der offenen Tür – Angehörige und Gäste aus dem Dorf sind willkommen.',
      crumb: 'Veranstaltungen',
    },
    'freie-stellen': {
      title: 'Freie Stellen',
      lead: 'Offene Positionen in Pflege, Betreuung, Hauswirtschaft und Küche.',
      crumb: 'Freie Stellen',
    },
    'freie-angebote': {
      title: 'Freie Angebote',
      lead: 'Hier sehen Sie, welche Zimmer, Wohnungen und Tagesgastplätze zurzeit frei sind.',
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

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        {/* NEWS */}
        {(section === 'uebersicht' || section === 'news') && (
          <section className="mb-20">
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#DCDAD2] pb-4">
              <h2 className="text-2xl font-light text-[#21211F] sm:text-3xl">Neuigkeiten</h2>
              {section === 'uebersicht' && (
                <Link to="/aktuelles/news" className="text-arrow-link text-[15px]">
                  <span>Alle Beiträge</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              )}
            </div>

            <div className="divide-y divide-[#DCDAD2]">
              {(section === 'uebersicht' ? NEWS_ITEMS.slice(0, 2) : NEWS_ITEMS).map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 items-start gap-8 py-10 first:pt-2 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-56 w-full object-cover sm:h-64"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-[13px] tracking-[0.08em] text-[#738832] uppercase">
                      {item.date} · {item.location} · {item.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-normal text-[#21211F]">{item.title}</h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-[#575752]">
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
          <section className="mb-20">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#DCDAD2] pb-4">
              <h2 className="text-2xl font-light text-[#21211F] sm:text-3xl">
                Kommende Veranstaltungen
              </h2>
              {section === 'uebersicht' && (
                <Link to="/aktuelles/veranstaltungen" className="text-arrow-link text-[15px]">
                  <span>Alle Termine</span>
                  <ThinArrow className="h-3 w-10" />
                </Link>
              )}
            </div>

            <div className="divide-y divide-[#DCDAD2]">
              {EVENTS.map((evt) => (
                <article
                  key={evt.id}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
                >
                  <div className="md:col-span-4">
                    <p className="text-[15px] font-medium text-[#C9731A]">{evt.date}</p>
                    <p className="text-[14px] text-[#575752]">{evt.time}</p>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="text-xl font-medium text-[#21211F]">{evt.title}</h3>
                    <p className="mt-1.5 text-[16px] text-[#575752]">{evt.description}</p>
                    <p className="mt-1 text-[14px] text-[#738832]">{evt.location}</p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <Link
                      to="/kontakt"
                      className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#21211F] underline decoration-[#B9B7AE] underline-offset-4 hover:text-[#C9731A]"
                    >
                      Anfragen
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* FREIE ANGEBOTE */}
        {(section === 'uebersicht' || section === 'freie-angebote') && (
          <section className="mb-20">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#DCDAD2] pb-4">
              <h2 className="text-2xl font-light text-[#21211F] sm:text-3xl">
                Freie Plätze &amp; Angebote
              </h2>
            </div>

            <div className="divide-y divide-[#DCDAD2]">
              {FREE_OFFERS.map((offer) => (
                <article
                  key={offer.id}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-start"
                >
                  <div className="md:col-span-4">
                    <p className="text-[13px] tracking-[0.08em] text-[#738832] uppercase">
                      {offer.location}
                    </p>
                    <p className="mt-1 text-[15px] font-medium text-[#C9731A]">{offer.status}</p>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="text-xl font-medium text-[#21211F]">{offer.type}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">
                      {offer.details}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <Link to="/kontakt" className="text-arrow-link text-[15px]">
                      <span>Anfragen</span>
                      <ThinArrow className="h-3 w-8" />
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
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#DCDAD2] pb-4">
              <h2 className="text-2xl font-light text-[#21211F] sm:text-3xl">Offene Stellen</h2>
              <Link
                to="/pflegt-schaffae/arbeitgeberin"
                className="text-arrow-link text-[15px]"
              >
                <span>Zu PFLEGT SCHAFFÄ</span>
                <ThinArrow className="h-3 w-10" />
              </Link>
            </div>

            <div className="divide-y divide-[#DCDAD2]">
              {JOB_OPENINGS.map((job) => (
                <article
                  key={job.id}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-start"
                >
                  <div className="md:col-span-4">
                    <p className="text-[15px] font-medium text-[#C9731A]">{job.pensum}</p>
                    <p className="mt-0.5 text-[14px] text-[#575752]">
                      {job.location} · {job.type}
                    </p>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="text-xl font-medium text-[#21211F]">{job.title}</h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#575752]">
                      {job.description}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <Link
                      to="/kontakt"
                      className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#21211F] underline decoration-[#B9B7AE] underline-offset-4 hover:text-[#C9731A]"
                    >
                      Bewerben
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
