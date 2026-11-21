// Mock data for the UI prototype. Later this will come from the database (Lovable Cloud).

export type PatientStatus = "pending" | "waiting" | "consulting" | "completed" | "skipped" | "cancelled";

export interface Doctor {
  id: string;
  name: string;
  department: string;
  prefix: string; // token prefix, e.g. "A"
  room: string;
  avgMinutes: number; // average consultation length
}

export interface QueuePatient {
  id: string;
  token: string;
  name: string;
  age: number;
  phone: string;
  doctorId: string;
  status: PatientStatus;
  reason: string;
  requestedAt: string;
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "info" | "success" | "warning" | "alert";
  read: boolean;
}

export interface Activity {
  id: string;
  text: string;
  time: string;
}

export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Ananya Sharma", department: "General Medicine", prefix: "A", room: "OPD 3", avgMinutes: 8 },
  { id: "d2", name: "Dr. Rohan Mehta", department: "Cardiology", prefix: "C", room: "OPD 7", avgMinutes: 12 },
  { id: "d3", name: "Dr. Priya Nair", department: "Pediatrics", prefix: "P", room: "OPD 2", avgMinutes: 10 },
  { id: "d4", name: "Dr. Vikram Rao", department: "Orthopedics", prefix: "O", room: "OPD 5", avgMinutes: 11 },
];

const names: [string, number, string][] = [
  ["Rahul Verma", 34, "Fever and cough"],
  ["Sneha Kapoor", 28, "Migraine"],
  ["Arjun Singh", 52, "BP follow-up"],
  ["Meera Iyer", 45, "Diabetes review"],
  ["Karan Malhotra", 31, "Back pain"],
  ["Pooja Desai", 26, "Allergy"],
  ["Suresh Kumar", 61, "Chest discomfort"],
  ["Aisha Khan", 38, "Thyroid check"],
  ["Nikhil Joshi", 42, "Knee pain"],
  ["Divya Reddy", 7, "Cold and fever"],
  ["Amit Patel", 49, "ECG review"],
  ["Lakshmi Menon", 55, "General checkup"],
  ["Farhan Ali", 23, "Sprained ankle"],
  ["Ritu Agarwal", 33, "Stomach ache"],
];

const statuses: PatientStatus[] = [
  "completed", "completed", "completed", "consulting", "waiting", "waiting", "consulting",
  "waiting", "waiting", "waiting", "completed", "waiting", "pending", "pending",
];

export const initialPatients: QueuePatient[] = names.map(([name, age, reason], i) => {
  const doctor = doctors[i % 4]!;
  return {
    id: `p${i + 1}`,
    token: `${doctor.prefix}-${String(15 + i).padStart(3, "0")}`,
    name,
    age,
    phone: `+91 98${String(10000000 + i * 734521).slice(0, 8)}`,
    doctorId: doctor.id,
    status: statuses[i]!,
    reason,
    requestedAt: `${9 + Math.floor(i / 3)}:${String((i * 13) % 60).padStart(2, "0")} AM`,
  };
});

export const initialNotices: Notice[] = [
  { id: "n1", title: "Doctor delay update", body: "Dr. Ananya Sharma is running ~10 minutes late due to an emergency.", time: "2 min ago", kind: "alert", read: false },
  { id: "n2", title: "Your turn is approaching", body: "Please be near OPD 3. You'll be called shortly.", time: "6 min ago", kind: "warning", read: false },
  { id: "n3", title: "3 patients ahead", body: "Estimated wait is now about 24 minutes.", time: "18 min ago", kind: "info", read: false },
  { id: "n4", title: "5 patients ahead", body: "You're moving up the queue for General Medicine.", time: "35 min ago", kind: "info", read: true },
  { id: "n5", title: "Token confirmed", body: "Your token A-024 has been confirmed by reception.", time: "52 min ago", kind: "success", read: true },
  { id: "n6", title: "Token request received", body: "We've received your request for General Medicine.", time: "1 hr ago", kind: "info", read: true },
];

export const visitHistory = [
  { date: "12 Oct 2026", doctor: "Dr. Ananya Sharma", department: "General Medicine", note: "Viral fever — prescribed rest & paracetamol" },
  { date: "03 Aug 2026", doctor: "Dr. Rohan Mehta", department: "Cardiology", note: "Routine ECG — normal" },
  { date: "21 May 2026", doctor: "Dr. Vikram Rao", department: "Orthopedics", note: "Wrist strain — physiotherapy advised" },
];

// The demo patient who is "logged in" on the patient dashboard.
export const demoPatient = {
  name: "Harshil Bansal",
  phone: "+91 98765 43210",
  age: 29,
  bloodGroup: "B+",
  token: "A-024",
  serving: "A-018",
  doctorId: "d1",
};

export function doctorById(id: string) {
  return doctors.find((d) => d.id === id) ?? doctors[0]!;
}
