import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice } from "../components/ui.jsx";

export function Login() {
  const { login } = useSession();
  const navigate = useNavigate();
  const [email, setEmail] = useState("patient@sikika.demo");
  const [password, setPassword] = useState("demo");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <Card>
        <h1 className="text-2xl font-bold text-navy">Login</h1>
        <p className="mt-2 text-sm text-slate-600">Use a demo account for the competition presentation.</p>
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
      </Card>
    </div>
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
    <div className="mx-auto max-w-lg px-4 py-10">
      <Card>
        <h1 className="text-2xl font-bold text-navy">
          {role === "clinician" ? "Healthcare professional registration" : "Patient registration"}
        </h1>
        <Notice tone="warn">Use a fictional identity. This prototype stores the account only in this browser.</Notice>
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
      </Card>
    </div>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <Card>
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
              This prototype does not send email. Sign in with a demo account, or register a fictional account in this browser.
            </Notice>
          </div>
        )}
        <p className="mt-4 text-sm">
          <Link className="font-semibold text-brand" to="/login">Back to login</Link>
        </p>
      </Card>
    </div>
  );
}
