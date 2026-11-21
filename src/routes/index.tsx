import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BellRing, Clock, LineChart, ShieldCheck, Smartphone, Stethoscope, Ticket, Users, Building2, HeartPulse, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { QueueProgress } from "@/components/ui-kit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QueCare — Smarter queues. Better care." },
      { name: "description", content: "Smart hospital queue tracking: live token status, wait estimates, and tools for reception and doctors." },
      { property: "og:title", content: "QueCare — Smarter queues. Better care." },
      { property: "og:description", content: "Healthcare visits, without the uncertainty. Live hospital queue tracking for patients, receptionists and doctors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Ticket, title: "Digital tokens", text: "Patients request a token from their phone and get confirmation from reception." },
  { icon: Clock, title: "Live wait estimates", text: "See who's being served, how many are ahead and how long it'll take." },
  { icon: BellRing, title: "Smart alerts", text: "Get notified at 5 and 3 patients ahead, and when your turn is near." },
  { icon: Users, title: "Reception console", text: "Approve requests, register walk-ins and manage every queue in one view." },
  { icon: Stethoscope, title: "Doctor workflow", text: "Call next, skip, recall and complete consultations with a single tap." },
  { icon: LineChart, title: "Daily insights", text: "Track patient flow, consultation times and peak hours across departments." },
];

const steps = [
  { n: "01", title: "Request a token", text: "Sign in with your phone and choose a department or doctor." },
  { n: "02", title: "Get confirmed", text: "Reception verifies and issues your confirmed token number." },
  { n: "03", title: "Track from anywhere", text: "Wait in comfort while the queue updates on your phone." },
  { n: "04", title: "Walk in on time", text: "Arrive when you're called — no crowded waiting rooms." },
];

const benefits = [
  { icon: HeartPulse, who: "Patients", points: ["Know your exact queue position", "Less time in waiting rooms", "Timely turn alerts"] },
  { icon: Stethoscope, who: "Doctors", points: ["Clear view of the day's queue", "Patient context before they walk in", "Fewer interruptions"] },
  { icon: Building2, who: "Hospitals", points: ["Calmer, less crowded lobbies", "Better staff utilisation", "Higher patient satisfaction"] },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#benefits" className="hover:text-foreground">Benefits</a>
            <Link to="/track" className="hover:text-foreground">Track token</Link>
          </nav>
          <div className="flex gap-2">
            <Button variant="ghost" asChild className="hidden sm:inline-flex"><Link to="/login">Sign in</Link></Button>
            <Button asChild className="rounded-xl"><Link to="/login">Get Started</Link></Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-soft opacity-70" />
        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-teal/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-2 w-2 rounded-full bg-success" /> Smarter queues. Better care.
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Healthcare visits, <span className="text-gradient-brand">without the uncertainty.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              QueCare tracks hospital queues in real time so patients know exactly when to arrive, receptionists stay in control, and doctors move through consultations smoothly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild className="rounded-xl shadow-soft"><Link to="/login">Get Started <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild className="rounded-xl bg-card"><Link to="/reception">Explore Dashboard</Link></Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal" />Privacy first</span>
              <span className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-teal" />Works on any phone</span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border bg-card p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <div><p className="text-sm text-muted-foreground">Your token</p><p className="font-display text-5xl font-bold text-primary">A-024</p></div>
                <span className="rounded-full bg-teal/12 px-3 py-1 text-xs font-medium text-teal">Waiting</span>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[["Now serving", "A-018"], ["Ahead", "5"], ["Est. wait", "~40m"]].map(([l, v]) => (
                  <div key={l} className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">{l}</p><p className="font-display text-xl font-bold">{v}</p></div>
                ))}
              </div>
              <div className="mt-6"><QueueProgress value={62} /></div>
              <p className="mt-3 text-sm text-muted-foreground">Dr. Ananya Sharma · General Medicine · OPD 3</p>
            </div>
            <div className="absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-warning/15 text-warning-foreground"><BellRing className="h-5 w-5" /></span>
              <div><p className="text-sm font-semibold">3 patients ahead</p><p className="text-xs text-muted-foreground">Head to OPD 3 soon</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHead eyebrow="Features" title="Everything a modern OPD needs" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground"><f.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionHead eyebrow="How it works" title="From request to consultation in four steps" />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl bg-card p-6 shadow-soft">
                <span className="font-display text-3xl font-bold text-gradient-brand">{s.n}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <SectionHead eyebrow="Benefits" title="Built for everyone in the hospital" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.who} className="rounded-2xl border bg-card p-6 shadow-soft">
              <b.icon className="h-6 w-6 text-teal" />
              <h3 className="mt-4 font-display text-xl font-semibold">For {b.who}</h3>
              <ul className="mt-4 space-y-3">
                {b.points.map((p) => <li key={p} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="h-4 w-4 shrink-0 text-success" />{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-3xl bg-gradient-brand p-10 text-center text-primary-foreground shadow-soft">
          <h2 className="font-display text-3xl font-bold">Ready to see it in action?</h2>
          <p className="mt-2 opacity-90">Explore the demo as a patient, receptionist or doctor.</p>
          <Button size="lg" variant="secondary" asChild className="mt-6 rounded-xl"><Link to="/login">Try the demo</Link></Button>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
          <div className="md:col-span-2"><Logo /><p className="mt-3 max-w-sm text-sm text-muted-foreground">Smarter queues. Better care. Queue management for modern hospitals and clinics.</p></div>
          <div><p className="font-semibold">Product</p><ul className="mt-3 space-y-2 text-sm text-muted-foreground"><li><Link to="/track">Track token</Link></li><li><Link to="/patient">Patient app</Link></li><li><Link to="/reception">Reception</Link></li></ul></div>
          <div><p className="font-semibold">Company</p><ul className="mt-3 space-y-2 text-sm text-muted-foreground"><li>About</li><li>Privacy</li><li>Contact</li></ul></div>
        </div>
        <p className="border-t py-6 text-center text-xs text-muted-foreground">© 2026 QueCare. Demo prototype — all data is sample data.</p>
      </footer>
    </div>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
    </div>
  );
}
