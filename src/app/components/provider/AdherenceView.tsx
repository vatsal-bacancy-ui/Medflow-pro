import { useData } from "../../context/DataContext";
import { getInitials } from "../../config/portal";

export function AdherenceView() {
  const { patients, prescriptions, getPatientAdherenceRate, adherenceRecords } = useData();
  const activePatients = patients.filter((p) => p.status === "active");
  const patientData = activePatients
    .map((p) => {
      const rate = getPatientAdherenceRate(p.id);
      const rxCount = prescriptions.filter((rx) => rx.patientId === p.id && rx.status === "filled").length;
      const records = adherenceRecords.filter((r) => r.patientId === p.id);
      const missed = records.filter((r) => !r.taken).length;
      return { ...p, rate, rxCount, totalRecords: records.length, missed };
    })
    .sort((a, b) => a.rate - b.rate);

  const avgRate = Math.round(patientData.reduce((a, b) => a + b.rate, 0) / (patientData.length || 1));
  const lowAdherence = patientData.filter((p) => p.rate < 70);

  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>
        Patient Adherence Tracking
      </h1>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 text-center">
          <div
            className={`text-[36px] ${avgRate >= 80 ? "text-emerald-600" : avgRate >= 60 ? "text-yellow-600" : "text-red-600"}`}
            style={{ fontWeight: 700 }}
          >
            {avgRate}%
          </div>
          <p className="text-[13px] text-gray-500 mt-1">Average Adherence</p>
        </div>
        <div className="bg-white rounded-2xl p-5 text-center">
          <div className="text-[36px] text-red-600" style={{ fontWeight: 700 }}>
            {lowAdherence.length}
          </div>
          <p className="text-[13px] text-gray-500 mt-1">Low Adherence Patients (&lt;70%)</p>
        </div>
        <div className="bg-white rounded-2xl p-5 text-center">
          <div className="text-[36px] text-blue-600" style={{ fontWeight: 700 }}>
            {activePatients.length}
          </div>
          <p className="text-[13px] text-gray-500 mt-1">Active Patients Tracked</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl p-5">
        <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>
          All Patients — Adherence Summary
        </h3>
        <table className="w-full text-[12px]">
          <thead>
            <tr className="border-b border-gray-100 text-gray-400">
              {["Patient", "Active Rx", "Doses Tracked", "Missed", "Adherence", "Status"].map((h) => (
                <th key={h} className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {patientData.map((p) => (
              <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-700 text-[10px]" style={{ fontWeight: 600 }}>
                        {getInitials(p.name)}
                      </span>
                    </div>
                    <span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>
                      {p.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-2 text-gray-600">{p.rxCount}</td>
                <td className="py-3 px-2 text-gray-600">{p.totalRecords}</td>
                <td className="py-3 px-2 text-red-500" style={{ fontWeight: 500 }}>
                  {p.missed}
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${p.rate >= 80 ? "bg-emerald-500" : p.rate >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                        style={{ width: `${p.rate}%` }}
                      />
                    </div>
                    <span
                      className={`text-[12px] ${p.rate >= 80 ? "text-emerald-600" : p.rate >= 60 ? "text-yellow-600" : "text-red-600"}`}
                      style={{ fontWeight: 600 }}
                    >
                      {p.rate}%
                    </span>
                  </div>
                </td>
                <td className="py-3 px-2">
                  {p.rate >= 80 ? (
                    <span className="text-[11px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>Good</span>
                  ) : p.rate >= 60 ? (
                    <span className="text-[11px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>At Risk</span>
                  ) : (
                    <span className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>Poor</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
