import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Camera, Copy, HeartHandshake, History, Settings, Stethoscope, Volume2 } from "lucide-react";
import { gestureCopy } from "../i18n.js";
import { speakMessage } from "../speech.js";
import { useRecognition } from "../hooks/useRecognition.js";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Notice } from "../components/ui.jsx";

export default function PatientDashboard() {
  const { user, settings, conversations, addConversation } = useSession();
  const navigate = useNavigate();
  const lang = settings.lang;
  const [message, setMessage] = useState("");
  const [source, setSource] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const recognition = useRecognition({
    onAccepted: (gestureId) => {
      const text = gestureCopy(lang, gestureId).message;
      setMessage(text);
      setSource("camera");
      speakMessage(text, lang);
    },
  });

  const detectedName = recognition.detected ? gestureCopy(lang, recognition.detected).name : "Waiting for a sign";
  const mine = conversations.filter((item) => item.patientId === user.id || item.patientName === user.name);

  async function copyText() {
    if (!message) return;
    await navigator.clipboard.writeText(message);
    setCopied(true);
  }

  async function confirmSend() {
    if (!message) return;
    const conversation = await addConversation({ text: message, source });
    setConfirming(false);
    navigate(`/patient/conversations/${conversation.id}`);
  }

  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#d7ebfb] via-[#eaf4fc] to-[#f7fbff] px-5 py-6 md:px-8">
        <p className="text-sm font-semibold text-brand">Patient overview</p>
        <h1 className="mt-1 text-3xl font-bold text-navy md:text-4xl">Welcome to SIKIKA, {user.name}.</h1>
        <p className="mt-2 text-slate-600">Your communication companion in healthcare.</p>
        <p className="mt-1 text-lg font-semibold text-brand">“Every Sign Has a Voice.”</p>
      </section>

      <Notice tone="demo">Demonstration workspace. Camera signs are live. Confidence is hidden because no trained model is connected. Records are fictional.</Notice>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_0.7fr]">
        <section className="rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)] md:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Camera size={18} className="text-brand" />
              AI Sign Language Translator
            </h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${recognition.cameraState === "on" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
              {recognition.cameraState === "on" ? "Camera on" : "Camera off"}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
                <video ref={recognition.videoRef} className="h-full w-full object-cover" playsInline muted autoPlay />
                <canvas ref={recognition.canvasRef} className="absolute inset-0 h-full w-full object-cover" />
                {recognition.cameraState === "on" && (
                  <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2 py-1 text-[11px] font-bold text-white">LIVE</span>
                )}
                {recognition.cameraState !== "on" && (
                  <div className="absolute inset-0 grid place-items-center text-sm text-white">Camera is off</div>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button onClick={recognition.startCamera} disabled={recognition.cameraState === "on" || recognition.modelState !== "ready"}>
                  Start Camera
                </Button>
                <Button variant="danger" onClick={recognition.stopCamera} disabled={recognition.cameraState !== "on"}>
                  Stop Camera
                </Button>
              </div>
              <p className="mt-2 text-sm text-slate-600">Show your hand clearly to the camera. Hold one clinic sign for about one second.</p>
              <p className="mt-1 text-sm text-slate-600">
                Permission: {recognition.permission === "idle" ? "not requested" : recognition.permission}. Hand tracking: {recognition.modelState}.
              </p>
              {recognition.error && <div className="mt-2"><Notice tone="warn">{recognition.error}</Notice></div>}
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-[#f7fafc] p-4">
                <p className="text-sm font-semibold text-slate-500">Recognition result</p>
                <p className="mt-2 text-2xl font-bold text-navy">{message || detectedName}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {source === "camera" ? "Live camera sign" : "No camera message yet"}
                </p>
                <p className="mt-2 text-sm text-slate-600">Hold progress: {Math.round(recognition.progress * 100)}%</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
                  <div className="h-full bg-brand" style={{ width: `${Math.round(recognition.progress * 100)}%` }} />
                </div>
                <p className="mt-2 text-sm font-semibold text-navy">Confidence: Not shown</p>
              </div>

              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-sm font-semibold text-slate-500">Translated message</p>
                <p className="mt-2 min-h-12 text-lg font-semibold text-navy">{message || "Hold a sign to see the message here."}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="ghost" onClick={copyText} disabled={!message}><Copy size={16} /> Copy</Button>
                  <Button onClick={() => message && speakMessage(message, lang)} disabled={!message}><Volume2 size={16} /> Listen</Button>
                  <Button variant="ghost" onClick={() => { setMessage(""); setSource(""); setCopied(false); }}>Clear</Button>
                </div>
                {copied && <p className="mt-2 text-sm text-mint">Copied.</p>}
                <Button className="mt-3" onClick={() => setConfirming(true)} disabled={!message}>Confirm message</Button>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)]">
            <h2 className="text-lg font-bold text-navy">Quick Actions</h2>
            <div className="mt-3 space-y-2">
              {[
                ["/patient/conversations", "My conversations", "View saved messages", Stethoscope],
                ["/patient/conversations", "View History", "Past translations", History],
                ["/patient/settings", "Settings", "Language & accessibility", Settings],
              ].map(([to, title, body, Icon]) => (
                <Link key={title} to={to} className="flex items-center gap-3 rounded-2xl bg-[#f7fafc] px-3 py-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-brand"><Icon size={18} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy">{title}</span>
                    <span className="block text-sm text-slate-500">{body}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)]">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <HeartHandshake size={18} className="text-mint" />
              Our Mission
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              To break communication barriers in healthcare by empowering deaf and speech-impaired patients to communicate with healthcare professionals.
            </p>
            <Link to="/patient/translator" className="mt-3 inline-block text-sm font-semibold text-brand">Open full translator</Link>
          </section>
        </div>
      </div>

      <section className="grid gap-3 rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)] md:grid-cols-4">
        {[
          ["Clinic signs", "11"],
          ["Languages", "English & Kiswahili"],
          ["Camera", "Stays on this device"],
          ["Saved messages", String(mine.length)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-[#f7fafc] px-4 py-3">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-lg font-bold text-navy">{value}</p>
          </div>
        ))}
      </section>

      {confirming && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-navy/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-5">
            <h2 className="text-xl font-bold text-navy">Confirm this message</h2>
            <p className="mt-2 text-slate-600">Save this live camera message to the demonstration history?</p>
            <p className="mt-3 text-lg font-semibold text-navy">{message}</p>
            <div className="mt-4 flex gap-2">
              <Button onClick={confirmSend}>Confirm and save</Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>Go back</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
