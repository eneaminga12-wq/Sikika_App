import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice } from "../components/ui.jsx";

function AuthSplit({ children }) {
  return (
    <div className="grid min-h-[calc(100vh-81px)] md:grid-cols-2">
      <div className="order-2 flex items-center justify-center bg-white px-4 py-10 md:order-1">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <aside className="relative order-1 min-h-[320px] bg-[#0b3d6e] md:order-2 md:min-h-full">
        <img
          src="/images/sikika-login-person.jpg"
          alt="A patient shows an open-palm sign while a clinician listens in a clinic."
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b3d6e] via-[#0b3d6e]/80 to-transparent px-6 py-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-100">Kila Ishara Ina Sauti</p>
          <h2 className="mt-2 text-2xl font-bold">Every Sign Has a Voice.</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-sky-50">
            A patient can show a clinic sign. SIKIKA turns that sign into text and speech so the clinician can understand and reply.
          </p>
        </div>
      </aside>
    </div>
  );
}

export function Login() {
  const { user, ready, login, register } = useSession();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("patient@sikika.demo");
  const [password, setPassword] = useState("demo");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    preferredLanguage: "en",
  });

  async function signIn(nextEmail, nextPassword) {
    setLoading(true);
    setError("");
    try {
      const user = await login(nextEmail, nextPassword);
      navigate(user.role === "clinician" ? "/clinician" : "/patient");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    await signIn(email, password);
  }

  async function onRegister(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const user = await register(registerForm);
      navigate(user.role === "clinician" ? "/clinician" : "/patient");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (ready && user) {
    return <Navigate to={user.role === "clinician" ? "/clinician" : "/patient"} replace />;
  }

  return (
    <AuthSplit>
      <Card className="border-0 shadow-none">
        <div className="mb-4 grid grid-cols-2 rounded-full bg-mist p-1">
          <button
            type="button"
            className={`rounded-full px-3 py-2 text-sm font-semibold ${mode === "login" ? "bg-white text-navy shadow-sm" : "text-brand"}`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`rounded-full px-3 py-2 text-sm font-semibold ${mode === "register" ? "bg-white text-navy shadow-sm" : "text-brand"}`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            Register
          </button>
        </div>
        <h1 className="text-2xl font-bold text-navy">{mode === "register" ? "Create an account" : "Login"}</h1>
        <p className="mt-2 text-sm text-slate-600">
          {mode === "register"
            ? "Create an account to enter SIKIKA."
            : "Sign in to open your SIKIKA workspace."}
        </p>
        {mode === "register" ? (
          <form className="mt-5 space-y-4" onSubmit={onRegister}>
            <Field label="Full name">
              <Input value={registerForm.name} onChange={(event) => setRegisterForm({ ...registerForm, name: event.target.value })} required />
            </Field>
            <Field label="Email">
              <Input type="email" value={registerForm.email} onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })} required />
            </Field>
            <Field label="Password">
              <Input type="password" value={registerForm.password} onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })} required minLength={4} />
            </Field>
            <Field label="I am a">
              <select
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
                value={registerForm.role}
                onChange={(event) => setRegisterForm({ ...registerForm, role: event.target.value })}
              >
                <option value="patient">Patient</option>
                <option value="clinician">Healthcare professional</option>
              </select>
            </Field>
            {error && <Notice tone="warn">{error}</Notice>}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating account…" : "Register and enter"}
            </Button>
          </form>
        ) : (
          <>
        <div className="mt-4 space-y-2">
          <Notice tone="demo">Patient demo: patient@sikika.demo / demo</Notice>
          <Notice tone="demo">Clinician demo: clinician@sikika.demo / demo</Notice>
        </div>
        <form className="mt-5 space-y-4" onSubmit={onSubmit}>
          <Field label="Email">
            <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="username" />
          </Field>
          <Field label="Password">
            <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" />
          </Field>
          {error && <Notice tone="warn">{error}</Notice>}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" variant="secondary" disabled={loading} onClick={() => { setEmail("patient@sikika.demo"); setPassword("demo"); signIn("patient@sikika.demo", "demo"); }}>
            Demo login as patient
          </Button>
          <Button type="button" variant="secondary" disabled={loading} onClick={() => { setEmail("clinician@sikika.demo"); setPassword("demo"); signIn("clinician@sikika.demo", "demo"); }}>
            Demo login as clinician
          </Button>
        </div>
        <p className="mt-4 text-sm">
          <Link className="font-semibold text-brand" to="/forgot-password">Forgot password</Link>
        </p>
        <p className="mt-2 text-sm text-slate-600">
          New here? <Link className="font-semibold text-brand" to="/register/patient">Patient registration</Link>
          {" · "}
          <Link className="font-semibold text-brand" to="/register/clinician">Clinician registration</Link>
        </p>
          </>
        )}
      </Card>
    </AuthSplit>
  );
}

export function Register({ role }) {
  const { register } = useSession();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", preferredLanguage: "en" });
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
    <AuthSplit>
      <Card className="border-0 shadow-none">
        <h1 className="text-2xl font-bold text-navy">
          {role === "clinician" ? "Healthcare professional registration" : "Patient registration"}
        </h1>
        <Notice tone="warn">Use a fictional identity. The account is saved in this browser.</Notice>
        <form className="mt-4 space-y-4" onSubmit={onSubmit}>
          <Field label="Full name">
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </Field>
          <Field label="Password">
            <Input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required minLength={4} />
          </Field>
          <Field label="Preferred language">
            <select
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5"
              value={form.preferredLanguage}
              onChange={(event) => setForm({ ...form, preferredLanguage: event.target.value })}
            >
              <option value="en">English</option>
              <option value="sw">Kiswahili</option>
            </select>
          </Field>
          {error && <Notice tone="warn">{error}</Notice>}
          <Button type="submit" className="w-full">Create demo account</Button>
        </form>
        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link className="font-semibold text-brand" to="/login">Login</Link>
        </p>
      </Card>
    </AuthSplit>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <AuthSplit>
      <Card className="border-0 shadow-none">
        <h1 className="text-2xl font-bold text-navy">Forgot password</h1>
        <form
          className="mt-4 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setDone(true);
          }}
        >
          <Field label="Email">
            <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </Field>
          <Button type="submit">Request reset</Button>
        </form>
        {done && (
          <div className="mt-4">
            <Notice tone="warn">
              This screen does not send email. Sign in with a demo account, or register a fictional account in this browser.
            </Notice>
          </div>
        )}
        <p className="mt-4 text-sm">
          <Link className="font-semibold text-brand" to="/login">Back to login</Link>
        </p>
      </Card>
    </AuthSplit>
  );
}
