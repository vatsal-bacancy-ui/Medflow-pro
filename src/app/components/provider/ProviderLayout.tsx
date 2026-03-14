import { useState, useRef, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Building2,
  History,
  Bell,
  Search,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  FileText,
  X,
  Activity,
  Shield,
} from "lucide-react";
import { useData } from "../../context/DataContext";
import { PortalLayout, type NavItem } from "../shared/PortalLayout";
import { ProviderDashboard } from "./ProviderDashboard";
import { PatientsView } from "./PatientsView";
import { PrescriptionsView } from "./PrescriptionsView";
import { PharmaciesView } from "./PharmaciesView";
import { MedicationHistoryView } from "./MedicationHistoryView";
import { AdherenceView } from "./AdherenceView";
import { ClinicalAlertsView } from "./ClinicalAlertsView";
import { PriorAuthView } from "./PriorAuthView";

// ─────────── Nav config ───────────
const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", key: "dashboard" },
  { icon: Users, label: "Patients", key: "patients" },
  { icon: ClipboardList, label: "Prescriptions", key: "prescriptions" },
  { icon: Activity, label: "Adherence", key: "adherence" },
  { icon: AlertTriangle, label: "Clinical Alerts", key: "alerts" },
  { icon: Shield, label: "Prior Auth", key: "prior_auth" },
  { icon: Building2, label: "Pharmacies", key: "pharmacies" },
  { icon: History, label: "Medication History", key: "history" },
];

// ─────────── Tab content mapping ───────────
const tabComponents: Record<string, React.ComponentType> = {
  dashboard: ProviderDashboard,
  patients: PatientsView,
  prescriptions: PrescriptionsView,
  adherence: AdherenceView,
  alerts: ClinicalAlertsView,
  prior_auth: PriorAuthView,
  pharmacies: PharmaciesView,
  history: MedicationHistoryView,
};

// ─────────── Main Layout ───────────
export function ProviderLayout() {
  const { prescriptions, patients, drugInteractions } = useData();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!showNotifications) return;
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifications]);

  // Notifications
  const notifications = generateNotifications(prescriptions, patients, drugInteractions);
  const visibleNotifications = notifications.filter((n) => !dismissedIds.includes(n.id));
  const unreadCount = visibleNotifications.filter((n) => !n.read).length;

  const handleDismiss = (id: string) => setDismissedIds((prev) => [...prev, id]);
  const handleDismissAll = () => setDismissedIds(notifications.map((n) => n.id));

  // Resolve active tab component
  const TabContent = tabComponents[activeTab] || ProviderDashboard;

  // Top bar with search + notifications
  const topBar = (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-2.5 w-[320px]">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search patients, medications..."
          className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400"
        />
      </div>
      <div className="flex items-center gap-3">
        <NotificationBell
          ref={notifRef}
          open={showNotifications}
          onToggle={() => setShowNotifications(!showNotifications)}
          onClose={() => setShowNotifications(false)}
          onDismiss={handleDismiss}
          onDismissAll={handleDismissAll}
          notifications={visibleNotifications}
          unreadCount={unreadCount}
        />
      </div>
    </div>
  );

  return (
    <PortalLayout
      role="provider"
      navItems={navItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      topBar={topBar}
    >
      <TabContent />
    </PortalLayout>
  );
}

// ─────────── Notification Bell ───────────
interface NotificationBellProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onDismiss: (id: string) => void;
  onDismissAll: () => void;
  notifications: Notification[];
  unreadCount: number;
}

import { forwardRef } from "react";

const NotificationBell = forwardRef<HTMLDivElement, NotificationBellProps>(
  ({ open, onToggle, onClose, onDismiss, onDismissAll, notifications, unreadCount }, ref) => (
    <div className="relative" ref={ref}>
      <button
        onClick={onToggle}
        className="relative w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <Bell className="w-[18px] h-[18px] text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 rounded-full flex items-center justify-center px-1">
            <span className="text-white text-[10px]" style={{ fontWeight: 600 }}>
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-[400px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 700 }}>Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-red-100 text-red-700 text-[11px] px-2 py-0.5 rounded-full" style={{ fontWeight: 600 }}>
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button onClick={onDismissAll} className="text-[12px] text-emerald-600 hover:text-emerald-700 cursor-pointer transition-colors" style={{ fontWeight: 500 }}>
                  Clear all
                </button>
              )}
              <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-[420px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="py-12 text-center">
                <Bell className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-[14px] text-gray-400" style={{ fontWeight: 500 }}>All caught up!</p>
                <p className="text-[12px] text-gray-300 mt-1">No new notifications</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`flex items-start gap-3 px-5 py-3.5 border-b border-gray-50 hover:bg-gray-50/50 transition-colors group ${!notif.read ? "bg-emerald-50/30" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${notif.iconBg}`}>
                    <notif.icon className={`w-4 h-4 ${notif.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{notif.title}</p>
                    <p className="text-[12px] text-gray-500 mt-0.5 line-clamp-2">{notif.message}</p>
                    <p className="text-[11px] text-gray-400 mt-1">{notif.time}</p>
                  </div>
                  <button
                    onClick={() => onDismiss(notif.id)}
                    className="w-6 h-6 rounded-md hover:bg-gray-200 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    title="Dismiss"
                  >
                    <X className="w-3 h-3 text-gray-400" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50">
              <p className="text-[11px] text-gray-400 text-center">
                Showing {notifications.length} notification{notifications.length !== 1 ? "s" : ""}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
);

// ─────────── Notification Generator ───────────
interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: any;
  iconBg: string;
  iconColor: string;
}

function generateNotifications(prescriptions: any[], patients: any[], drugInteractions: any[]): Notification[] {
  const notifications: Notification[] = [];

  const pending = prescriptions.filter((rx) => rx.status === "pending");
  pending.slice(0, 3).forEach((rx, i) => {
    const patient = patients.find((p: any) => p.id === rx.patientId);
    notifications.push({
      id: `notif-pending-${rx.id}`,
      title: "Prescription Pending",
      message: `${rx.medication} ${rx.dosage} for ${patient?.name || "Unknown"} is awaiting pharmacy processing.`,
      time: `${5 + i * 12} min ago`,
      read: i > 0,
      icon: ClipboardList,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
    });
  });

  const severe = drugInteractions.filter((d: any) => d.severity === "severe");
  severe.slice(0, 2).forEach((di, i) => {
    notifications.push({
      id: `notif-interaction-${di.id}`,
      title: "Drug Interaction Alert",
      message: `Severe interaction detected: ${di.drug1} + ${di.drug2}. ${di.recommendation}`,
      time: `${30 + i * 15} min ago`,
      read: false,
      icon: AlertTriangle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    });
  });

  const filled = prescriptions.filter((rx) => rx.status === "filled");
  filled.slice(0, 2).forEach((rx, i) => {
    const patient = patients.find((p: any) => p.id === rx.patientId);
    notifications.push({
      id: `notif-filled-${rx.id}`,
      title: "Prescription Filled",
      message: `${rx.medication} for ${patient?.name || "Unknown"} has been filled by the pharmacy.`,
      time: `${1 + i} hr ago`,
      read: true,
      icon: CheckCircle,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    });
  });

  const needsRefill = prescriptions.filter((rx) => rx.status === "filled" && rx.refillsUsed > 0 && rx.refillsUsed < rx.refills);
  needsRefill.slice(0, 2).forEach((rx, i) => {
    const patient = patients.find((p: any) => p.id === rx.patientId);
    notifications.push({
      id: `notif-refill-${rx.id}`,
      title: "Refill Request",
      message: `${patient?.name || "Unknown"} has requested a refill for ${rx.medication} (${rx.refillsUsed}/${rx.refills} used).`,
      time: `${2 + i} hr ago`,
      read: true,
      icon: RefreshCw,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    });
  });

  const patientsWithAllergies = patients.filter((p: any) => p.allergies.length >= 2);
  patientsWithAllergies.slice(0, 1).forEach((pat) => {
    notifications.push({
      id: `notif-allergy-${pat.id}`,
      title: "Allergy Reminder",
      message: `${pat.name} has ${pat.allergies.length} known allergies (${pat.allergies.slice(0, 3).join(", ")}). Review before prescribing.`,
      time: "3 hr ago",
      read: true,
      icon: FileText,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    });
  });

  return notifications;
}
