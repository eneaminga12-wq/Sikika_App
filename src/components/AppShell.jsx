import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Bell,
  History,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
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
  const { user, logout, conversations, settings, updateSettings } = useSession();
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const links = user.role === "clinician" ? clinicianLinks : patientLinks;
  const historyPath = user.role === "clinician" ? "/clinician/history" : "/patient/conversations";

  const noticeCount = useMemo(() => {
    if (user.role === "clinician") return conversations.filter((item) => item.status === "awaiting").length;
    return conversations.filter(
      (item) => item.patientId === user.id && item.status === "replied",
    ).length;
  }, [conversations, user]);

  function signOut() {
    logout();
    navigate("/");
  }

  function onSearch(event) {
    event.preventDefault();
    const next = query.trim();
    navigate(next ? `${historyPath}?q=${encodeURIComponent(next)}` : historyPath);
    setOpen(false);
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
              isActive ? "bg-[#1d6fb8] text-white" : "text-sky-50 hover:bg-white/10"
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
      <button onClick={signOut} className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-sky-50 hover:bg-white/10">
        <LogOut size={18} />
        Logout
      </button>
      <div className="mt-auto rounded-2xl bg-white/10 px-3 py-3 text-sky-50">
        <p className="text-sm font-semibold">Inclusive Healthcare</p>
        <p className="mt-1 text-xs leading-5 text-sky-100">for a Healthier Tanzania</p>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fb] md:grid md:grid-cols-[272px_1fr]">
      <aside className="hidden bg-[#0a3a68] p-5 md:flex md:flex-col">
        <Logo light tagline />
        <div className="mt-6 flex flex-1 flex-col">{nav}</div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 md:px-6">
          <button aria-label="Open navigation" className="rounded-lg p-2 md:hidden" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <form className="relative min-w-0 flex-1" onSubmit={onSearch}>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search in SIKIKA..."
              aria-label="Search in SIKIKA"
              className="w-full rounded-full border border-slate-200 bg-[#f7fafc] py-2 pl-9 pr-3 text-sm outline-none focus:border-brand"
            />
          </form>
          <span className={`hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:inline ${online ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}>
            {online ? "Online" : "Offline"}
          </span>
          <select
            aria-label="Language"
            className="rounded-full border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-navy"
            value={settings.lang}
            onChange={(event) => updateSettings({ lang: event.target.value })}
          >
            <option value="en">EN</option>
            <option value="sw">SW</option>
          </select>
          <button
            aria-label="Open conversations"
            className="relative rounded-full p-2 text-navy hover:bg-mist"
            onClick={() => navigate(historyPath)}
          >
            <Bell size={18} />
            {noticeCount > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {noticeCount}
              </span>
            )}
          </button>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">
              {user.name.slice(0, 1)}
            </span>
            <span>
              <span className="block text-sm font-semibold text-navy">{user.name}</span>
              <span className="block text-xs text-slate-500">{user.role === "clinician" ? "Healthcare professional" : "Patient"}</span>
            </span>
          </div>
        </header>

        {open && (
          <div className="fixed inset-0 z-30 bg-navy/40 md:hidden">
            <div className="flex h-full w-72 flex-col bg-[#0b3d6e] p-4">
              <div className="mb-4 flex items-center justify-between">
                <Logo light tagline />
                <button aria-label="Close navigation" className="text-white" onClick={() => setOpen(false)}>
                  <X />
                </button>
              </div>
              {nav}
            </div>
          </div>
        )}

        <main className="p-4 md:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
