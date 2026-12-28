import { NavLink } from 'react-router-dom';

export default function SectionTabs({ items, ariaLabel }) {
  return (
    <nav aria-label={ariaLabel} className="border-b border-[#DADCDC] bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `inline-flex min-h-[46px] items-center border-b-2 py-2 text-[14px] ${
                  isActive
                    ? 'border-[#F89728] font-semibold text-[#1B7576]'
                    : 'border-transparent text-[#525454] hover:text-[#1B7576]'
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
