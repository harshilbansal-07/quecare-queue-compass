import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, BellRing, CheckCircle2, Info, CheckCheck, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Panel } from "@/components/ui-kit";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useQueue } from "@/lib/queue-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — QueCare" },
      { name: "description", content: "Queue alerts, token confirmations and doctor updates." },
      { property: "og:title", content: "Notifications — QueCare" },
      { property: "og:description", content: "Stay updated on your hospital queue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Notifications,
});

const icons = { info: Info, success: CheckCircle2, warning: BellRing, alert: AlertTriangle };
const tones = { info: "bg-primary/10 text-primary", success: "bg-success/12 text-success", warning: "bg-warning/15 text-warning-foreground", alert: "bg-destructive/10 text-destructive" };

function Notifications() {
  const { notices, markAllRead } = useQueue();
  return (
    <DashboardLayout role="patient" title="Notifications" subtitle={`${notices.filter((n) => !n.read).length} unread`}
      actions={<Button variant="outline" className="rounded-xl" onClick={() => { markAllRead(); toast.success("All caught up"); }}><CheckCheck className="h-4 w-4" /><span className="hidden sm:inline">Mark all read</span></Button>}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Recent">
          <ul className="space-y-2">{notices.map((n) => { const I = icons[n.kind]; return (
            <li key={n.id} className={cn("flex gap-4 rounded-xl p-4", !n.read ? "bg-primary/5" : "hover:bg-muted/60")}>
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", tones[n.kind])}><I className="h-5 w-5" /></span>
              <div className="flex-1"><div className="flex items-center gap-2"><p className="font-medium">{n.title}</p>{!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}</div><p className="text-sm text-muted-foreground">{n.body}</p></div>
              <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
            </li>); })}</ul>
        </Panel>
        <Panel title="Alert preferences">
          {[["5 patients ahead", true], ["3 patients ahead", true], ["Turn approaching", true], ["Doctor delays", true]].map(([l, d]) => (
            <div key={l as string} className="flex items-center justify-between py-2.5 text-sm"><span>{l as string}</span><Switch defaultChecked={d as boolean} onCheckedChange={(v) => toast(`${l} alerts ${v ? "on" : "off"}`)} /></div>))}
          <div className="mt-4 flex gap-3 rounded-xl bg-gradient-soft p-4 text-sm"><MessageCircle className="h-5 w-5 shrink-0 text-teal" /><p className="text-muted-foreground">SMS & WhatsApp alerts are coming soon. This demo shows in-app notifications only.</p></div>
        </Panel>
      </div>
    </DashboardLayout>
  );
}
