import { NavLink } from 'react-router-dom';

export default function SectionTabs({ items, ariaLabel }) {
  return (
    <nav
      aria-label={ariaLabel}
      className="border-b border-[#E2E3DF] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1B7576] text-white shadow-2xs'
                    : 'bg-[#F8F8F6] text-[#21211F] hover:bg-[#FEF4E7] hover:text-[#1B7576]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
