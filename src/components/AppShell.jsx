import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  History,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  UserRound,
  CircleHelp,
  X,
} from "lucide-react";
import { useSession } from "../context/SessionContext.jsx";
import { Logo } from "./ui.jsx";

const patientLinks = [
  ["/patient", "Overview", LayoutDashboard],
  ["/patient/translator", "AI Translator", Languages],
  ["/patient/conversations", "My Conversations", MessageSquare],
  ["/patient/profile", "Patient Profile", UserRound],
  ["/patient/settings", "Language Settings", Settings],
  ["/patient/help", "Help & Support", CircleHelp],
];

const clinicianLinks = [
  ["/clinician", "Dashboard", LayoutDashboard],
  ["/clinician/messages", "Incoming messages", MessageSquare],
  ["/clinician/history", "Communication history", History],
  ["/clinician/profile", "Profile", UserRound],
  ["/clinician/settings", "Settings", Settings],
];

export default function AppShell() {
  const { user, logout, settings, updateSettings } = useSession();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = user.role === "clinician" ? clinicianLinks : patientLinks;

  function signOut() {
    logout();
    navigate("/");
  }

  const nav = (
    <nav className="flex flex-1 flex-col gap-1" aria-label="Application">
      {links.map(([to, label, Icon]) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/patient" || to === "/clinician"}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
              isActive ? "bg-mist text-brand" : "text-navy hover:bg-paper"
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
      <button onClick={signOut} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-navy hover:bg-paper">
        <LogOut size={18} />
        Logout
      </button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-white p-4 md:flex md:flex-col">
        <Logo />
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {user.role === "clinician" ? "Clinician portal" : "Patient workspace"}
        </p>
        <p className="mb-4 text-sm text-navy">{user.name}</p>
        {nav}
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <Logo />
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg px-2 py-1 text-sm font-semibold text-brand"
              onClick={() => updateSettings({ lang: settings.lang === "sw" ? "en" : "sw" })}
            >
              {settings.lang === "sw" ? "EN" : "SW"}
            </button>
            <button aria-label="Open navigation" className="rounded-lg p-2" onClick={() => setOpen(true)}>
              <Menu />
            </button>
          </div>
        </header>
        <div className="hidden items-center justify-end border-b border-slate-200 bg-white px-6 py-3 md:flex">
          <button
            className="rounded-lg px-3 py-1.5 text-sm font-semibold text-brand"
            onClick={() => updateSettings({ lang: settings.lang === "sw" ? "en" : "sw" })}
          >
            {settings.lang === "sw" ? "English" : "Kiswahili"}
          </button>
        </div>
        {open && (
          <div className="fixed inset-0 z-30 bg-navy/40 md:hidden">
            <div className="flex h-full w-72 flex-col bg-white p-4">
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <button aria-label="Close navigation" onClick={() => setOpen(false)}>
                  <X />
                </button>
              </div>
              {nav}
            </div>
          </div>
        )}
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
