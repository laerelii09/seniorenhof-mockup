import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionTabs from '../components/SectionTabs';
import Reveal from '../components/Reveal';
import { EVENTS, FREE_OFFERS, JOB_OPENINGS, NEWS_ITEMS } from '../data/content';

const TABS = [
  { label: 'Übersicht', path: '/aktuelles' },
  { label: 'News', path: '/aktuelles/news' },
  { label: 'Veranstaltungen', path: '/aktuelles/veranstaltungen' },
  { label: 'Freie Stellen', path: '/aktuelles/freie-stellen' },
  { label: 'Freie Angebote', path: '/aktuelles/freie-angebote' },
];

function NewsDetailView({ articleId }) {
  const article = NEWS_ITEMS.find((item) => item.id === articleId);
  const otherNews = NEWS_ITEMS.filter((item) => item.id !== articleId).slice(0, 2);

  if (!article) {
    return (
      <div>
        <PageHeader
          title="Beitrag nicht gefunden"
          lead="Der gewählte News-Beitrag konnte leider nicht gefunden werden."
          breadcrumbs={[
            { label: 'Aktuelles', path: '/aktuelles' },
            { label: 'News', path: '/aktuelles/news' },
          ]}
        />
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Link to="/aktuelles/news" className="link-inline">
            ← Zurück zu allen News
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={article.title}
        lead={article.excerpt}
        breadcrumbs={[
          { label: 'Aktuelles', path: '/aktuelles' },
          { label: 'News', path: '/aktuelles/news' },
          { label: article.title },
        ]}
      />
      <SectionTabs items={TABS} ariaLabel="Unterseiten Aktuelles" />

      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="text-sm font-semibold text-[#525454]">
              {article.date} · {article.location} · {article.category}
            </p>

            <div className="img-frame mt-5">
              <img
                src={article.image}
                alt={article.title}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>

            <div className="mt-8 max-w-2xl space-y-4 text-[18px] leading-relaxed text-[#21211F]">
              <p>{article.content}</p>
            </div>

            <div className="mt-10 border-t border-[#DADCDC] pt-6">
              <Link to="/aktuelles/news" className="link-inline">
                ← Zurück zu allen News
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4 lg:border-l lg:border-[#DADCDC] lg:pl-8">
            <h2 className="text-lg font-semibold text-[#1B7576]">Weitere Beiträge</h2>
            <div className="mt-5 space-y-5">
              {otherNews.map((item) => (
                <article
                  key={item.id}
                  className="tile-interactive overflow-hidden rounded-sm border border-[#DADCDC] bg-white"
                >
                  <div className="img-frame">
                    <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#525454]">{item.date}</p>
                    <h3 className="mt-1 text-base font-semibold text-[#21211F]">{item.title}</h3>
                    <Link
                      to={`/aktuelles/news/${item.id}`}
                      className="link-inline mt-1 text-[14px]"
                    >
                      Weiterlesen →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

export default function AktuellesPage({ section = 'uebersicht' }) {
  const { id } = useParams();

  if (section === 'news-detail' && id) {
    return <NewsDetailView articleId={id} />;
  }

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
      <PageHeader title={current.title} lead={current.lead} breadcrumbs={breadcrumbs} />
      <SectionTabs items={TABS} ariaLabel="Unterseiten Aktuelles" />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        {/* NEWS: Kurzer Teaser + Weiterlesen */}
        {(section === 'uebersicht' || section === 'news') && (
          <section className="mb-16">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DADCDC] pb-3">
              <h2 className="text-2xl font-semibold text-[#1B7576]">Neuigkeiten</h2>
              {section === 'uebersicht' && (
                <Link to="/aktuelles/news" className="link-inline text-[15px]">
                  Alle Beiträge ansehen →
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {(section === 'uebersicht' ? NEWS_ITEMS.slice(0, 2) : NEWS_ITEMS).map(
                (item, index) => (
                  <Reveal key={item.id} delay={index * 80}>
                    <article className="tile-interactive flex h-full flex-col overflow-hidden rounded-sm border border-[#DADCDC] bg-white">
                      <Link
                        to={`/aktuelles/news/${item.id}`}
                        className="img-frame block"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-56 w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-sm text-[#525454]">
                            {item.date} · {item.location}
                          </p>
                          <h3 className="mt-2 text-xl font-semibold text-[#21211F]">
                            <Link
                              to={`/aktuelles/news/${item.id}`}
                              className="hover:text-[#1B7576]"
                            >
                              {item.title}
                            </Link>
                          </h3>
                          <p className="mt-2.5 line-clamp-2 text-[16px] leading-relaxed text-[#525454]">
                            {item.excerpt}
                          </p>
                        </div>

                        <Link
                          to={`/aktuelles/news/${item.id}`}
                          className="link-inline mt-4 text-[16px]"
                        >
                          Weiterlesen →
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                )
              )}
            </div>
          </section>
        )}

        {/* VERANSTALTUNGEN */}
        {(section === 'uebersicht' || section === 'veranstaltungen') && (
          <section className="mb-16">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DADCDC] pb-3">
              <h2 className="text-2xl font-semibold text-[#1B7576]">Kommende Veranstaltungen</h2>
              {section === 'uebersicht' && (
                <Link to="/aktuelles/veranstaltungen" className="link-inline text-[15px]">
                  Alle Termine ansehen →
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {EVENTS.map((evt, index) => (
                <Reveal key={evt.id} delay={index * 70}>
                  <article
                    className={`tile-interactive flex h-full flex-col justify-between rounded-sm border border-[#DADCDC] border-l-4 bg-white p-6 ${
                      index % 2 === 0 ? 'border-l-[#F89728]' : 'border-l-[#BED73B]'
                    }`}
                  >
                    <div>
                      <p className="flex items-center gap-2 rounded-sm bg-[#F8F8F8] px-3.5 py-2 text-sm font-semibold text-[#1B7576]">
                        <Calendar className="h-4 w-4 shrink-0 text-[#F89728]" aria-hidden="true" />
                        <span>
                          {evt.date} · {evt.time}
                        </span>
                      </p>

                      <h3 className="mt-4 text-xl font-semibold text-[#21211F]">{evt.title}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-[#525454]">
                        {evt.description}
                      </p>
                    </div>

                    <p className="mt-5 flex items-center gap-2 border-t border-[#EAEAEA] pt-3.5 text-sm font-semibold text-[#1B7576]">
                      <MapPin className="h-4 w-4 shrink-0 text-[#1B7576]" aria-hidden="true" />
                      <span>{evt.location}</span>
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {section === 'veranstaltungen' && (
              <Link to="/kontakt" className="link-inline mt-6">
                Fragen oder Anmeldung? Kontakt aufnehmen →
              </Link>
            )}
          </section>
        )}

        {/* FREIE ANGEBOTE */}
        {(section === 'uebersicht' || section === 'freie-angebote') && (
          <section className="mb-16">
            <h2 className="border-b border-[#DADCDC] pb-3 text-2xl font-semibold text-[#1B7576]">
              Freie Plätze &amp; Angebote
            </h2>

            <div className="divide-y divide-[#DADCDC]">
              {FREE_OFFERS.map((offer) => (
                <article key={offer.id} className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="text-sm text-[#525454]">{offer.location}</p>
                    <p className="mt-1 text-[15px] font-semibold text-[#1B7576]">{offer.status}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-lg font-semibold text-[#21211F]">{offer.type}</h3>
                    <p className="mt-1.5 max-w-2xl text-[16px] leading-relaxed text-[#525454]">
                      {offer.details}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <Link to="/kontakt" className="link-inline mt-4">
              Unverbindlich nach einem freien Platz fragen →
            </Link>
          </section>
        )}

        {/* FREIE STELLEN */}
        {(section === 'uebersicht' || section === 'freie-stellen') && (
          <section>
            <h2 className="border-b border-[#DADCDC] pb-3 text-2xl font-semibold text-[#1B7576]">
              Offene Stellen
            </h2>

            <div className="divide-y divide-[#DADCDC]">
              {JOB_OPENINGS.map((job) => (
                <article key={job.id} className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="text-[15px] font-semibold text-[#1B7576]">{job.pensum}</p>
                    <p className="mt-0.5 text-sm text-[#525454]">
                      {job.location} · {job.type}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-lg font-semibold text-[#21211F]">{job.title}</h3>
                    <p className="mt-1.5 max-w-2xl text-[16px] leading-relaxed text-[#525454]">
                      {job.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <Link to="/kontakt" className="link-inline mt-4">
              Bewerbung oder Frage senden →
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
