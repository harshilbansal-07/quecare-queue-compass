import { Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-soft">
        <Activity className="h-5 w-5" />
      </span>
      {!compact && <span className="font-display text-lg font-bold tracking-tight">QueCare</span>}
    </Link>
  );
}
