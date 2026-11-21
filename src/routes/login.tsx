import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Stethoscope, UserRound, Users, ArrowLeft, Loader2, Info } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — QueCare" },
      { name: "description", content: "Sign in to QueCare as a patient, receptionist or doctor." },
      { property: "og:title", content: "Sign in — QueCare" },
      { property: "og:description", content: "Choose your role and sign in to QueCare." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

type Role = "patient" | "receptionist" | "doctor";
const roles = [
  { id: "patient" as Role, label: "Patient", icon: UserRound, text: "Track your token" },
  { id: "receptionist" as Role, label: "Receptionist", icon: Users, text: "Manage queues" },
  { id: "doctor" as Role, label: "Doctor", icon: Stethoscope, text: "Run consultations" },
];

function Login() {
  const [role, setRole] = useState<Role>("patient");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("98765 43210");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Simulates a network call so the loading state is visible.
  const fake = (fn: () => void) => { setLoading(true); setTimeout(() => { setLoading(false); fn(); }, 700); };

  const go = () => {
    toast.success("Signed in (demo)", { description: "No real authentication in this prototype." });
    navigate({ to: role === "patient" ? "/patient" : role === "doctor" ? "/doctor" : "/reception" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-brand p-12 text-primary-foreground lg:flex lg:flex-col">
        <div className="rounded-xl bg-primary-foreground/95 p-2 self-start"><Logo /></div>
        <div className="mt-auto">
          <h2 className="font-display text-4xl font-bold leading-tight">Smarter queues.<br />Better care.</h2>
          <p className="mt-4 max-w-md opacity-90">One platform for patients, front desks and doctors — so every visit runs on time.</p>
        </div>
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-primary-foreground/10 blur-2xl" />
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden"><Logo /></div>
          <h1 className="mt-8 font-display text-3xl font-bold">Welcome back</h1>
          <p className="mt-1 text-muted-foreground">Choose how you'd like to sign in.</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {roles.map((r) => (
              <button key={r.id} onClick={() => { setRole(r.id); setStep("phone"); }}
                className={cn("rounded-2xl border p-4 text-left transition-all", role === r.id ? "border-primary bg-primary/5 shadow-soft ring-2 ring-primary/20" : "hover:bg-muted")}>
                <r.icon className={cn("h-5 w-5", role === r.id ? "text-primary" : "text-muted-foreground")} />
                <p className="mt-2 text-sm font-semibold">{r.label}</p>
                <p className="hidden text-xs text-muted-foreground sm:block">{r.text}</p>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border bg-card p-6 shadow-soft">
            {role === "patient" && step === "phone" && (
              <form onSubmit={(e) => { e.preventDefault(); if (phone.replace(/\D/g, "").length < 10) return void toast.error("Enter a valid 10-digit number"); fake(() => { setStep("otp"); toast.info("Demo OTP sent", { description: "Use any 6 digits, e.g. 123456" }); }); }} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Mobile number</Label>
                  <div className="flex gap-2">
                    <span className="grid place-items-center rounded-md border bg-muted px-3 text-sm">+91</span>
                    <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
                  </div>
                </div>
                <Button className="w-full rounded-xl" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}Send OTP</Button>
              </form>
            )}
            {role === "patient" && step === "otp" && (
              <form onSubmit={(e) => { e.preventDefault(); if (otp.length < 6) return void toast.error("Enter all 6 digits"); fake(go); }} className="space-y-4">
                <button type="button" onClick={() => setStep("phone")} className="flex items-center gap-1 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" />Change number</button>
                <div><Label>Enter the code sent to +91 {phone}</Label></div>
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                  <InputOTPGroup>{[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
                </InputOTP>
                <Button className="w-full rounded-xl" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}Verify & continue</Button>
                <button type="button" onClick={() => toast.info("Demo OTP resent")} className="w-full text-sm text-primary">Resend code</button>
              </form>
            )}
            {role !== "patient" && (
              <form onSubmit={(e) => { e.preventDefault(); fake(go); }} className="space-y-4">
                <div className="space-y-2"><Label htmlFor="u">Username</Label><Input id="u" defaultValue={role === "doctor" ? "dr.sharma" : "reception.front"} /></div>
                <div className="space-y-2"><Label htmlFor="p">Password</Label><Input id="p" type="password" defaultValue="demo1234" /></div>
                <Button className="w-full rounded-xl" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}Sign in as {role}</Button>
              </form>
            )}
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />Demo only — OTP and passwords are not checked. Any input will sign you in.</p>
        </div>
      </div>
    </div>
  );
}
