import { useEffect, useState } from "react";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice } from "../components/ui.jsx";

export default function Profile() {
  const { user, profile, persistProfile, updateSettings } = useSession();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  if (!form) return <p>Loading profile…</p>;

  async function onSubmit(event) {
    event.preventDefault();
    await persistProfile(form);
    updateSettings({
      lang: form.preferredLanguage,
      fontSize: form.largeText ? "large" : "default",
    });
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold text-navy">{user.role === "patient" ? "Patient profile" : "Profile"}</h1>
      <Notice tone="demo">Fictional demonstration identity. Do not enter real patient information.</Notice>
      <Card>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Field label="Name">
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </Field>
          <Field label="Email">
            <Input value={form.email} readOnly />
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
          <label className="flex items-center gap-2 text-sm font-medium text-navy">
            <input
              type="checkbox"
              checked={Boolean(form.largeText)}
              onChange={(event) => setForm({ ...form, largeText: event.target.checked })}
            />
            Prefer larger text
          </label>
          <Field label="Accessibility and communication notes">
            <textarea
              className="min-h-28 w-full rounded-xl border border-slate-200 px-3 py-2.5"
              value={form.communicationNotes}
              onChange={(event) => setForm({ ...form, communicationNotes: event.target.value })}
            />
          </Field>
          <Button type="submit">Save profile</Button>
          {saved && <p className="text-sm text-mint">Profile saved in this browser.</p>}
        </form>
      </Card>
    </div>
  );
}
