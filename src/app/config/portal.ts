import type { LucideIcon } from "lucide-react";
import { Stethoscope, User, Building2, ShieldCheck } from "lucide-react";
import type { UserRole } from "../data/seedData";

// ─────────── Role theme configuration ───────────
export interface RoleTheme {
  label: string;
  icon: LucideIcon;
  sidebarGradient: string;
  logoBg: string;
  accentText: string;
  accentText80: string;
  accentText50: string;
  accentText40: string;
  navLabel: string;
}

export const roleThemes: Record<UserRole, RoleTheme> = {
  provider: {
    label: "Provider",
    icon: Stethoscope,
    sidebarGradient: "from-[#064e3b] to-[#0f766e]",
    logoBg: "from-emerald-400 to-teal-500",
    accentText: "text-emerald-200",
    accentText80: "text-emerald-200/80",
    accentText50: "text-emerald-200/50",
    accentText40: "text-emerald-200/40",
    navLabel: "Provider Portal",
  },
  patient: {
    label: "Patient",
    icon: User,
    sidebarGradient: "from-[#1e3a5f] to-[#312e81]",
    logoBg: "from-blue-400 to-indigo-500",
    accentText: "text-blue-200",
    accentText80: "text-blue-200/80",
    accentText50: "text-blue-200/50",
    accentText40: "text-blue-200/40",
    navLabel: "Patient Portal",
  },
  pharmacy: {
    label: "Pharmacy",
    icon: Building2,
    sidebarGradient: "from-[#7c2d12] to-[#92400e]",
    logoBg: "from-orange-400 to-amber-500",
    accentText: "text-orange-200",
    accentText80: "text-orange-200/80",
    accentText50: "text-orange-200/50",
    accentText40: "text-orange-200/40",
    navLabel: "Pharmacy Portal",
  },
  admin: {
    label: "Admin",
    icon: ShieldCheck,
    sidebarGradient: "from-[#4c1d95] to-[#5b21b6]",
    logoBg: "from-purple-400 to-violet-500",
    accentText: "text-purple-200",
    accentText80: "text-purple-200/80",
    accentText50: "text-purple-200/50",
    accentText40: "text-purple-200/40",
    navLabel: "Admin Panel",
  },
};

// ─────────── Shared status colors ───────────
export const prescriptionStatusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  sent: "bg-blue-100 text-blue-700",
  filled: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-gray-100 text-gray-500",
};

export const severityColors: Record<string, string> = {
  info: "bg-blue-100 text-blue-700",
  warning: "bg-yellow-100 text-yellow-700",
  critical: "bg-red-100 text-red-700",
  mild: "bg-yellow-100 text-yellow-700",
  moderate: "bg-orange-100 text-orange-700",
  severe: "bg-red-100 text-red-700",
};

export const alertTypeColors: Record<string, string> = {
  interaction: "bg-purple-100 text-purple-700",
  allergy: "bg-red-100 text-red-700",
  duplicate: "bg-orange-100 text-orange-700",
  contraindication: "bg-pink-100 text-pink-700",
  adherence: "bg-yellow-100 text-yellow-700",
  lab_result: "bg-blue-100 text-blue-700",
};

export const priorAuthStatusColors: Record<string, string> = {
  submitted: "bg-yellow-100 text-yellow-700",
  pending_review: "bg-blue-100 text-blue-700",
  approved: "bg-emerald-100 text-emerald-700",
  denied: "bg-red-100 text-red-700",
};

export const refillStatusColors: Record<string, string> = {
  requested: "bg-yellow-100 text-yellow-700",
  approved: "bg-blue-100 text-blue-700",
  processing: "bg-purple-100 text-purple-700",
  completed: "bg-emerald-100 text-emerald-700",
  denied: "bg-red-100 text-red-700",
};

export const auditActionColors: Record<string, string> = {
  create: "bg-emerald-100 text-emerald-700",
  update: "bg-blue-100 text-blue-700",
  delete: "bg-red-100 text-red-700",
  alert: "bg-yellow-100 text-yellow-700",
  auth: "bg-purple-100 text-purple-700",
  view: "bg-gray-100 text-gray-600",
};

// ─────────── Helpers ───────────
export function getInitials(name: string, max = 2): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, max)
    .toUpperCase();
}