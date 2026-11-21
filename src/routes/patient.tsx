import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Clock, Plus, Users, Hash, Stethoscope, XCircle, History, Ticket } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Panel, StatCard, QueueProgress, Avatar, EmptyState } from "@/components/ui-kit";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { demoPatient, doctorById, doctors, visitHistory } from "@/lib/mock-data";
import { useQueue } from "@/lib/queue-store";

export const Route = createFileRoute("/patient")({
  head: () => ({
    meta: [
      { title: "My Queue — QueCare" },
      { name: "description", content: "Your token, queue position and estimated wait time." },
      { property: "og:title", content: "Patient Dashboard — QueCare" },
      { property: "og:description", content: "Track your hospital token and wait time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PatientDashboard,
});

function PatientDashboard() {
  const { notices, addPatient, log } = useQueue();
  const [hasToken, setHasToken] = useState(true);
  const [pending, setPending] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [doctorId, setDoctorId] = useState("d2");
  const [reason, setReason] = useState("");

  const doctor = doctorById(demoPatient.doctorId);
  const ahead = 5;
  const wait = ahead * doctor.avgMinutes;

  const book = () => {
    const p = addPatient({ name: demoPatient.name, age: demoPatient.age, phone: demoPatient.phone, doctorId, reason: reason || "Consultation" }, false);
    setPending(doctorById(doctorId).name);
    setOpen(false);
    setReason("");
    toast.success("Token request sent", { description: `Reception will confirm shortly. Ref ${p.token}` });
  };

  return (
    <DashboardLayout role="patient" title={`Good morning, ${demoPatient.name.split(" ")[0]} 👋`} subtitle="Here's your visit for today"
      actions={<Button className="rounded-xl" onClick={() => setOpen(true)}><Plus className="h-4 w-4" /><span className="hidden sm:inline">Book a Token</span></Button>}>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {hasToken ? (
            <section className="overflow-hidden rounded-3xl bg-gradient-brand p-6 text-primary-foreground shadow-soft md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm opacity-80">Today's token</p>
                  <p className="font-display text-6xl font-extrabold tracking-tight">{demoPatient.token}</p>
                </div>
                <span className="rounded-full bg-primary-foreground/20 px-3 py-1 text-sm font-medium">● Waiting</span>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[["Now serving", demoPatient.serving], ["Ahead of you", ahead], ["Est. wait", `~${wait} min`]].map(([l, v]) => (
                  <div key={l} className="rounded-2xl bg-primary-foreground/15 p-3 backdrop-blur"><p className="text-xs opacity-80">{l}</p><p className="font-display text-xl font-bold md:text-2xl">{v}</p></div>
                ))}
              </div>
              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-primary-foreground/20"><div className="h-full w-[60%] rounded-full bg-primary-foreground" /></div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4" />{doctor.name} · {doctor.department} · {doctor.room}</span>
                <Button size="sm" variant="secondary" className="rounded-lg" asChild><Link to="/track">Live tracking</Link></Button>
              </div>
            </section>
          ) : (
            <Panel><EmptyState icon={Ticket} title="No active token" text="Book a token to join a doctor's queue and track it here." /></Panel>
          )}

          {pending && (
            <Panel title="Pending request" action={<Button size="sm" variant="ghost" className="text-destructive" onClick={() => { setPending(null); log(`${demoPatient.name} cancelled a token request`); toast("Request cancelled"); }}><XCircle className="h-4 w-4" />Cancel Request</Button>}>
              <p className="text-sm text-muted-foreground">Waiting for reception to confirm your token with <span className="font-medium text-foreground">{pending}</span>.</p>
              <div className="mt-3"><QueueProgress value={30} /></div>
            </Panel>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Position" value={`#${ahead + 1}`} icon={Hash} />
            <StatCard label="Avg consult" value={`${doctor.avgMinutes}m`} icon={Clock} tone="teal" />
            <StatCard label="In queue today" value="28" icon={Users} tone="success" />
          </div>

          <Panel title="Recent visits" action={<History className="h-4 w-4 text-muted-foreground" />}>
            <div className="divide-y">
              {visitHistory.map((v) => (
                <div key={v.date} className="flex items-start gap-3 py-3">
                  <Avatar name={v.doctor} className="h-9 w-9 text-xs" />
                  <div className="min-w-0 flex-1"><p className="text-sm font-medium">{v.doctor} <span className="text-muted-foreground">· {v.department}</span></p><p className="text-sm text-muted-foreground">{v.note}</p></div>
                  <span className="shrink-0 text-xs text-muted-foreground">{v.date}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <div className="flex items-center gap-3"><Avatar name={demoPatient.name} className="h-12 w-12" /><div><p className="font-semibold">{demoPatient.name}</p><p className="text-sm text-muted-foreground">{demoPatient.phone}</p></div></div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">Age</p><p className="font-semibold">{demoPatient.age}</p></div>
              <div className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">Blood group</p><p className="font-semibold">{demoPatient.bloodGroup}</p></div>
            </div>
            {hasToken && <Button variant="outline" className="mt-4 w-full rounded-xl text-destructive" onClick={() => { setHasToken(false); toast("Token A-024 cancelled (demo)"); }}>Cancel today's token</Button>}
          </Panel>

          <Panel title="Upcoming visit">
            <div className="flex gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal/12 text-teal"><CalendarClock className="h-5 w-5" /></span>
              <div><p className="font-medium">Follow-up · Cardiology</p><p className="text-sm text-muted-foreground">Dr. Rohan Mehta · 28 Nov, 11:30 AM</p></div></div>
          </Panel>

          <Panel title="Notifications" action={<Link to="/notifications" className="text-sm text-primary">View all</Link>}>
            <ol className="relative space-y-4 border-l pl-5">
              {notices.slice(0, 4).map((n) => (
                <li key={n.id} className="relative">
                  <span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full border-2 border-card bg-primary" />
                  <p className="text-sm font-medium">{n.title}</p><p className="text-xs text-muted-foreground">{n.time}</p>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Book a token</DialogTitle><DialogDescription>Your request goes to reception for confirmation.</DialogDescription></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Doctor</Label>
              <div className="grid gap-2">{doctors.map((d) => (
                <button key={d.id} onClick={() => setDoctorId(d.id)} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${doctorId === d.id ? "border-primary bg-primary/5" : "hover:bg-muted"}`}>
                  <Avatar name={d.name} className="h-9 w-9 text-xs" /><div><p className="text-sm font-medium">{d.name}</p><p className="text-xs text-muted-foreground">{d.department}</p></div>
                </button>))}</div>
            </div>
            <div className="space-y-2"><Label htmlFor="reason">Reason for visit</Label><Input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Fever since 2 days" /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Close</Button><Button onClick={book}>Request token</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
