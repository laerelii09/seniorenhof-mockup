import { Link } from 'react-router-dom';

export default function PageHeader({ eyebrow, title, lead, breadcrumbs = [] }) {
  return (
    <section className="border-b border-[#DCDAD2] bg-[#F7F6F2]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Brotkrümelnavigation" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-[#575752]">
              <li>
                <Link to="/" className="hover:text-[#21211F] hover:underline">
                  Startseite
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-2">
                    <span className="text-[#B9B7AE]" aria-hidden="true">
                      /
                    </span>
                    {isLast || !crumb.path ? (
                      <span className="text-[#21211F]">{crumb.label}</span>
                    ) : (
                      <Link
                        to={crumb.path}
                        className="hover:text-[#21211F] hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {eyebrow && <span className="editorial-label">{eyebrow}</span>}

        <h1 className="mt-3 max-w-3xl text-3xl font-light text-[#21211F] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.14]">
          {title}
        </h1>

        <span className="editorial-rule editorial-rule--amber mt-6" aria-hidden="true" />

        {lead && (
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#575752] sm:text-[1.18rem]">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
