// A tiny in-memory store shared by all pages. Swap these functions for
// database calls when Lovable Cloud is connected. Data resets on refresh.
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  initialPatients, initialNotices, doctorById,
  type QueuePatient, type Notice, type Activity, type PatientStatus,
} from "./mock-data";

interface Store {
  patients: QueuePatient[];
  notices: Notice[];
  activity: Activity[];
  setStatus: (id: string, status: PatientStatus) => void;
  addPatient: (p: Omit<QueuePatient, "id" | "token" | "status" | "requestedAt">, confirmed: boolean) => QueuePatient;
  markAllRead: () => void;
  log: (text: string) => void;
}

const Ctx = createContext<Store | null>(null);

function now() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function QueueProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState(initialPatients);
  const [notices, setNotices] = useState(initialNotices);
  const [activity, setActivity] = useState<Activity[]>([
    { id: "a1", text: "Token A-018 called to OPD 3", time: "10:42 AM" },
    { id: "a2", text: "Meera Iyer registered for General Medicine", time: "10:35 AM" },
    { id: "a3", text: "Token C-016 consultation completed", time: "10:28 AM" },
  ]);

  const log = (text: string) =>
    setActivity((a) => [{ id: crypto.randomUUID(), text, time: now() }, ...a].slice(0, 12));

  const setStatus: Store["setStatus"] = (id, status) =>
    setPatients((ps) => ps.map((p) => (p.id === id ? { ...p, status } : p)));

  const addPatient: Store["addPatient"] = (data, confirmed) => {
    const doctor = doctorById(data.doctorId);
    const count = patients.filter((p) => p.doctorId === doctor.id).length;
    const p: QueuePatient = {
      ...data,
      id: crypto.randomUUID(),
      token: `${doctor.prefix}-${String(30 + count).padStart(3, "0")}`,
      status: confirmed ? "waiting" : "pending",
      requestedAt: now(),
    };
    setPatients((ps) => [...ps, p]);
    log(`${p.name} ${confirmed ? "registered with token " + p.token : "requested a token"}`);
    return p;
  };

  const markAllRead = () => setNotices((n) => n.map((x) => ({ ...x, read: true })));

  return (
    <Ctx.Provider value={{ patients, notices, activity, setStatus, addPatient, markAllRead, log }}>
      {children}
    </Ctx.Provider>
  );
}

export function useQueue() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useQueue must be used inside QueueProvider");
  return s;
}
