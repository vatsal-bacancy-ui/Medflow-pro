import { AlertTriangle, CheckCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { severityColors, alertTypeColors } from "../../config/portal";

export function ClinicalAlertsView() {
  const { clinicalAlerts, patients, providers, acknowledgeClinicalAlert, dismissClinicalAlert } = useData();
  const { currentUser } = useAuth();
  const provider = providers.find((p) => p.userId === currentUser?.id);

  const myAlerts = clinicalAlerts.filter((a) => !a.providerId || a.providerId === provider?.id);
  const active = myAlerts.filter((a) => a.status === "active");
  const acknowledged = myAlerts.filter((a) => a.status === "acknowledged");

  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>
        Clinical Alerts
      </h1>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{active.length}</p>
            <p className="text-[12px] text-gray-500">Active Alerts</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{acknowledged.length}</p>
            <p className="text-[12px] text-gray-500">Acknowledged</p>
          </div>
        </div>
      </div>

      {/* Active alerts */}
      <div className="flex flex-col gap-3">
        {active.map((alert) => {
          const patient = patients.find((p) => p.id === alert.patientId);
          return (
            <div
              key={alert.id}
              className={`bg-white rounded-2xl p-5 border-l-4 ${alert.severity === "critical" ? "border-red-500" : alert.severity === "warning" ? "border-yellow-500" : "border-blue-500"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${severityColors[alert.severity]}`} style={{ fontWeight: 600 }}>
                      {alert.severity}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${alertTypeColors[alert.type]}`} style={{ fontWeight: 500 }}>
                      {alert.type.replace("_", " ")}
                    </span>
                  </div>
                  <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{alert.title}</p>
                  <p className="text-[12px] text-gray-500 mt-1">{alert.message}</p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Patient: {patient?.name} · {alert.createdAt}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => acknowledgeClinicalAlert(alert.id, currentUser?.name || "Provider")}
                    className="px-3 py-1.5 bg-emerald-600 text-white text-[12px] rounded-lg hover:bg-emerald-700 cursor-pointer"
                    style={{ fontWeight: 500 }}
                  >
                    Acknowledge
                  </button>
                  <button
                    onClick={() => dismissClinicalAlert(alert.id)}
                    className="px-3 py-1.5 bg-gray-200 text-gray-600 text-[12px] rounded-lg hover:bg-gray-300 cursor-pointer"
                    style={{ fontWeight: 500 }}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {active.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-200 mx-auto mb-3" />
            <p className="text-[14px] text-gray-400" style={{ fontWeight: 500 }}>
              No active clinical alerts.
            </p>
          </div>
        )}
      </div>

      {/* Acknowledged */}
      {acknowledged.length > 0 && (
        <div className="mt-6">
          <h3 className="text-[15px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>
            Previously Acknowledged
          </h3>
          <div className="flex flex-col gap-2">
            {acknowledged.map((a) => (
              <div key={a.id} className="bg-white rounded-xl p-4 opacity-60">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${severityColors[a.severity]}`} style={{ fontWeight: 600 }}>
                    {a.severity}
                  </span>
                  <span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>
                    {a.title}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1">
                  By {a.acknowledgedBy} · {a.acknowledgedAt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
