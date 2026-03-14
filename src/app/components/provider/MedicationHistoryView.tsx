import { useState } from "react";
import { Pill, Clock, RefreshCw } from "lucide-react";
import { useData } from "../../context/DataContext";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  sent: "bg-blue-100 text-blue-700",
  filled: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-gray-100 text-gray-500",
};

export function MedicationHistoryView() {
  const { patients, prescriptions } = useData();
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || "");

  const patientRx = prescriptions
    .filter((rx) => rx.patientId === selectedPatientId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const currentMeds = patientRx.filter((rx) => ["filled", "sent", "pending"].includes(rx.status));
  const pastMeds = patientRx.filter((rx) => ["cancelled", "expired"].includes(rx.status));
  const needsRefill = currentMeds.filter((rx) => rx.refillsUsed < rx.refills && rx.status === "filled");

  return (
    <div>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Medication History</h1>
      <div className="flex items-center gap-4 mb-6">
        <select value={selectedPatientId} onChange={(e) => setSelectedPatientId(e.target.value)} className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] text-gray-700 outline-none focus:border-emerald-400 cursor-pointer">
          {patients.map((p) => (<option key={p.id} value={p.id}>{p.name} ({p.id})</option>))}
        </select>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><Pill className="w-5 h-5 text-emerald-600" /></div>
          <div><p className="text-[11px] text-gray-400">Current Medications</p><p className="text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{currentMeds.length}</p></div>
        </div>
        <div className="bg-white rounded-2xl p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center"><Clock className="w-5 h-5 text-gray-500" /></div>
          <div><p className="text-[11px] text-gray-400">Past Medications</p><p className="text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{pastMeds.length}</p></div>
        </div>
        <div className="bg-white rounded-2xl p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><RefreshCw className="w-5 h-5 text-blue-600" /></div>
          <div><p className="text-[11px] text-gray-400">Eligible for Refill</p><p className="text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{needsRefill.length}</p></div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 mb-4">
        <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Current Medications</h3>
        {currentMeds.length === 0 ? (<p className="text-[13px] text-gray-400">No current medications</p>) : (
          <div className="grid grid-cols-2 gap-3">
            {currentMeds.map((rx) => (
              <div key={rx.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2"><span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span><span className={`text-[11px] px-2 py-0.5 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></div>
                <p className="text-[12px] text-gray-500">{rx.dosage} · {rx.frequency} · {rx.duration}</p>
                <p className="text-[11px] text-gray-400 mt-1">{rx.instructions}</p>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50"><span className="text-[11px] text-gray-400">Refills: {rx.refillsUsed}/{rx.refills}</span><span className="text-[11px] text-gray-400">Started: {rx.createdAt}</span></div>
              </div>
            ))}
          </div>
        )}
      </div>
      {pastMeds.length > 0 && (
        <div className="bg-white rounded-2xl p-5">
          <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Past Medications</h3>
          <div className="grid grid-cols-2 gap-3">
            {pastMeds.map((rx) => (
              <div key={rx.id} className="border border-gray-100 rounded-xl p-4 opacity-60">
                <div className="flex items-center justify-between mb-2"><span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span><span className={`text-[11px] px-2 py-0.5 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></div>
                <p className="text-[12px] text-gray-500">{rx.dosage} · {rx.frequency}</p><p className="text-[11px] text-gray-400">{rx.createdAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
