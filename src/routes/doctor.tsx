import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Megaphone, SkipForward, Undo2, Users, Coffee, Stethoscope, FileText } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Panel, StatCard, Avatar, EmptyState, QueueProgress, StatusBadge } from "@/components/ui-kit";
import { Button } from "@/components/ui/button";
import { doctors } from "@/lib/mock-data";
import { useQueue } from "@/lib/queue-store";

export const Route = createFileRoute("/doctor")({
  head: () => ({
    meta: [
      { title: "Doctor Console — QueCare" },
      { name: "description", content: "Call patients, run consultations and manage your queue." },
      { property: "og:title", content: "Doctor Console — QueCare" },
      { property: "og:description", content: "A calm, focused consultation queue for doctors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DoctorDashboard,
});

const doctor = doctors[0]!;
const pastNotes = [
  { date: "12 Oct 2026", note: "Viral fever. Paracetamol 650mg, rest 3 days." },
  { date: "04 Jun 2026", note: "Annual checkup. Vitals normal, advised vitamin D." },
];

function DoctorDashboard() {
  const { patients, setStatus, log } = useQueue();
  const mine = patients.filter((p) => p.doctorId === doctor.id);
  const current = mine.find((p) => p.status === "consulting");
  const waiting = mine.filter((p) => p.status === "waiting");
  const skipped = mine.filter((p) => p.status === "skipped");
  const done = mine.filter((p) => p.status === "completed").length;

  // Consultation timer (resets when a new patient is called)
  const [secs, setSecs] = useState(0);
  useEffect(() => { setSecs(0); const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [current?.id]);

  const callNext = () => {
    if (current) { setStatus(current.id, "completed"); }
    const next = waiting[0];
    if (!next) { toast("Queue is empty", { description: "No more patients waiting." }); return; }
    setStatus(next.id, "consulting");
    log(`Token ${next.token} called to ${doctor.room}`);
    toast.success(`Now calling ${next.token}`, { description: `${next.name} — please proceed to ${doctor.room}` });
  };
  const complete = () => { if (!current) return; setStatus(current.id, "completed"); log(`Token ${current.token} consultation completed`); toast.success("Consultation marked complete"); };
  const skip = () => { if (!current) return; setStatus(current.id, "skipped"); log(`Token ${current.token} skipped`); toast(`${current.token} skipped`, { description: "You can recall them anytime." }); };
  const recall = (id: string, token: string) => { if (current) setStatus(current.id, "waiting"); setStatus(id, "consulting"); toast.success(`Recalled ${token}`); };

  const pct = Math.min(100, (secs / (doctor.avgMinutes * 60)) * 100);
  const mm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <DashboardLayout role="doctor" title={doctor.name} subtitle={`${doctor.department} · ${doctor.room}`}
      actions={<Button variant="outline" className="hidden rounded-xl sm:inline-flex" onClick={() => toast("Break started (demo)", { description: "Patients will see a short delay notice." })}><Coffee className="h-4 w-4" />Take a break</Button>}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Seen today" value={done} icon={CheckCircle2} tone="success" />
        <StatCard label="Waiting" value={waiting.length} icon={Users} />
        <StatCard label="Skipped" value={skipped.length} icon={SkipForward} tone="warning" />
        <StatCard label="Avg consult" value={`${doctor.avgMinutes}m`} icon={Clock} tone="teal" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-3xl border bg-card p-6 shadow-soft md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-medium text-muted-foreground">Currently consulting</p>
              <Button size="lg" className="rounded-xl bg-gradient-brand shadow-soft" onClick={callNext}>Call Next Patient <ArrowRight className="h-4 w-4" /></Button>
            </div>
            {current ? (
              <>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <span className="rounded-2xl bg-gradient-soft px-5 py-3 font-display text-4xl font-extrabold text-primary">{current.token}</span>
                  <div className="flex-1"><p className="font-display text-2xl font-bold">{current.name}</p><p className="text-muted-foreground">{current.age} yrs · {current.phone}</p></div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">Reason</p><p className="text-sm font-medium">{current.reason}</p></div>
                  <div className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">Checked in</p><p className="text-sm font-medium">{current.requestedAt}</p></div>
                  <div className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">Vitals (mock)</p><p className="text-sm font-medium">BP 124/82 · 98.6°F</p></div>
                </div>
                <div className="mt-6"><div className="mb-2 flex justify-between text-sm"><span className="text-muted-foreground">Consultation progress</span><span className="font-medium">{mm} / {doctor.avgMinutes}:00</span></div><QueueProgress value={pct} /></div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => toast(`Announcing ${current.token} (demo)`, { description: "Display board & audio call simulated." })}><Megaphone className="h-4 w-4" />Call patient</Button>
                  <Button variant="outline" onClick={skip}><SkipForward className="h-4 w-4" />Skip</Button>
                  <Button className="ml-auto" onClick={complete}><CheckCircle2 className="h-4 w-4" />Mark complete</Button>
                </div>
              </>
            ) : (
              <div className="mt-6"><EmptyState icon={Stethoscope} title="No patient in consultation" text="Press “Call Next Patient” to bring in the next token." /></div>
            )}
          </section>

          <Panel title="Patient history" action={<FileText className="h-4 w-4 text-muted-foreground" />}>
            {current ? <div className="space-y-3">{pastNotes.map((n) => <div key={n.date} className="rounded-xl border p-3"><p className="text-xs text-muted-foreground">{n.date}</p><p className="text-sm">{n.note}</p></div>)}</div>
              : <p className="text-sm text-muted-foreground">History appears when a patient is in consultation.</p>}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Waiting queue" action={<span className="text-xs text-muted-foreground">{waiting.length} patients</span>}>
            {waiting.length === 0 ? <EmptyState icon={Users} title="Queue is clear" text="Nice work — no one is waiting." /> : (
              <ol className="space-y-2">{waiting.map((p, i) => (
                <li key={p.id} className="flex items-center gap-3 rounded-xl border p-3">
                  <span className="w-12 font-display font-bold text-primary">{p.token}</span>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="text-xs text-muted-foreground">~{(i + 1) * doctor.avgMinutes} min</p></div>
                  {i === 0 && <span className="rounded-full bg-teal/12 px-2 py-0.5 text-xs text-teal">Next</span>}
                </li>))}</ol>)}
          </Panel>
          <Panel title="Skipped">
            {skipped.length === 0 ? <p className="text-sm text-muted-foreground">No skipped patients.</p> : (
              <ul className="space-y-2">{skipped.map((p) => (
                <li key={p.id} className="flex items-center gap-3"><Avatar name={p.name} className="h-8 w-8 text-xs" /><div className="flex-1"><p className="text-sm font-medium">{p.token}</p><StatusBadge status={p.status} /></div>
                  <Button size="sm" variant="outline" onClick={() => recall(p.id, p.token)}><Undo2 className="h-4 w-4" />Recall</Button></li>))}</ul>)}
          </Panel>
        </div>
      </div>
    </DashboardLayout>
  );
}
