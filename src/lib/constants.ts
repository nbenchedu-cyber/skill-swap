import type { StudyLevel } from "./types";

export const ACADEMIC_SKILLS = [
  "Inferential Statistics",
  "Financial Accounting",
  "Macroeconomics",
  "B2B & Digital Marketing",
  "Information Systems",
] as const;

export const PRACTICAL_SKILLS = [
  "Excel & Data Analysis",
  "Graphic Design",
  "Public Speaking",
  "English & French",
] as const;

export const ALL_SKILLS = [...ACADEMIC_SKILLS, ...PRACTICAL_SKILLS];

export const SKILL_GROUPS = [
  {
    label: "Academic modules",
    short: "Academic",
    skills: [...ACADEMIC_SKILLS],
  },
  {
    label: "Practical skills",
    short: "Practical",
    skills: [...PRACTICAL_SKILLS],
  },
];

export const LEVELS: StudyLevel[] = ["L1", "L2", "L3", "M1", "M2"];

export const DEFAULT_SCHOOL = "ESC Koléa";

export const SKILL_META: Record<
  string,
  { group: "academic" | "practical"; code: string }
> = {
  "Inferential Statistics": { group: "academic", code: "STA 302" },
  "Financial Accounting": { group: "academic", code: "ACC 201" },
  Macroeconomics: { group: "academic", code: "ECO 202" },
  "B2B & Digital Marketing": { group: "academic", code: "MKT 305" },
  "Information Systems": { group: "academic", code: "MIS 303" },
  "Excel & Data Analysis": { group: "practical", code: "PRAC 01" },
  "Graphic Design": { group: "practical", code: "PRAC 02" },
  "Public Speaking": { group: "practical", code: "PRAC 03" },
  "English & French": { group: "practical", code: "PRAC 04" },
};

export const SWAP_STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  cancelled: "Cancelled",
};

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function formatSessionDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Time to be confirmed";
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
  }).format(date);
}
