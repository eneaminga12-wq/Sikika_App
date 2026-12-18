import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Camera, Languages, MessageSquare, ShieldCheck } from "lucide-react";
import { Button, Card } from "../components/ui.jsx";
import { useSession } from "../context/SessionContext.jsx";
import { signDiagram } from "../diagrams.js";

const faqs = [
  ["Is this full sign-language translation?", "No. The camera reads 11 clinic hand shapes. It is not Tanzanian or Kenyan Sign Language translation."],
  ["Does the emergency sign call anyone?", "No. Two open palms show an on-screen alert only."],
  ["Why is there no confidence score?", "A trained sign-language model is not connected. Confidence is shown only when a real prediction returns one."],
  ["How can a judge try it?", "Use the demo login, start the camera, and hold one clinic sign. Sample messages are labelled demonstration mode."],
];

export default function Landing() {
  const location = useLocation();
  const { user } = useSession();
  const startTo = user?.role === "patient" ? "/patient/translator" : user?.role === "clinician" ? "/clinician" : "/login";

  useEffect(() => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash]);

  return (
    <div>
      <section className="bg-gradient-to-r from-[#d7ebfb] via-[#eaf4fc] to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Kila Ishara Ina Sauti</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-navy md:text-6xl">Every Sign Deserves to Be Heard.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            SIKIKA empowers deaf and speech-impaired patients to communicate with healthcare professionals through intelligent sign language recognition and accessible voice communication.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={startTo}>
              <Button>Start Translating</Button>
            </Link>
            <a href="#how">
              <Button variant="secondary">Discover SIKIKA</Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500">Not a diagnostic tool and not for clinical use.</p>
        </div>

        <Card className="overflow-hidden p-0">
          <div className="bg-navy px-5 py-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-100">Translator workspace</p>
            <p className="mt-1 text-lg font-semibold">A clinic message, ready to confirm</p>
          </div>
          <div className="space-y-4 p-5">
            <div className="rounded-2xl bg-mist p-4">
              <div className="flex items-center gap-3">
                <span dangerouslySetInnerHTML={{ __html: signDiagram("help") }} />
                <div>
                  <p className="text-sm font-semibold text-brand">Example clinic sign</p>
                  <p className="text-sm text-slate-600">Open palm, held toward the camera</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-paper px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-mint">Illustration, not a live result</p>
              <p className="mt-2 text-2xl font-bold text-navy">I need help.</p>
              <p className="mt-1 text-sm text-slate-600">The patient reviews the text, then confirms before it is saved.</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-navy">
              <span className="rounded-full bg-mist px-2 py-2">Camera</span>
              <span className="rounded-full bg-mist px-2 py-2">Text</span>
              <span className="rounded-full bg-mist px-2 py-2">Speech</span>
            </div>
          </div>
        </Card>
      </div>
      </section>

      <section className="bg-white/70 py-14">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2">
          <Card>
            <p className="text-sm font-semibold text-brand">The patient signs</p>
            <h2 className="mt-2 text-2xl font-bold text-navy">The communication challenge</h2>
            <p className="mt-3 leading-7 text-slate-600">
              In a clinic visit, a deaf or speech-impaired patient may not be able to tell a clinician about pain, medicine, or urgent need. When no interpreter is present, important details can be missed.
            </p>
          </Card>
          <Card>
            <p className="text-sm font-semibold text-mint">The clinician replies</p>
            <h2 className="mt-2 text-2xl font-bold text-navy">Our solution</h2>
            <p className="mt-3 leading-7 text-slate-600">
              SIKIKA gives the patient a camera workspace and the clinician a clear written message that can also be spoken. The clinician types a reply. The reply is shown as text and speech.
            </p>
          </Card>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold tracking-tight text-navy">How SIKIKA works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Sign in with a demo account", "Start the camera", "Hold a clinic sign", "Confirm and share the message"].map((step, index) => (
            <Card key={step}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-sm font-bold text-brand">{index + 1}</span>
              <p className="mt-4 font-semibold text-navy">{step}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="features" className="bg-white/70 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-navy">Key features</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              [Camera, "Live camera", "Start and stop the webcam with a clear permission request."],
              [Languages, "On-device signs", "Eleven clinic hand shapes are read in the browser."],
              [MessageSquare, "Text and voice", "Recognised text can be spoken, copied, or typed by hand."],
              [ShieldCheck, "Private by design", "Camera frames stay on the device. Demo records are fictional."],
            ].map(([Icon, title, body]) => (
              <Card key={title}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mist text-brand">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold tracking-tight text-navy">Our impact</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          The aim is practical: help a patient be understood during a healthcare visit in Tanzania and across Africa.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-bold text-navy">Vision for inclusive healthcare</h2>
            <p className="mt-3 leading-7 text-slate-600">
              A healthcare environment where communication disabilities do not prevent anyone from accessing quality healthcare services.
            </p>
          </Card>
          <Card>
            <h2 className="text-2xl font-bold text-navy">Mission</h2>
            <p className="mt-3 leading-7 text-slate-600">
              To break communication barriers in healthcare by empowering deaf and speech-impaired patients to communicate effectively with healthcare professionals through accessible AI technology.
            </p>
          </Card>
        </div>
      </section>

      <section className="bg-white/70 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-navy">Questions judges usually ask</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <Card key={question}>
                <h3 className="font-semibold text-navy">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-3 max-w-2xl text-slate-200">
            Use the demo login to open the patient and clinician screens. Messages stay in this browser.
          </p>
          <Link to="/login" className="mt-5 inline-block">
            <Button variant="secondary">Open demo login</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-sm text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:justify-between">
          <p>SIKIKA · Every Sign Has a Voice.</p>
          <p>Not for clinical use. Not full sign-language translation.</p>
        </div>
      </footer>
    </div>
  );
}
