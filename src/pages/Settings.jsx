import { useSession } from "../context/SessionContext.jsx";
import { Card, Field, Notice } from "../components/ui.jsx";

export default function Settings() {
  const { settings, updateSettings } = useSession();
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold text-navy">Settings</h1>
      <Notice>These preferences stay in this browser.</Notice>
      <Card className="space-y-4">
        <Field label="Language">
          <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5" value={settings.lang} onChange={(event) => updateSettings({ lang: event.target.value })}>
            <option value="en">English</option>
            <option value="sw">Kiswahili</option>
          </select>
        </Field>
        <Field label="Font size">
          <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5" value={settings.fontSize} onChange={(event) => updateSettings({ fontSize: event.target.value })}>
            <option value="default">Default</option>
            <option value="large">Large</option>
            <option value="xlarge">Extra large</option>
          </select>
        </Field>
        <label className="flex items-center gap-2 text-sm font-medium text-navy">
          <input type="checkbox" checked={settings.highContrast} onChange={(event) => updateSettings({ highContrast: event.target.checked })} />
          High contrast
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-navy">
          <input type="checkbox" checked={settings.notifications} onChange={(event) => updateSettings({ notifications: event.target.checked })} />
          Show in-app confirmation notices
        </label>
        <div>
          <h2 className="font-semibold text-navy">Privacy</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Camera frames are processed in this browser and are not stored. Saved messages stay in this browser. SIKIKA supports healthcare communication and is not a diagnostic tool.
          </p>
        </div>
      </Card>
    </div>
  );
}
