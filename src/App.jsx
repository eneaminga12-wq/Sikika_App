import { Navigate, Route, Routes } from "react-router-dom";
import { useSession } from "./context/SessionContext.jsx";
import PublicLayout from "./components/PublicLayout.jsx";
import AppShell from "./components/AppShell.jsx";
import Landing from "./pages/Landing.jsx";
import { ForgotPassword, Login, Register } from "./pages/AuthPages.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import Translator from "./pages/Translator.jsx";
import History from "./pages/History.jsx";
import ConversationDetail from "./pages/ConversationDetail.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import Help from "./pages/Help.jsx";
import ClinicianDashboard from "./pages/ClinicianDashboard.jsx";

function Guard({ role, children }) {
  const { user, ready, signedOut } = useSession();
  if (!ready) return <p className="p-8 text-navy">Loading SIKIKA…</p>;
  if (!user) return <Navigate to={signedOut ? "/" : "/login"} replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === "clinician" ? "/clinician" : "/patient"} replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register/patient" element={<Register role="patient" />} />
        <Route path="/register/clinician" element={<Register role="clinician" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route
        element={
          <Guard role="patient">
            <AppShell />
          </Guard>
        }
      >
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/patient/translator" element={<Translator />} />
        <Route path="/patient/conversations" element={<History />} />
        <Route path="/patient/conversations/:id" element={<ConversationDetail />} />
        <Route path="/patient/profile" element={<Profile />} />
        <Route path="/patient/settings" element={<Settings />} />
        <Route path="/patient/help" element={<Help />} />
      </Route>

      <Route
        element={
          <Guard role="clinician">
            <AppShell />
          </Guard>
        }
      >
        <Route path="/clinician" element={<ClinicianDashboard />} />
        <Route path="/clinician/messages" element={<History clinician />} />
        <Route path="/clinician/conversations/:id" element={<ConversationDetail clinician />} />
        <Route path="/clinician/history" element={<History clinician />} />
        <Route path="/clinician/profile" element={<Profile />} />
        <Route path="/clinician/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
