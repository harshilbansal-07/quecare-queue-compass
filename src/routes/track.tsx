import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, Loader2, Stethoscope, Clock, Users, Radio } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Panel, QueueProgress, StatusBadge, EmptyState } from "@/components/ui-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { doctorById, type QueuePatient } from "@/lib/mock-data";
import { useQueue } from "@/lib/queue-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Your Token — QueCare" },
      { name: "description", content: "Enter your token number to see your live queue position and wait time." },
      { property: "og:title", content: "Track Your Token — QueCare" },
      { property: "og:description", content: "Check your hospital queue position from anywhere." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Track,
});

function Track() {
  const { patients } = useQueue();
  const [value, setValue] = useState("A-019");
  const [loading, setLoading] = useState(false);
  const [found, setFound] = useState<QueuePatient | null | undefined>(undefined);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const p = patients.find((x) => x.token.toLowerCase() === value.trim().toLowerCase());
      setFound(p ?? null); setLoading(false);
      if (!p) toast.error("Token not found");
    }, 600);
  };

  const p = found ? patients.find((x) => x.id === found.id) ?? found : found;
  const doctor = p ? doctorById(p.doctorId) : null;
  const queue = p ? patients.filter((x) => x.doctorId === p.doctorId && ["completed", "consulting", "waiting"].includes(x.status)) : [];
  const serving = queue.find((x) => x.status === "consulting");
  const waitingList = queue.filter((x) => x.status === "waiting");
  const ahead = p && p.status === "waiting" ? waitingList.findIndex((x) => x.id === p.id) + (serving ? 1 : 0) : 0;
  const idx = p ? queue.findIndex((x) => x.id === p.id) : 0;
  const progress = queue.length ? ((queue.length - ahead) / queue.length) * 100 : 0;

  return (
    <DashboardLayout role="patient" title="Track your token" subtitle="Live queue position (demo data — not real-time)">
      <Panel>
        <form onSubmit={search} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter token, e.g. A-019" className="h-11 pl-9 text-base uppercase" /></div>
          <Button className="h-11 rounded-xl px-6" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}Track</Button>
        </form>
        <p className="mt-2 text-xs text-muted-foreground">Try: A-019, C-016, P-017, O-022</p>
      </Panel>

      <div className="mt-6">
        {found === undefined && <Panel><EmptyState icon={Radio} title="Enter a token to begin" text="Your queue status, wait time and timeline will appear here." /></Panel>}
        {found === null && <Panel><EmptyState icon={Search} title="We couldn't find that token" text="Check the number on your slip or ask reception." /></Panel>}
        {p && doctor && (
          <div className="grid gap-6 lg:grid-cols-3">
            <section className="rounded-3xl bg-gradient-brand p-6 text-primary-foreground shadow-soft lg:col-span-2 md:p-8">
              <div className="flex items-start justify-between"><div><p className="text-sm opacity-80">Token</p><p className="font-display text-6xl font-extrabold">{p.token}</p></div><span className="rounded-full bg-card px-3 py-1"><StatusBadge status={p.status} /></span></div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[[Radio, "Now serving", serving?.token ?? "—"], [Users, "Ahead", ahead], [Clock, "Est. wait", `~${ahead * doctor.avgMinutes} min`]].map(([I, l, v]) => {
                  const Icon = I as typeof Radio; return <div key={l as string} className="rounded-2xl bg-primary-foreground/15 p-3"><Icon className="h-4 w-4 opacity-80" /><p className="mt-1 text-xs opacity-80">{l as string}</p><p className="font-display text-xl font-bold">{v as string}</p></div>; })}
              </div>
              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-primary-foreground/20"><div className="h-full rounded-full bg-primary-foreground transition-all" style={{ width: `${progress}%` }} /></div>
              <p className="mt-4 flex items-center gap-2 text-sm"><Stethoscope className="h-4 w-4" />{doctor.name} · {doctor.department} · {doctor.room}</p>
            </section>
            <Panel title="Queue timeline">
              <ol className="relative space-y-3 border-l-2 border-muted pl-5">
                {queue.map((x, i) => (
                  <li key={x.id} className="relative">
                    <span className={cn("absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-card",
                      x.status === "completed" ? "bg-success" : x.status === "consulting" ? "bg-teal ring-4 ring-teal/20" : x.id === p.id ? "bg-primary ring-4 ring-primary/20" : "bg-muted-foreground/30")} />
                    <div className={cn("flex items-center justify-between rounded-lg px-2 py-1", x.id === p.id && "bg-primary/5")}>
                      <span className={cn("font-display font-semibold", i < idx && "text-muted-foreground")}>{x.token}{x.id === p.id && " (you)"}</span>
                      <span className="text-xs capitalize text-muted-foreground">{x.status}</span>
                    </div>
                  </li>))}
              </ol>
              <div className="mt-4"><QueueProgress value={progress} /></div>
            </Panel>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
