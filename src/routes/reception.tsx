import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Users, Hourglass, Stethoscope, CheckCircle2, Search, UserPlus, Check, X, Inbox, Activity as ActivityIcon } from "lucide-react";
import { toast } from "sonner";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Panel, StatCard, StatusBadge, EmptyState, Avatar } from "@/components/ui-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { doctors, doctorById, type PatientStatus } from "@/lib/mock-data";
import { useQueue } from "@/lib/queue-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reception")({
  head: () => ({
    meta: [
      { title: "Reception — QueCare" },
      { name: "description", content: "Manage today's patients, token requests and queues." },
      { property: "og:title", content: "Reception Dashboard — QueCare" },
      { property: "og:description", content: "Front-desk queue management for hospitals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reception,
});

const filters: ("all" | PatientStatus)[] = ["all", "waiting", "consulting", "completed", "skipped", "cancelled"];
const hourly = [{ h: "8am", n: 4 }, { h: "9am", n: 11 }, { h: "10am", n: 16 }, { h: "11am", n: 13 }, { h: "12pm", n: 8 }, { h: "1pm", n: 5 }];

function Reception() {
  const { patients, setStatus, addPatient, activity, log } = useQueue();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const count = (s: PatientStatus) => patients.filter((p) => p.status === s).length;
  const pending = patients.filter((p) => p.status === "pending");
  const rows = useMemo(() => patients.filter((p) => p.status !== "pending")
    .filter((p) => filter === "all" || p.status === filter)
    .filter((p) => `${p.name} ${p.token} ${p.phone}`.toLowerCase().includes(q.toLowerCase())), [patients, q, filter]);

  const approve = (id: string, name: string, token: string) => { setStatus(id, "waiting"); log(`Token ${token} confirmed for ${name}`); toast.success(`Token ${token} confirmed`, { description: `${name} added to the queue. (Demo — no SMS sent)` }); };
  const cancel = (id: string, token: string) => { setStatus(id, "cancelled"); log(`Token ${token} cancelled`); toast(`Token ${token} cancelled`); };

  return (
    <DashboardLayout role="receptionist" title="Reception desk" subtitle="City Care Hospital · Saturday, 21 Nov"
      actions={<Button className="rounded-xl" onClick={() => setOpen(true)}><UserPlus className="h-4 w-4" /><span className="hidden sm:inline">Register patient</span></Button>}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {loading ? [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-[118px] rounded-2xl" />) : <>
          <StatCard label="Total today" value={patients.length} icon={Users} hint="+12% vs last Sat" />
          <StatCard label="Waiting" value={count("waiting")} icon={Hourglass} tone="warning" />
          <StatCard label="Consulting" value={count("consulting")} icon={Stethoscope} tone="teal" />
          <StatCard label="Completed" value={count("completed")} icon={CheckCircle2} tone="success" />
        </>}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel className="xl:col-span-2" title="Patients">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, token or phone" className="pl-9" /></div>
            <div className="flex flex-wrap gap-1">{filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-3 py-1.5 text-xs font-medium capitalize", filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground")}>{f}</button>))}</div>
          </div>
          <div className="mt-4 overflow-x-auto">
            {rows.length === 0 ? <EmptyState icon={Search} title="No patients found" text="Try a different search or filter." /> : (
              <table className="w-full min-w-[640px] text-sm">
                <thead><tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2">Token</th><th>Patient</th><th>Phone</th><th>Doctor</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
                <tbody>{rows.map((p) => { const d = doctorById(p.doctorId); return (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 font-display font-bold text-primary">{p.token}</td>
                    <td><p className="font-medium">{p.name}</p><p className="text-xs text-muted-foreground">{p.age} yrs · {p.reason}</p></td>
                    <td className="text-muted-foreground">{p.phone}</td>
                    <td><p>{d.name}</p><p className="text-xs text-muted-foreground">{d.department}</p></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td className="text-right">
                      {p.status === "waiting" && <Button size="sm" variant="ghost" className="text-destructive" onClick={() => cancel(p.id, p.token)}>Cancel</Button>}
                      {p.status === "skipped" && <Button size="sm" variant="ghost" onClick={() => { setStatus(p.id, "waiting"); toast(`${p.token} re-queued`); }}>Re-queue</Button>}
                    </td>
                  </tr>); })}</tbody>
              </table>)}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel title="Pending requests" action={<span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning-foreground">{pending.length}</span>}>
            {pending.length === 0 ? <EmptyState icon={Inbox} title="All caught up" text="New token requests from patients will appear here." /> : (
              <div className="space-y-3">{pending.map((p) => (
                <div key={p.id} className="rounded-xl border p-3">
                  <div className="flex items-center gap-3"><Avatar name={p.name} className="h-9 w-9 text-xs" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="truncate text-xs text-muted-foreground">{doctorById(p.doctorId).department} · {p.requestedAt}</p></div></div>
                  <div className="mt-3 flex gap-2"><Button size="sm" className="flex-1" onClick={() => approve(p.id, p.name, p.token)}><Check className="h-4 w-4" />Approve</Button><Button size="sm" variant="outline" onClick={() => cancel(p.id, p.token)}><X className="h-4 w-4" /></Button></div>
                </div>))}</div>)}
          </Panel>

          <Panel title="Patient flow today">
            <div className="h-40"><ResponsiveContainer><BarChart data={hourly}><XAxis dataKey="h" axisLine={false} tickLine={false} fontSize={12} /><Tooltip cursor={{ fill: "var(--muted)" }} /><Bar dataKey="n" name="Patients" fill="var(--chart-1)" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
          </Panel>

          <Panel title="Recent activity" action={<ActivityIcon className="h-4 w-4 text-muted-foreground" />}>
            <ul className="space-y-3">{activity.slice(0, 6).map((a) => <li key={a.id} className="flex justify-between gap-3 text-sm"><span>{a.text}</span><span className="shrink-0 text-xs text-muted-foreground">{a.time}</span></li>)}</ul>
          </Panel>
        </div>
      </div>

      <RegisterDialog open={open} onOpenChange={setOpen} onSubmit={(data) => { const p = addPatient(data, true); toast.success(`Registered · token ${p.token}`, { description: `${p.name} joined ${doctorById(p.doctorId).name}'s queue` }); setOpen(false); }} />
    </DashboardLayout>
  );
}

function RegisterDialog({ open, onOpenChange, onSubmit }: { open: boolean; onOpenChange: (o: boolean) => void; onSubmit: (d: { name: string; age: number; phone: string; doctorId: string; reason: string }) => void }) {
  const [f, setF] = useState({ name: "", age: "", phone: "", doctorId: "d1", reason: "" });
  const submit = () => {
    if (!f.name.trim() || !f.phone.trim()) return void toast.error("Name and phone are required");
    onSubmit({ name: f.name, age: Number(f.age) || 0, phone: f.phone, doctorId: f.doctorId, reason: f.reason || "Consultation" });
    setF({ name: "", age: "", phone: "", doctorId: "d1", reason: "" });
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Register new patient</DialogTitle><DialogDescription>A confirmed token is generated immediately.</DialogDescription></DialogHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2"><Label>Full name</Label><Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Neha Gupta" /></div>
          <div className="space-y-2"><Label>Age</Label><Input type="number" value={f.age} onChange={(e) => setF({ ...f, age: e.target.value })} /></div>
          <div className="space-y-2"><Label>Phone</Label><Input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="+91" /></div>
          <div className="space-y-2 sm:col-span-2"><Label>Doctor</Label>
            <select value={f.doctorId} onChange={(e) => setF({ ...f, doctorId: e.target.value })} className="h-9 w-full rounded-md border bg-background px-3 text-sm">
              {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.department}</option>)}
            </select></div>
          <div className="space-y-2 sm:col-span-2"><Label>Reason</Label><Input value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} /></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={submit}>Generate token</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
