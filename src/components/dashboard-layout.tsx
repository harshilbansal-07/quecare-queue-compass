import { useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, Search, Stethoscope, Users, LogOut, Menu, X, UserRound } from "lucide-react";
import { Logo } from "./logo";
import { useQueue } from "@/lib/queue-store";
import { cn } from "@/lib/utils";

export type Role = "patient" | "receptionist" | "doctor";

const roleHome = { patient: "/patient", receptionist: "/reception", doctor: "/doctor" } as const;

const nav = [
  { to: "/patient", label: "Patient", icon: UserRound },
  { to: "/reception", label: "Reception", icon: Users },
  { to: "/doctor", label: "Doctor", icon: Stethoscope },
  { to: "/track", label: "Track Queue", icon: Search },
  { to: "/notifications", label: "Notifications", icon: Bell },
] as const;

export function DashboardLayout({ title, subtitle, role, actions, children }: { title: string; subtitle?: string; role: Role; actions?: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const unread = useQueue().notices.filter((n) => !n.read).length;

  const sidebar = (
    <div className="flex h-full flex-col gap-6 p-5">
      <div className="flex items-center justify-between"><Logo /><button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button></div>
      <nav className="flex flex-col gap-1">
        <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">Workspace</p>
        {nav.map((n) => {
          const active = path === n.to;
          return (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
              className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <n.icon className="h-4 w-4" />{n.label}
              {n.to === "/notifications" && unread > 0 && (
                <span className={cn("ml-auto rounded-full px-2 text-xs", active ? "bg-primary-foreground/20" : "bg-primary/10 text-primary")}>{unread}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl bg-gradient-soft p-4">
        <p className="text-xs font-medium text-muted-foreground">Demo mode · switch role</p>
        <select value={role} onChange={(e) => navigate({ to: roleHome[e.target.value as Role] })}
          className="mt-2 w-full rounded-lg border bg-card px-3 py-2 text-sm font-medium" aria-label="Switch role">
          <option value="patient">Patient</option>
          <option value="receptionist">Receptionist</option>
          <option value="doctor">Doctor</option>
        </select>
        <Link to="/login" className="mt-3 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><LogOut className="h-4 w-4" />Sign out</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/40">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-foreground/30" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-card shadow-xl">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b bg-card/80 px-4 py-3 backdrop-blur md:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-lg font-bold md:text-xl">{title}</h1>
            {subtitle && <p className="truncate text-xs text-muted-foreground md:text-sm">{subtitle}</p>}
          </div>
          {actions}
          <Link to="/notifications" className="relative grid h-10 w-10 place-items-center rounded-xl border bg-card hover:bg-muted" aria-label="Notifications">
            <Bell className="h-4 w-4" />
            {unread > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />}
          </Link>
        </header>
        <main className="mx-auto max-w-7xl p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}


