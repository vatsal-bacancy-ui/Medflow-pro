import { useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { useData } from "../../context/DataContext";
import { Modal, ConfirmDelete, FormField, inputClass, selectClass, textareaClass } from "../ui/Modal";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  sent: "bg-blue-100 text-blue-700",
  filled: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-gray-100 text-gray-500",
};

export function PrescriptionsView() {
  const { prescriptions, patients, pharmacies, updatePrescription, deletePrescription } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editRx, setEditRx] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const filtered = prescriptions
    .filter((rx) => {
      const patient = patients.find((p) => p.id === rx.patientId);
      const matchSearch =
        rx.medication.toLowerCase().includes(search.toLowerCase()) ||
        patient?.name.toLowerCase().includes(search.toLowerCase()) ||
        rx.id.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || rx.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const statusCounts = {
    all: prescriptions.length,
    pending: prescriptions.filter((r) => r.status === "pending").length,
    sent: prescriptions.filter((r) => r.status === "sent").length,
    filled: prescriptions.filter((r) => r.status === "filled").length,
    cancelled: prescriptions.filter((r) => r.status === "cancelled").length,
    expired: prescriptions.filter((r) => r.status === "expired").length,
  };

  return (
    <div>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Prescriptions</h1>
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-2.5 flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search by medication, patient, or Rx ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400" />
        </div>
        <div className="flex items-center gap-1 bg-white rounded-xl px-2 py-1">
          {(["all", "pending", "sent", "filled", "cancelled", "expired"] as const).map((status) => (
            <button key={status} onClick={() => setStatusFilter(status)} className={`text-[12px] px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${statusFilter === status ? "bg-emerald-600 text-white" : "text-gray-500 hover:bg-gray-100"}`} style={{ fontWeight: statusFilter === status ? 500 : 400 }}>
              {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
            </button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[11px] text-gray-400 border-b border-gray-100">
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Rx ID</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Patient</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Medication</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Dosage</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Frequency</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Status</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Date</th>
              <th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((rx) => {
              const patient = patients.find((p) => p.id === rx.patientId);
              return (
                <tr key={rx.id} className="border-b border-gray-50 hover:bg-gray-50/50 group">
                  <td className="py-3 px-2 text-[12px] text-gray-400">{rx.id}</td>
                  <td className="py-3 px-2 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{patient?.name}</td>
                  <td className="py-3 px-2 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{rx.medication}</td>
                  <td className="py-3 px-2 text-[13px] text-gray-600">{rx.dosage}</td>
                  <td className="py-3 px-2 text-[12px] text-gray-500">{rx.frequency}</td>
                  <td className="py-3 px-2"><span className={`text-[11px] px-2.5 py-1 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></td>
                  <td className="py-3 px-2 text-[12px] text-gray-400">{rx.createdAt}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditRx(rx)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button>
                      <button onClick={() => setDeleteTarget(rx)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12"><p className="text-[14px] text-gray-400">No prescriptions found</p></div>}
      </div>

      {/* Edit Rx Modal */}
      {editRx && (
        <Modal open={!!editRx} onClose={() => setEditRx(null)} title={`Edit ${editRx.medication}`}>
          <RxEditForm rx={editRx} onClose={() => setEditRx(null)} onSave={(data) => { updatePrescription(editRx.id, data); setEditRx(null); }} />
        </Modal>
      )}

      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deletePrescription(deleteTarget.id); }} itemName={deleteTarget ? `${deleteTarget.medication} (${deleteTarget.id})` : ""} />
    </div>
  );
}

function RxEditForm({ rx, onClose, onSave }: { rx: any; onClose: () => void; onSave: (data: any) => void }) {
  const [dosage, setDosage] = useState(rx.dosage);
  const [frequency, setFrequency] = useState(rx.frequency);
  const [duration, setDuration] = useState(rx.duration);
  const [instructions, setInstructions] = useState(rx.instructions);
  const [status, setStatus] = useState(rx.status);
  const [refills, setRefills] = useState(rx.refills.toString());

  return (
    <div className="grid grid-cols-2 gap-4">
      <FormField label="Medication"><input className={inputClass} value={rx.medication} disabled /></FormField>
      <FormField label="Dosage"><input className={inputClass} value={dosage} onChange={(e) => setDosage(e.target.value)} /></FormField>
      <FormField label="Frequency">
        <select className={selectClass} value={frequency} onChange={(e) => setFrequency(e.target.value)}>
          <option value="Once daily">Once daily</option><option value="Twice daily">Twice daily</option>
          <option value="Three times daily">Three times daily</option><option value="Every 6 hours">Every 6 hours</option>
          <option value="As needed">As needed</option><option value="At bedtime">At bedtime</option>
        </select>
      </FormField>
      <FormField label="Duration">
        <select className={selectClass} value={duration} onChange={(e) => setDuration(e.target.value)}>
          <option value="5 days">5 days</option><option value="7 days">7 days</option><option value="14 days">14 days</option>
          <option value="30 days">30 days</option><option value="60 days">60 days</option><option value="90 days">90 days</option>
        </select>
      </FormField>
      <FormField label="Status">
        <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option><option value="sent">Sent</option><option value="filled">Filled</option><option value="cancelled">Cancelled</option><option value="expired">Expired</option>
        </select>
      </FormField>
      <FormField label="Refills"><input type="number" className={inputClass} value={refills} onChange={(e) => setRefills(e.target.value)} min="0" max="12" /></FormField>
      <FormField label="Instructions" className="col-span-2"><textarea className={textareaClass} value={instructions} onChange={(e) => setInstructions(e.target.value)} rows={2} /></FormField>
      <div className="col-span-2 flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ dosage, frequency, duration, instructions, status, refills: parseInt(refills) || 0 })} className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[13px] hover:bg-emerald-700 cursor-pointer" style={{ fontWeight: 500 }}>Save Changes</button>
      </div>
    </div>
  );
}
