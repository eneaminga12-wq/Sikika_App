import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo, Button } from "./ui.jsx";

const links = [
  ["/", "Home"],
  ["/#how", "How It Works"],
  ["/#features", "Features"],
  ["/#about", "About Us"],
];

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="page-shell min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" aria-label="SIKIKA home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-5 md:flex" aria-label="Public">
            {links.map(([to, label]) => (
              <Link key={label} to={to} className="text-sm font-medium text-navy hover:text-brand">
                {label}
              </Link>
            ))}
            <Link to="/login" className="text-sm font-semibold text-brand">
              Login
            </Link>
            <Link to="/register/patient">
              <Button>Get Started</Button>
            </Link>
          </nav>
          <button className="rounded-lg p-2 md:hidden" aria-label="Open menu" onClick={() => setOpen((value) => !value)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-200 px-4 py-3 md:hidden" aria-label="Mobile public">
            {links.map(([to, label]) => (
              <Link key={label} to={to} className="block py-2 text-navy" onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link to="/login" className="block py-2 font-semibold text-brand" onClick={() => setOpen(false)}>
              Login
            </Link>
            <Link to="/register/patient" className="block py-2 font-semibold text-brand" onClick={() => setOpen(false)}>
              Get Started
            </Link>
          </nav>
        )}
      </header>
      <Outlet />
    </div>
  );
}
