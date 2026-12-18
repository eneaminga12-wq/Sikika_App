import { Link } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, EmptyState, Notice } from "../components/ui.jsx";

export default function PatientDashboard() {
  const { user, profile, conversations, settings } = useSession();
  const mine = conversations.filter((item) => item.patientId === user.id || item.patientName === user.name);
  const recent = mine.slice(0, 3);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-brand">Patient dashboard</p>
        <h1 className="text-3xl font-bold text-navy">Welcome, {user.name}</h1>
        <p className="mt-1 text-slate-600">Selected language: {settings.lang === "sw" ? "Kiswahili" : "English"}</p>
      </div>
      <Notice tone="demo">Demonstration workspace. Records here are fictional and stored only in this browser.</Notice>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <h2 className="text-xl font-bold text-navy">Translation assistant</h2>
          <p className="mt-2 text-slate-600">
            Start the camera, hold one clinic sign, then confirm the message before it is saved.
          </p>
          <Link to="/patient/translator" className="mt-4 inline-block">
            <Button>Start Translation</Button>
          </Link>
        </Card>
        <Card>
          <h2 className="text-xl font-bold text-navy">Quick access</h2>
          <div className="mt-3 flex flex-col gap-2">
            <Link className="font-semibold text-brand" to="/patient/conversations">My conversations</Link>
            <Link className="font-semibold text-brand" to="/patient/profile">Patient profile</Link>
            <Link className="font-semibold text-brand" to="/patient/help">How to hold each sign</Link>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Preferred language on profile: {profile?.preferredLanguage === "sw" ? "Kiswahili" : "English"}
          </p>
        </Card>
      </div>
      <Card>
        <h2 className="text-xl font-bold text-navy">Recent conversations</h2>
        <div className="mt-3 space-y-2">
          {recent.length === 0 && <EmptyState title="No conversations yet" body="Start a translation to create the first message." />}
          {recent.map((item) => (
            <Link key={item.id} to={`/patient/conversations/${item.id}`} className="block rounded-xl bg-paper px-3 py-3">
              <p className="font-semibold text-navy">{item.messages[0]?.text}</p>
              <p className="text-sm text-slate-600">{new Date(item.createdAt).toLocaleString()} · {item.status}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
