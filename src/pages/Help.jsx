import { SIGN_IDS, gestureCopy } from "../i18n.js";
import { signDiagram } from "../diagrams.js";
import { useSession } from "../context/SessionContext.jsx";
import { Card, Notice } from "../components/ui.jsx";

export default function Help() {
  const { settings } = useSession();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-navy">Help and support</h1>
      <Notice tone="warn">
        Hold each sign steady for about one second, facing the camera. An urgent alert uses both open palms and stays on this screen. SIKIKA reads healthcare signs. It does not replace a sign-language interpreter.
      </Notice>
      <div className="grid gap-3 md:grid-cols-2">
        {SIGN_IDS.map((id) => {
          const sign = gestureCopy(settings.lang, id);
          return (
            <Card key={id} className="flex gap-3">
              <span dangerouslySetInnerHTML={{ __html: signDiagram(id) }} />
              <div>
                <h2 className="font-semibold text-navy">{sign.name}</h2>
                <p className="text-sm text-slate-600">{sign.message}</p>
                <p className="mt-1 text-sm text-slate-600">{sign.how}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
