import { Link } from "react-router-dom";
import { Button } from "../components/ui.jsx";
import { useSession } from "../context/SessionContext.jsx";

export default function Landing() {
  const { user } = useSession();
  const startTo = user?.role === "patient" ? "/patient" : user?.role === "clinician" ? "/clinician" : "/login";

  return (
    <div>
      <section className="bg-gradient-to-r from-[#d7ebfb] via-[#eaf4fc] to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Kila Ishara Ina Sauti</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-navy md:text-5xl">Every Sign Has a Voice.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              SIKIKA helps a deaf or speech-impaired patient show a healthcare sign, see the message, and share it with a healthcare professional.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={startTo}>
                <Button>Open SIKIKA</Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary">Login</Button>
              </Link>
            </div>
          </div>
          <img
            src="/images/sikika-welcome-banner.jpg"
            alt="A patient shows an open-palm sign while a healthcare professional listens."
            className="h-72 w-full rounded-[28px] object-cover object-right shadow-[0_16px_40px_rgba(23,43,77,0.12)] md:h-80"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        {[
          ["1", "Sign in", "Open the patient or healthcare professional screen."],
          ["2", "Start the camera", "Hold one healthcare sign for about one second."],
          ["3", "Confirm the message", "A healthcare professional can read it and reply."],
        ].map(([step, title, body]) => (
          <article key={step} className="rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(23,43,77,0.06)]">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mist text-sm font-bold text-brand">{step}</span>
            <h2 className="mt-4 text-xl font-bold text-navy">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
