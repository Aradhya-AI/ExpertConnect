import { CalendarCheck, Search } from "lucide-react";
import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-brand-100 text-brand-700"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
  }`;

const Navbar = () => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-600 text-white">
            <CalendarCheck size={20} />
          </span>
          ExpertConnect
        </NavLink>
        <div className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            <span className="flex items-center gap-1.5">
              <Search size={16} />
              Experts
            </span>
          </NavLink>
          <NavLink to="/my-bookings" className={navLinkClass}>
            My Bookings
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
