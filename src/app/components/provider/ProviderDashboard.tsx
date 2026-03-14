import {
  ClipboardList,
  AlertTriangle,
  Users,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { useData } from "../../context/DataContext";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  sent: "bg-blue-100 text-blue-700",
  filled: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-gray-100 text-gray-500",
};

export function ProviderDashboard() {
  const { prescriptions, patients, drugInteractions, clinicalAlerts, getPatientAdherenceRate } = useData();

  const activeAlerts = clinicalAlerts.filter((a) => a.status === "active").length;
  const activePatients = patients.filter((p) => p.status === "active");
  const avgAdherence = activePatients.length > 0
    ? Math.round(activePatients.reduce((sum, p) => sum + getPatientAdherenceRate(p.id), 0) / activePatients.length)
    : 0;

  const stats = [
    {
      label: "Active Prescriptions",
      value: prescriptions.filter((p) => ["filled", "sent", "pending"].includes(p.status)).length.toString(),
      change: "+12%",
      positive: true,
      icon: ClipboardList,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Clinical Alerts",
      value: activeAlerts.toString(),
      change: activeAlerts > 5 ? "High" : "Normal",
      positive: activeAlerts <= 5,
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
    {
      label: "Active Patients",
      value: activePatients.length.toString(),
      change: "+2",
      positive: true,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Adherence Rate",
      value: `${avgAdherence}%`,
      change: avgAdherence >= 80 ? "Good" : avgAdherence >= 60 ? "At Risk" : "Poor",
      positive: avgAdherence >= 70,
      icon: TrendingUp,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const recentPrescriptions = [...prescriptions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const interactionAlerts = drugInteractions.filter((d) => d.severity === "severe").slice(0, 5);

  return (
    <div>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>
        Provider Dashboard
      </h1>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-[12px] ${stat.positive ? "text-emerald-600" : "text-red-500"}`} style={{ fontWeight: 500 }}>{stat.change}</span>
            </div>
            <p className="text-[11px] text-gray-400 mb-1">{stat.label}</p>
            <p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>Recent Prescriptions</h3>
            <button className="text-[12px] text-emerald-600 flex items-center gap-1 cursor-pointer" style={{ fontWeight: 500 }}>View All <ArrowUpRight className="w-3 h-3" /></button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-[11px] text-gray-400 border-b border-gray-100">
                <th className="text-left pb-3" style={{ fontWeight: 500 }}>Patient</th>
                <th className="text-left pb-3" style={{ fontWeight: 500 }}>Medication</th>
                <th className="text-left pb-3" style={{ fontWeight: 500 }}>Dosage</th>
                <th className="text-left pb-3" style={{ fontWeight: 500 }}>Status</th>
                <th className="text-left pb-3" style={{ fontWeight: 500 }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentPrescriptions.map((rx) => {
                const patient = patients.find((p) => p.id === rx.patientId);
                return (
                  <tr key={rx.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{patient?.name || "Unknown"}</td>
                    <td className="py-3 text-[13px] text-gray-600">{rx.medication}</td>
                    <td className="py-3 text-[13px] text-gray-600">{rx.dosage}</td>
                    <td className="py-3"><span className={`text-[11px] px-2.5 py-1 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></td>
                    <td className="py-3 text-[12px] text-gray-400">{rx.createdAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="bg-white rounded-2xl p-5">
          <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>
            <AlertTriangle className="w-4 h-4 text-red-500 inline mr-2" />Interaction Alerts
          </h3>
          <div className="flex flex-col gap-3">
            {interactionAlerts.map((alert) => (
              <div key={alert.id} className="bg-red-50 border border-red-100 rounded-xl p-3">
                <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded" style={{ fontWeight: 600 }}>SEVERE</span>
                <p className="text-[13px] text-gray-900 mt-1" style={{ fontWeight: 500 }}>{alert.drug1} + {alert.drug2}</p>
                <p className="text-[11px] text-gray-500 mt-1">{alert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}