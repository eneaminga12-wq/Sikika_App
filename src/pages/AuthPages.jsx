import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, HeartPulse, Lock, LogIn, Mail, ShieldCheck, Stethoscope, UserRound } from "lucide-react";
import { useSession } from "../context/SessionContext.jsx";
import { Logo } from "../components/ui.jsx";

function AuthShell({ children }) {
  return (
    <div className="min-h-screen bg-[#f3f7fb] lg:grid lg:grid-cols-[1.2fr_0.8fr]">
      <section className="relative hidden overflow-hidden bg-[#f7fbfe] lg:block">
        <img
          src="/images/sikika-welcome-banner.jpg"
          alt="A patient shows a healthcare sign while a healthcare professional listens."
          className="photo-fade absolute inset-y-0 right-0 h-full w-[46%] object-cover object-[64%_24%]"
        />
        <div className="absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#f7fbfe] via-[#f7fbfe] to-transparent" />
        <div className="relative flex h-full flex-col px-12 py-10">
          <div className="flex items-start justify-between gap-6">
            <Logo tagline />
            <p className="pt-2 text-base font-semibold text-brand">Every Sign Has a Voice.</p>
          </div>
          <div className="mt-14 max-w-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Healthcare communication</p>
            <h1 className="mt-3 max-w-md text-[40px] font-bold leading-[1.12] tracking-tight text-navy">Breaking Communication Barriers in Healthcare</h1>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-slate-600">
              SIKIKA helps a patient show a healthcare sign, read the message, and share it with a healthcare professional.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                [ShieldCheck, "Inclusive Healthcare"],
                [Stethoscope, "Healthcare signs on this device"],
                [HeartPulse, "Written and spoken replies"],
              ].map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-3 text-sm font-semibold text-navy">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-brand shadow-sm">
                    <Icon size={16} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10 mt-auto rounded-2xl bg-[#0b4f9c] px-5 py-4 text-white">
            <p className="text-sm font-semibold">Together for a more inclusive Tanzania</p>
            <p className="mt-1 text-xs text-sky-100">Clear communication when you come for healthcare.</p>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-8 lg:px-10">
        <div className="w-full max-w-[460px] rounded-[32px] border border-white bg-white p-7 shadow-[0_24px_60px_rgba(15,45,82,0.10)] md:p-8">
          <div className="mb-6 lg:hidden">
            <Logo tagline />
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}

function RoleTabs({ role, onChange }) {
  const tabs = [
    ["patient", "Patient", UserRound],
    ["clinician", "Healthcare Professional", Stethoscope],
    ["admin", "Admin", Lock],
  ];
  return (
    <div className="grid grid-cols-3 gap-1 rounded-2xl bg-[#f4f7fb] p-1">
      {tabs.map(([id, label, Icon]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`flex min-h-11 items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-[11px] font-semibold leading-tight ${role === id ? "bg-brand text-white shadow-sm" : "text-slate-600"}`}
        >
          <Icon size={14} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function PasswordField({ value, onChange, placeholder = "Password" }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="relative block">
      <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        required
        minLength={4}
        placeholder={placeholder}
        autoComplete="current-password"
        className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] py-3 pl-10 pr-10 text-sm outline-none focus:border-brand"
      />
      <button type="button" aria-label={visible ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" onClick={() => setVisible((current) => !current)}>
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </label>
  );
}

export function Login() {
  const { user, ready, login, logout, register } = useSession();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    preferredLanguage: "en",
  });

  if (ready && user) {
    return <Navigate to={user.role === "clinician" ? "/clinician" : "/patient"} replace />;
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    if (role === "admin") {
      setError("Admin sign-in is not available on this screen.");
      return;
    }
    setLoading(true);
    try {
      const nextUser = await login(email, password, remember);
      if (nextUser.role !== role) {
        logout();
        setError(role === "clinician" ? "This account is not a healthcare professional." : "This account is not a patient.");
        return;
      }
      navigate(nextUser.role === "clinician" ? "/clinician" : "/patient");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function onRegister(event) {
    event.preventDefault();
    setError("");
    if (role === "admin") {
      setError("Admin registration is not available on this screen.");
      return;
    }
    setLoading(true);
    try {
      const nextUser = await register({ ...registerForm, role });
      navigate(nextUser.role === "clinician" ? "/clinician" : "/patient");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <RoleTabs role={role} onChange={(next) => { setRole(next); setError(""); }} />
      <h1 className="mt-6 text-center text-3xl font-bold text-navy">{mode === "register" ? "Create an account" : "Welcome back"}</h1>
      <p className="mt-1 text-center text-sm text-slate-500">
        {mode === "register" ? "Register to start using SIKIKA" : "Sign in to continue using SIKIKA"}
      </p>

      {mode === "login" ? (
        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          <label className="relative block">
            <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="Email or Phone Number"
              autoComplete="username"
              className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] py-3 pl-10 pr-3 text-sm outline-none focus:border-brand"
            />
          </label>
          <PasswordField value={password} onChange={(event) => setPassword(event.target.value)} />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
              Remember me
            </label>
            <Link className="font-semibold text-brand" to="/forgot-password">Forgot Password?</Link>
          </div>
          {error && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">{error}</p>}
          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white disabled:opacity-60">
            <LogIn size={16} />
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      ) : (
        <form className="mt-6 space-y-3" onSubmit={onRegister}>
          <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" placeholder="Full name" value={registerForm.name} onChange={(event) => setRegisterForm({ ...registerForm, name: event.target.value })} required />
          <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" type="email" placeholder="Email" value={registerForm.email} onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })} required />
          <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" placeholder="Phone number" value={registerForm.phone} onChange={(event) => setRegisterForm({ ...registerForm, phone: event.target.value })} />
          <PasswordField value={registerForm.password} onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })} placeholder="Password" />
          {error && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">{error}</p>}
          <button type="submit" disabled={loading} className="w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white disabled:opacity-60">
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>
      )}

      <div className="my-4 flex items-center gap-3 text-xs font-semibold text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        OR
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <div className="space-y-2">
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-navy" onClick={() => setError("Google sign-in is not available yet.")}>
          <span className="text-base font-bold text-[#4285F4]">G</span>
          Continue with Google
        </button>
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-navy" onClick={() => setError("Microsoft sign-in is not available yet.")}>
          <span className="grid h-4 w-4 grid-cols-2 gap-px" aria-hidden="true">
            <span className="bg-[#f25022]" /><span className="bg-[#7fba00]" /><span className="bg-[#00a4ef]" /><span className="bg-[#ffb900]" />
          </span>
          Continue with Microsoft
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-slate-600">
        {mode === "login" ? (
          <>Don't have an account? <button type="button" className="font-semibold text-brand" onClick={() => { setMode("register"); setError(""); }}>Register Now</button></>
        ) : (
          <>Already have an account? <button type="button" className="font-semibold text-brand" onClick={() => { setMode("login"); setError(""); }}>Sign in</button></>
        )}
      </p>
    </AuthShell>
  );
}

export function Register({ role }) {
  const { register } = useSession();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", preferredLanguage: "en" });
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await register({ ...form, role });
      navigate(user.role === "clinician" ? "/clinician" : "/patient");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthShell>
      <h1 className="text-center text-3xl font-bold text-navy">
        {role === "clinician" ? "Healthcare Professional" : "Patient Registration"}
      </h1>
      <p className="mt-1 text-center text-sm text-slate-500">Create an account to start using SIKIKA</p>
      <form className="mt-6 space-y-3" onSubmit={onSubmit}>
        <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" placeholder="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" placeholder="Phone number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
        <PasswordField value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        {error && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">{error}</p>}
        <button type="submit" className="w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white">Create account</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        Already have an account? <Link className="font-semibold text-brand" to="/login">Sign in</Link>
      </p>
    </AuthShell>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <AuthShell>
      <h1 className="text-center text-3xl font-bold text-navy">Forgot Password?</h1>
      <p className="mt-1 text-center text-sm text-slate-500">Enter the email for your SIKIKA account</p>
      <form
        className="mt-6 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          setDone(true);
        }}
      >
        <input className="w-full rounded-xl border border-slate-200 bg-[#f8fbfe] px-3 py-3 text-sm outline-none focus:border-brand" type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <button type="submit" className="w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white">Request reset</button>
      </form>
      {done && (
        <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Password reset email is not available yet. Sign in with your current password, or create a new account.
        </p>
      )}
      <p className="mt-4 text-center text-sm">
        <Link className="font-semibold text-brand" to="/login">Back to sign in</Link>
      </p>
    </AuthShell>
  );
}
