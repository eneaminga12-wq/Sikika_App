import { Link } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Card, EmptyState, Notice } from "../components/ui.jsx";

export default function ClinicianDashboard() {
  const { user, conversations } = useSession();
  const incoming = conversations.filter((item) => item.status === "awaiting");
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-brand">Healthcare professional portal</p>
        <h1 className="text-3xl font-bold text-navy">Welcome, {user.name}</h1>
      </div>
      <Notice tone="demo">Demonstration records only. No real patient information is shown.</Notice>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-slate-500">Incoming</p><p className="text-3xl font-bold text-navy">{incoming.length}</p></Card>
        <Card><p className="text-sm text-slate-500">All demo conversations</p><p className="text-3xl font-bold text-navy">{conversations.length}</p></Card>
        <Card><p className="text-sm text-slate-500">Role</p><p className="text-xl font-bold text-navy">Clinician</p></Card>
      </div>
      <Card>
        <h2 className="text-xl font-bold text-navy">Incoming patient messages</h2>
        <div className="mt-3 space-y-2">
          {incoming.length === 0 && <EmptyState title="No incoming messages" body="New patient messages will appear here." />}
          {incoming.map((item) => (
            <Link key={item.id} to={`/clinician/conversations/${item.id}`} className="block rounded-xl bg-paper px-3 py-3">
              <p className="font-semibold text-navy">{item.messages[0]?.text}</p>
              <p className="text-sm text-slate-600">{item.patientName} · {new Date(item.createdAt).toLocaleString()}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
