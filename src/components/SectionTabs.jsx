import { NavLink } from 'react-router-dom';

export default function SectionTabs({ items, ariaLabel }) {
  return (
    <nav aria-label={ariaLabel} className="border-b border-[#DCDAD2] bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `inline-flex min-h-[48px] items-center border-b-2 py-2.5 text-[15px] transition-colors ${
                  isActive
                    ? 'border-[#C9731A] font-medium text-[#21211F]'
                    : 'border-transparent text-[#575752] hover:text-[#21211F]'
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
