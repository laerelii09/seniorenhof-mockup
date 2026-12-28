import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumbs = [],
  badge,
}) {
  return (
    <section className="border-b border-[#E2E3DF] bg-[#F8F8F6]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Brotkrümelnavigation" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#525450]">
              <li>
                <Link to="/" className="hover:text-[#1B7576] hover:underline">
                  Startseite
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="h-4 w-4 text-[#9FA4A5]" aria-hidden="true" />
                    {isLast || !crumb.path ? (
                      <span className="font-semibold text-[#21211F]">{crumb.label}</span>
                    ) : (
                      <Link
                        to={crumb.path}
                        className="hover:text-[#1B7576] hover:underline"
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

        <div className="flex flex-wrap items-center gap-3">
          {eyebrow && (
            <span className="inline-flex items-center rounded-full bg-[#F4F8E0] px-3.5 py-1 text-sm font-bold text-[#4B5B0E] ring-1 ring-[#BED73B]">
              {eyebrow}
            </span>
          )}
          {badge && (
            <span className="inline-flex items-center rounded-full bg-[#FEF4E7] px-3.5 py-1 text-sm font-bold text-[#A65604] ring-1 ring-[#F89728]/50">
              {badge}
            </span>
          )}
        </div>

        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold text-[#1B7576] sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h1>

        {lead && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#525450] sm:text-xl">
            {lead}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-16 rounded-full bg-[#F89728]" />
          <span className="h-1.5 w-10 rounded-full bg-[#BED73B]" />
        </div>
      </div>
    </section>
  );
}
