import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function PageHeader({ title, lead, breadcrumbs = [] }) {
  /* WCAG 2.2 (2.4.2 Page Titled): eindeutiger Seitentitel im Browser-Tab & für Screenreader */
  useEffect(() => {
    if (title) {
      document.title = `${title} – Senecasa AG`;
    }
  }, [title]);

  return (
    <section className="border-b border-[#DADCDC] bg-[#F8F8F8]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-14">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Brotkrümelnavigation" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[#525454]">
              <li>
                <Link to="/" className="hover:text-[#1B7576] hover:underline">
                  Startseite
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-2">
                    <span aria-hidden="true">/</span>
                    {isLast || !crumb.path ? (
                      <span aria-current="page" className="font-semibold text-[#21211F]">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link to={crumb.path} className="hover:text-[#1B7576] hover:underline">
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <h1 className="max-w-3xl text-3xl font-semibold text-[#1B7576] sm:text-4xl">{title}</h1>

        {lead && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525454]">{lead}</p>
        )}
      </div>
    </section>
  );
}
