import { useState } from "react";
import {
  ClipboardList,
  CheckCircle,
  Clock,
  Pencil,
  Settings,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Modal, FormField, inputClass, selectClass } from "../ui/Modal";
import { PortalLayout, type NavItem } from "../shared/PortalLayout";
import { prescriptionStatusColors, refillStatusColors } from "../../config/portal";

type Tab = "queue" | "refills" | "history" | "settings";

const navItems: NavItem[] = [
  { icon: ClipboardList, label: "Rx Queue", key: "queue" },
  { icon: RefreshCw, label: "Refill Requests", key: "refills" },
  { icon: CheckCircle, label: "Fill History", key: "history" },
  { icon: Settings, label: "Pharmacy Info", key: "settings" },
];

export function PharmacyLayout() {
  const { currentUser } = useAuth();
  const { pharmacies, prescriptions, patients, providers, updatePrescription, updatePharmacy, refillRequests, updateRefillRequest } = useData();
  const [activeTab, setActiveTab] = useState<Tab>("queue");
  const [filledIds, setFilledIds] = useState<string[]>([]);
  const [rejectedIds, setRejectedIds] = useState<string[]>([]);
  const [editingInfo, setEditingInfo] = useState(false);

  const pharmacy = pharmacies.find((p) => p.userId === currentUser?.id);
  const pharmacyRx = pharmacy ? prescriptions.filter((rx) => rx.pharmacyId === pharmacy.id) : [];
  const pendingRx = pharmacyRx.filter((rx) => rx.status === "pending" || rx.status === "sent");
  const filledRx = pharmacyRx.filter((rx) => rx.status === "filled" || rx.status === "cancelled" || rx.status === "expired");

  const handleFill = (rxId: string) => {
    setFilledIds((prev) => [...prev, rxId]);
    updatePrescription(rxId, { status: "filled" });
  };

  const handleReject = (rxId: string) => {
    setRejectedIds((prev) => [...prev, rxId]);
    updatePrescription(rxId, { status: "cancelled" });
  };

  return (
    <PortalLayout role="pharmacy" navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab}>
        {!pharmacy ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <p className="text-[16px] text-gray-400">No pharmacy record found for this account.</p>
            <p className="text-[13px] text-gray-300 mt-2">Please contact an administrator to set up your pharmacy profile.</p>
          </div>
        ) : (
        <>
        {pharmacy && (
          <div className="bg-white rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between">
              <div><h1 className="text-[22px] text-gray-900" style={{ fontWeight: 700 }}>{pharmacy.name}</h1><p className="text-[13px] text-gray-400 mt-1">{pharmacy.address} · {pharmacy.phone}</p></div>
              <div className="flex items-center gap-4">
                <div className="text-center"><p className="text-[24px] text-yellow-600" style={{ fontWeight: 600 }}>{pendingRx.length}</p><p className="text-[11px] text-gray-400">Pending</p></div>
                <div className="text-center"><p className="text-[24px] text-emerald-600" style={{ fontWeight: 600 }}>{filledRx.length}</p><p className="text-[11px] text-gray-400">Filled</p></div>
                <div className="text-center"><p className="text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{pharmacyRx.length}</p><p className="text-[11px] text-gray-400">Total</p></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "queue" ? (
          <div className="bg-white rounded-2xl p-5">
            <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}><Clock className="w-4 h-4 inline mr-2 text-yellow-500" />Pending Prescriptions ({pendingRx.length})</h3>
            {pendingRx.length === 0 ? (<p className="text-[13px] text-gray-400 text-center py-8">No pending prescriptions. All caught up!</p>) : (
              <div className="flex flex-col gap-3">{pendingRx.map((rx) => {
                const patient = patients.find((p) => p.id === rx.patientId);
                const provider = providers.find((p) => p.id === rx.providerId);
                const isFilled = filledIds.includes(rx.id);
                const isRejected = rejectedIds.includes(rx.id);
                return (
                  <div key={rx.id} className={`border rounded-xl p-4 flex items-center justify-between transition-all ${isFilled ? "border-emerald-200 bg-emerald-50" : isRejected ? "border-red-200 bg-red-50" : "border-gray-100"}`}>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication} — {rx.dosage}</span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full ${isFilled ? "bg-emerald-100 text-emerald-700" : isRejected ? "bg-red-100 text-red-700" : prescriptionStatusColors[rx.status]}`} style={{ fontWeight: 500 }}>{isFilled ? "filled" : isRejected ? "rejected" : rx.status}</span>
                      </div>
                      <p className="text-[12px] text-gray-500">Patient: {patient?.name} · Provider: {provider?.name}</p>
                      <p className="text-[11px] text-gray-400 mt-1">{rx.frequency} · {rx.duration} · {rx.instructions}</p>
                      {patient && patient.allergies.length > 0 && (
                        <div className="mt-2 flex items-center gap-1.5"><span className="text-[10px] text-red-600 bg-red-50 px-1.5 py-0.5 rounded" style={{ fontWeight: 600 }}>ALLERGIES:</span>{patient.allergies.map((a) => <span key={a} className="text-[10px] text-red-500">{a}</span>)}</div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleReject(rx.id)} disabled={isFilled || isRejected} className={`px-3 py-2 rounded-xl text-[12px] transition-colors cursor-pointer ${isRejected ? "bg-red-100 text-red-700" : "border border-red-200 text-red-600 hover:bg-red-50"}`} style={{ fontWeight: 500 }}>{isRejected ? "Rejected" : "Reject"}</button>
                      <button onClick={() => handleFill(rx.id)} disabled={isFilled || isRejected} className={`px-4 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${isFilled ? "bg-emerald-100 text-emerald-700" : "bg-orange-600 text-white hover:bg-orange-700"}`} style={{ fontWeight: 500 }}>{isFilled ? "Filled" : "Fill Rx"}</button>
                    </div>
                  </div>
                );
              })}</div>
            )}
          </div>
        ) : activeTab === "refills" ? (
          <div className="bg-white rounded-2xl p-5">
            <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}><RefreshCw className="w-4 h-4 inline mr-2 text-orange-500" />Refill Requests</h3>
            {(() => {
              const myRefills = pharmacy ? refillRequests.filter((r) => r.pharmacyId === pharmacy.id) : [];
              return myRefills.length === 0 ? (
                <p className="text-[13px] text-gray-400 text-center py-8">No refill requests for this pharmacy.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {myRefills.map((rr) => {
                    const patient = patients.find((p) => p.id === rr.patientId);
                    return (
                      <div key={rr.id} className="border border-gray-100 rounded-xl p-4 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rr.medication}</span>
                            <span className={`text-[11px] px-2 py-0.5 rounded-full ${refillStatusColors[rr.status]}`} style={{ fontWeight: 500 }}>{rr.status}</span>
                          </div>
                          <p className="text-[12px] text-gray-500">Patient: {patient?.name} · Rx: {rr.prescriptionId}</p>
                          <p className="text-[11px] text-gray-400">Requested: {rr.requestedAt}{rr.processedAt ? ` · Processed: ${rr.processedAt}` : ""}</p>
                          {rr.notes && <p className="text-[11px] text-gray-500 mt-1">{rr.notes}</p>}
                        </div>
                        {rr.status === "requested" && (
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateRefillRequest(rr.id, { status: "approved", processedAt: new Date().toISOString().split("T")[0], processedBy: pharmacy?.name || "" })} className="px-3 py-1.5 bg-emerald-600 text-white text-[12px] rounded-lg hover:bg-emerald-700 cursor-pointer" style={{ fontWeight: 500 }}>Approve</button>
                            <button onClick={() => updateRefillRequest(rr.id, { status: "denied", processedAt: new Date().toISOString().split("T")[0], processedBy: pharmacy?.name || "", notes: "Denied by pharmacy." })} className="px-3 py-1.5 bg-red-600 text-white text-[12px] rounded-lg hover:bg-red-700 cursor-pointer" style={{ fontWeight: 500 }}>Deny</button>
                          </div>
                        )}
                        {rr.status === "approved" && (
                          <button onClick={() => updateRefillRequest(rr.id, { status: "completed", processedBy: pharmacy?.name || "" })} className="px-3 py-1.5 bg-orange-600 text-white text-[12px] rounded-lg hover:bg-orange-700 cursor-pointer" style={{ fontWeight: 500 }}>Mark Complete</button>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        ) : activeTab === "history" ? (
          <div className="bg-white rounded-2xl p-5">
            <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Fill History</h3>
            <table className="w-full">
              <thead>
                <tr className="text-[11px] text-gray-400 border-b border-gray-100">
                  <th className="text-left pb-3" style={{ fontWeight: 500 }}>Rx ID</th><th className="text-left pb-3" style={{ fontWeight: 500 }}>Patient</th><th className="text-left pb-3" style={{ fontWeight: 500 }}>Medication</th><th className="text-left pb-3" style={{ fontWeight: 500 }}>Dosage</th><th className="text-left pb-3" style={{ fontWeight: 500 }}>Status</th><th className="text-left pb-3" style={{ fontWeight: 500 }}>Date</th>
                </tr>
              </thead>
              <tbody>{filledRx.map((rx) => {
                const patient = patients.find((p) => p.id === rx.patientId);
                return (
                  <tr key={rx.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 text-[12px] text-gray-400">{rx.id}</td>
                    <td className="py-3 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{patient?.name}</td>
                    <td className="py-3 text-[13px] text-gray-600">{rx.medication}</td>
                    <td className="py-3 text-[13px] text-gray-600">{rx.dosage}</td>
                    <td className="py-3"><span className={`text-[11px] px-2.5 py-1 rounded-full ${prescriptionStatusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></td>
                    <td className="py-3 text-[12px] text-gray-400">{rx.createdAt}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
        ) : (
          /* Settings Tab */
          pharmacy && (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[20px] text-gray-900" style={{ fontWeight: 700 }}>Pharmacy Information</h2>
                <button onClick={() => setEditingInfo(true)} className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-orange-700 transition-colors cursor-pointer" style={{ fontWeight: 500 }}><Pencil className="w-4 h-4" />Edit Info</button>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div><p className="text-[11px] text-gray-400 mb-1">Pharmacy Name</p><p className="text-[14px] text-gray-900">{pharmacy.name}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Type</p><p className="text-[14px] text-gray-900 capitalize">{pharmacy.type}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Address</p><p className="text-[14px] text-gray-900">{pharmacy.address}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Phone</p><p className="text-[14px] text-gray-900">{pharmacy.phone}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Fax</p><p className="text-[14px] text-gray-900">{pharmacy.fax}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Hours</p><p className="text-[14px] text-gray-900">{pharmacy.hours}</p></div>
                  <div><p className="text-[11px] text-gray-400 mb-1">Status</p><span className={`text-[12px] px-2.5 py-1 rounded-full ${pharmacy.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{pharmacy.status}</span></div>
                </div>
              </div>
              {editingInfo && (
                <PharmacyEditModal pharmacy={pharmacy} onClose={() => setEditingInfo(false)} onSave={(data) => { updatePharmacy(pharmacy.id, data); setEditingInfo(false); }} />
              )}
            </>
          )
        )}
        </>
        )}
    </PortalLayout>
  );
}

function PharmacyEditModal({ pharmacy, onClose, onSave }: { pharmacy: any; onClose: () => void; onSave: (data: any) => void }) {
  const [form, setForm] = useState({ ...pharmacy });
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  return (
    <Modal open={true} onClose={onClose} title="Edit Pharmacy Info" width="max-w-lg">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Name" className="col-span-2"><input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} /></FormField>
        <FormField label="Address" className="col-span-2"><input className={inputClass} value={form.address} onChange={(e) => set("address", e.target.value)} /></FormField>
        <FormField label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} /></FormField>
        <FormField label="Fax"><input className={inputClass} value={form.fax} onChange={(e) => set("fax", e.target.value)} /></FormField>
        <FormField label="Hours" className="col-span-2"><input className={inputClass} value={form.hours} onChange={(e) => set("hours", e.target.value)} /></FormField>
        <FormField label="Type">
          <select className={selectClass} value={form.type} onChange={(e) => set("type", e.target.value)}>
            <option value="retail">Retail</option><option value="hospital">Hospital</option><option value="mail-order">Mail Order</option>
          </select>
        </FormField>
        <FormField label="Status">
          <select className={selectClass} value={form.status} onChange={(e) => set("status", e.target.value)}>
            <option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave(form)} className="px-6 py-2.5 bg-orange-600 text-white rounded-xl text-[13px] hover:bg-orange-700 cursor-pointer" style={{ fontWeight: 500 }}>Save Changes</button>
      </div>
    </Modal>
  );
}