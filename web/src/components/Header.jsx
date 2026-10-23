import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/search", label: "Search" },
  { to: "/diary", label: "Diary" },
  { to: "/profile", label: "Me" },
];

function navLinkClass({ isActive }) {
  const state = isActive
    ? "border-primary text-base-content"
    : "border-transparent text-muted hover:text-base-content";
  return `label-caps border-b-2 py-2 ${state}`;
}

export default function Header() {
  return (
    <header className="page-container flex h-16 items-center justify-end">
      <nav aria-label="Main" className="flex gap-8">
        {NAV_ITEMS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={navLinkClass}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
