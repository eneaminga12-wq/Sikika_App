import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Camera, Languages, MessageSquare, ShieldCheck } from "lucide-react";
import { Button, Card } from "../components/ui.jsx";
import { useSession } from "../context/SessionContext.jsx";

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
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Kila Ishara Ina Sauti</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-navy md:text-5xl">Every Sign Deserves to Be Heard.</h1>
          <p className="mt-4 text-lg leading-7 text-slate-600">
            SIKIKA empowers deaf and speech-impaired patients to communicate with healthcare professionals through intelligent sign language recognition and accessible voice communication.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={startTo}>
              <Button>Start Translating</Button>
            </Link>
            <a href="#how">
              <Button variant="secondary">Discover SIKIKA</Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500">Competition prototype. Not a diagnostic tool and not for clinical use.</p>
        </div>
        <Card className="bg-mist">
          <p className="text-sm font-semibold text-brand">Consultation flow</p>
          <ol className="mt-4 space-y-3 text-navy">
            <li className="rounded-xl bg-white px-4 py-3">1. The patient holds a clinic hand sign.</li>
            <li className="rounded-xl bg-white px-4 py-3">2. The camera reads the hand on this device.</li>
            <li className="rounded-xl bg-white px-4 py-3">3. The message appears as text and can be spoken.</li>
            <li className="rounded-xl bg-white px-4 py-3">4. The clinician reads it and types a reply.</li>
          </ol>
        </Card>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-bold text-navy">The communication challenge</h2>
            <p className="mt-3 leading-7 text-slate-600">
              In a clinic visit, a deaf or speech-impaired patient may not be able to tell a clinician about pain, medicine, or urgent need. When no interpreter is present, important details can be missed.
            </p>
          </Card>
          <Card>
            <h2 className="text-2xl font-bold text-navy">Our solution</h2>
            <p className="mt-3 leading-7 text-slate-600">
              SIKIKA gives the patient a camera workspace and the clinician a clear written and spoken message. The current prototype reads a small set of clinic hand shapes on the device.
            </p>
          </Card>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold text-navy">How SIKIKA works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {["Sign in with a demo account", "Start the camera", "Hold a clinic sign", "Confirm and share the message"].map((step, index) => (
            <Card key={step}>
              <p className="text-sm font-semibold text-mint">Step {index + 1}</p>
              <p className="mt-2 font-semibold text-navy">{step}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="features" className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-navy">Key features</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              [Camera, "Live camera", "Start and stop the webcam with a clear permission request."],
              [Languages, "On-device signs", "Eleven clinic hand shapes are read in the browser."],
              [MessageSquare, "Text and voice", "Recognised text can be spoken, copied, or typed by hand."],
              [ShieldCheck, "Private by design", "Camera frames stay on the device. Demo records are fictional."],
            ].map(([Icon, title, body]) => (
              <Card key={title}>
                <Icon className="text-brand" />
                <h3 className="mt-3 font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold text-navy">Our impact</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          The aim is practical: help a patient be understood during a healthcare visit in Tanzania and across Africa. This prototype does not claim hospital deployments, user numbers, awards, or accuracy results.
        </p>
        <h2 className="mt-10 text-3xl font-bold text-navy">Vision for inclusive healthcare</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          A healthcare environment where communication disabilities do not prevent anyone from accessing quality healthcare services.
        </p>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          Mission: to break communication barriers in healthcare by empowering deaf and speech-impaired patients to communicate effectively with healthcare professionals through accessible AI technology.
        </p>
      </section>

      <section id="contact" className="bg-navy py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-3 max-w-2xl text-slate-200">
            This competition prototype does not send messages to a clinic. Use the demo login to walk through the patient and clinician screens.
          </p>
          <Link to="/login" className="mt-5 inline-block">
            <Button variant="secondary">Open demo login</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-sm text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:justify-between">
          <p>SIKIKA · Every Sign Has a Voice.</p>
          <p>Prototype only. Not for clinical use. Not full sign-language translation.</p>
        </div>
      </footer>
    </div>
  );
}
