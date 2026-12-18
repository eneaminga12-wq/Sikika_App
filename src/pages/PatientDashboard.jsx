import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Camera,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  Globe,
  Heart,
  Settings,
  ShieldCheck,
  Stethoscope,
  Trash2,
  Volume2,
  Zap,
} from "lucide-react";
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
  const [signName, setSignName] = useState("");
  const [source, setSource] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [emergency, setEmergency] = useState(false);

  const recognition = useRecognition({
    onAccepted: (gestureId) => {
      const copy = gestureCopy(lang, gestureId);
      setMessage(copy.message);
      setSignName(copy.name);
      setSource("camera");
      setEmergency(gestureId === "emergency");
      speakMessage(copy.message, lang);
    },
  });

  const mine = conversations.filter((item) => item.patientId === user.id);
  const online = recognition.cameraState === "on";

  async function copyText() {
    if (!message) return;
    await navigator.clipboard.writeText(message);
    setCopied(true);
  }

  function clearMessage() {
    setMessage("");
    setSignName("");
    setSource("");
    setCopied(false);
    setEmergency(false);
  }

  async function confirmSend() {
    if (!message) return;
    const conversation = await addConversation({ text: message, source });
    setConfirming(false);
    navigate(`/patient/conversations/${conversation.id}`);
  }

  return (
    <div className="space-y-4">
      <section className="relative min-h-[210px] overflow-hidden rounded-[28px] bg-[#e7f3fc] shadow-[0_10px_30px_rgba(23,43,77,0.05)]">
        <img
          src="/images/sikika-welcome-banner.jpg"
          alt=""
          className="photo-fade absolute inset-y-0 right-0 hidden h-full w-[48%] object-cover object-[64%_28%] md:block"
        />
        <div className="absolute inset-y-0 left-0 hidden w-[68%] bg-gradient-to-r from-[#e7f3fc] via-[#e7f3fc] to-transparent md:block" />
        <div className="relative px-6 py-9 md:px-9 md:py-11">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Patient workspace</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-navy">Welcome to SIKIKA</h1>
          <p className="mt-2 text-lg text-slate-600">Your communication companion in healthcare.</p>
          <p className="mt-4 text-lg font-semibold text-brand">Every Sign Has a Voice.</p>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.55fr_0.72fr]">
        <section className="rounded-[28px] bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)] md:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-mist text-brand">
                <Camera size={16} />
              </span>
              AI Sign Language Translator
            </h2>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${online ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${online ? "bg-white" : "bg-slate-400"}`} />
              {online ? "Camera on" : "Camera off"}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#123056]">
                <video ref={recognition.videoRef} className="h-full w-full object-cover" playsInline muted autoPlay />
                <canvas ref={recognition.canvasRef} className="absolute inset-0 h-full w-full object-cover" />
                <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-sky-300" />
                <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-sky-300" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-sky-300" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-sky-300" />
                {online && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-bold text-red-600">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    LIVE
                  </span>
                )}
                {!online && (
                  <div className="absolute inset-0 grid place-items-center text-sm text-white">Camera is off</div>
                )}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button onClick={recognition.startCamera} disabled={online || recognition.modelState !== "ready"}>
                  <Camera size={16} /> Start camera
                </Button>
                <button
                  type="button"
                  onClick={recognition.stopCamera}
                  disabled={!online}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Stop camera
                </button>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <span className="h-2 w-2 rounded-full bg-brand" />
                Show your hand clearly to the camera
              </p>
              {recognition.error && <div className="mt-2"><Notice tone="warn">{recognition.error}</Notice></div>}
              {emergency && (
                <div className="mt-2">
                  <Notice tone="warn">Emergency alert is on this screen only. SIKIKA does not call anyone.</Notice>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl bg-[#f7fafc] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                  <Globe size={15} className="text-brand" />
                  Recognition Result
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${message ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"}`}>
                    <Check size={16} />
                  </span>
                  <div>
                    <p className="text-2xl font-bold text-navy">{signName || "Waiting for a sign"}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {message ? "Live camera sign" : "Hold one healthcare sign for about one second"}
                    </p>
                  </div>
                </div>
                {online && (
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round(recognition.progress * 100)}%` }} />
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                  <Volume2 size={15} className="text-brand" />
                  Message
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <p className="min-h-12 flex-1 text-lg font-semibold text-navy">
                    {message || "Your message will appear here."}
                  </p>
                  <button
                    type="button"
                    aria-label="Listen"
                    disabled={!message}
                    onClick={() => message && speakMessage(message, lang)}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white disabled:opacity-40"
                  >
                    <Volume2 size={18} />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="ghost" onClick={copyText} disabled={!message}><Copy size={16} /> Copy</Button>
                  <Button variant="ghost" onClick={() => message && speakMessage(message, lang)} disabled={!message}><Volume2 size={16} /> Listen</Button>
                  <Button variant="ghost" onClick={clearMessage}><Trash2 size={16} /> Clear</Button>
                </div>
                {copied && <p className="mt-2 text-sm text-mint">Copied.</p>}
                <Button className="mt-3" onClick={() => setConfirming(true)} disabled={!message}>Confirm message</Button>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-[28px] bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)]">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Zap size={18} className="text-amber-400" />
              Quick Actions
            </h2>
            <div className="mt-3 space-y-2">
              {[
                ["/patient/conversations", "My conversations", "Saved messages", Stethoscope],
                ["/patient/help", "Healthcare signs", "How to hold each sign", Clock3],
                ["/patient/settings", "Settings", "Language and accessibility", Settings],
              ].map(([to, title, body, Icon]) => (
                <Link key={title} to={to} className="flex items-center gap-3 rounded-2xl bg-[#f7fafc] px-3 py-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand shadow-sm"><Icon size={18} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy">{title}</span>
                    <span className="block text-sm text-slate-500">{body}</span>
                  </span>
                  <ChevronRight size={16} className="text-slate-400" />
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] bg-[#eef8f1] p-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Heart size={18} className="text-mint" />
                Our Mission
              </h2>
              <span aria-hidden="true" className="text-lg">🇹🇿</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Help patients and healthcare professionals understand each other when someone comes for healthcare.
            </p>
          </section>
        </div>
      </div>

      <section className="grid gap-3 rounded-[28px] bg-white p-4 shadow-[0_10px_30px_rgba(23,43,77,0.06)] sm:grid-cols-2 xl:grid-cols-4">
        {[
          [Stethoscope, "Healthcare signs", "11", "text-brand"],
          [Globe, "Languages", "English & Kiswahili", "text-mint"],
          [Camera, "Camera", "On this device", "text-brand"],
          [ShieldCheck, "Saved messages", String(mine.length), "text-brand"],
        ].map(([Icon, label, value, tone]) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl px-2 py-2">
            <span className={`grid h-11 w-11 place-items-center rounded-full bg-[#f7fafc] ${tone}`}>
              <Icon size={18} />
            </span>
            <span>
              <span className="block text-sm text-slate-500">{label}</span>
              <span className="block text-lg font-bold text-navy">{value}</span>
            </span>
          </div>
        ))}
      </section>

      {confirming && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-navy/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-5">
            <h2 className="text-xl font-bold text-navy">Confirm this message</h2>
            <p className="mt-2 text-slate-600">Save this message so a healthcare professional can read and reply?</p>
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
