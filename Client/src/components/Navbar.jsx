import { NavLink, Link } from "react-router-dom";
import { LogOut, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: "Venues", path: "/venues" },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">

        {/* Logo */}
        <Link to="/" className="whitespace-nowrap text-xl font-bold text-orange-600 sm:text-2xl">
          Bhajan<span className="text-gray-900">Club.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-orange-600"
                    : "text-gray-600 hover:text-orange-600"
                }`
              }
                onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          {user ? (
            <>
              <Link
                to="/profile"
                title={`Hi, ${user.name}`}
                className="max-w-[120px] truncate text-xs font-medium text-gray-700 hover:text-orange-600 sm:max-w-none sm:text-sm"
              >
                Hi, {user.name}
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                aria-label="Log out"
                className="hidden items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-orange-700 md:flex"
              >
                <LogOut size={17} aria-hidden="true" />
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="hidden text-sm font-medium text-gray-700 transition hover:text-orange-600 sm:block"
              >
                Sign up
              </Link>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-full bg-orange-600 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-orange-700 sm:px-5"
              >
                <User size={17} aria-hidden="true" />
                Login
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="shrink-0 rounded-full p-2 text-gray-700 transition hover:bg-orange-50 hover:text-orange-600 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-6 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive ? "bg-orange-50 text-orange-700" : "text-gray-600 hover:bg-orange-50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {user ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-orange-50"
              >
                <LogOut size={16} aria-hidden="true" />
                Log out
              </button>
            ) : (
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-orange-50"
              >
                Sign up
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;