import { useState } from "react";
import {
  Pill,
  RefreshCw,
  Bell,
  Clock,
  AlertTriangle,
  User,
  Pencil,
  Activity,
  CheckCircle,
  XCircle,
  Shield,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Modal, FormField, inputClass, selectClass } from "../ui/Modal";
import { PortalLayout, type NavItem } from "../shared/PortalLayout";
import { prescriptionStatusColors } from "../../config/portal";

type Tab = "medications" | "refills" | "adherence" | "reminders" | "insurance" | "profile";

const navItems: NavItem[] = [
  { icon: Pill, label: "My Medications", key: "medications" },
  { icon: RefreshCw, label: "Request Refill", key: "refills" },
  { icon: Activity, label: "Adherence", key: "adherence" },
  { icon: Bell, label: "Reminders", key: "reminders" },
  { icon: Shield, label: "Insurance", key: "insurance" },
  { icon: User, label: "My Profile", key: "profile" },
];

export function PatientLayout() {
  const { currentUser } = useAuth();
  const { patients, prescriptions, pharmacies, updatePatient, adherenceRecords, toggleAdherence, getPatientInsurancePlan, getPatientAdherenceRate, refillRequests, addRefillRequest, generateId } = useData();
  const [activeTab, setActiveTab] = useState<Tab>("medications");
  const [editingProfile, setEditingProfile] = useState(false);

  const patient = patients.find((p) => p.userId === currentUser?.id);
  const patientRx = patient ? prescriptions.filter((rx) => rx.patientId === patient.id) : [];
  const currentMeds = patientRx.filter((rx) => ["filled", "sent", "pending"].includes(rx.status));
  const pastMeds = patientRx.filter((rx) => ["cancelled", "expired"].includes(rx.status));
  const refillEligible = currentMeds.filter((rx) => rx.refillsUsed < rx.refills && rx.status === "filled");

  const reminders = currentMeds.map((rx) => ({
    id: rx.id, medication: rx.medication, dosage: rx.dosage, frequency: rx.frequency,
    nextDue: rx.frequency.includes("Once") ? "8:00 AM" : rx.frequency.includes("Twice") ? "8:00 AM, 8:00 PM" : rx.frequency.includes("Three") ? "8:00 AM, 2:00 PM, 8:00 PM" : "As scheduled",
    instructions: rx.instructions,
  }));

  // Adherence data
  const patientAdherence = patient ? adherenceRecords.filter((r) => r.patientId === patient.id) : [];
  const adherenceRate = patient ? getPatientAdherenceRate(patient.id) : 0;
  const insurancePlan = patient ? getPatientInsurancePlan(patient.id) : undefined;

  // Refill requests for this patient
  const myRefillRequests = patient ? refillRequests.filter((r) => r.patientId === patient.id) : [];
  const requestedRxIds = myRefillRequests.filter((r) => r.status !== "completed" && r.status !== "denied").map((r) => r.prescriptionId);

  const handleRequestRefill = (rx: any) => {
    const pharmacy = pharmacies.find((p) => p.id === rx.pharmacyId);
    addRefillRequest({
      id: generateId("rr"),
      prescriptionId: rx.id,
      patientId: patient!.id,
      pharmacyId: rx.pharmacyId,
      medication: rx.medication,
      status: "requested",
      requestedAt: new Date().toISOString().split("T")[0],
    });
  };

  return (
    <PortalLayout role="patient" navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab}>
        {!patient ? (
          <div className="bg-white rounded-2xl p-12 text-center"><p className="text-[16px] text-gray-400">No patient record found.</p></div>
        ) : activeTab === "medications" ? (
          <>
            <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>My Medications</h1>
            <div className="bg-white rounded-2xl p-5 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center"><span className="text-blue-700 text-[20px]" style={{ fontWeight: 600 }}>{patient.name.split(" ").map((n) => n[0]).join("")}</span></div>
                <div><h2 className="text-[20px] text-gray-900" style={{ fontWeight: 600 }}>{patient.name}</h2><p className="text-[13px] text-gray-400">DOB: {patient.dob} · Blood Type: {patient.bloodType}</p></div>
              </div>
              {patient.allergies.length > 0 && (
                <div className="mt-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-red-500" /><span className="text-[12px] text-red-600" style={{ fontWeight: 500 }}>Allergies:</span>{patient.allergies.map((a) => (<span key={a} className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>{a}</span>))}</div>
              )}
            </div>
            <div className="bg-white rounded-2xl p-5 mb-4">
              <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Current Medications ({currentMeds.length})</h3>
              <div className="grid grid-cols-2 gap-3">
                {currentMeds.map((rx) => {
                  const pharmacy = pharmacies.find((p) => p.id === rx.pharmacyId);
                  return (
                    <div key={rx.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2"><span className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span><span className={`text-[11px] px-2.5 py-0.5 rounded-full ${prescriptionStatusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></div>
                      <p className="text-[13px] text-gray-600">{rx.dosage} · {rx.frequency}</p>
                      <p className="text-[12px] text-gray-400 mt-1">{rx.instructions}</p>
                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50"><span className="text-[11px] text-gray-400">Refills: {rx.refillsUsed}/{rx.refills}</span><span className="text-[11px] text-gray-400">{pharmacy?.name.split(" ").slice(0, 3).join(" ")}</span></div>
                    </div>
                  );
                })}
              </div>
            </div>
            {pastMeds.length > 0 && (
              <div className="bg-white rounded-2xl p-5">
                <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Past Medications ({pastMeds.length})</h3>
                <div className="grid grid-cols-2 gap-3">{pastMeds.map((rx) => (
                  <div key={rx.id} className="border border-gray-100 rounded-xl p-4 opacity-50">
                    <div className="flex items-center justify-between mb-1"><span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span><span className={`text-[11px] px-2 py-0.5 rounded-full ${prescriptionStatusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span></div>
                    <p className="text-[12px] text-gray-500">{rx.dosage} · {rx.frequency}</p>
                  </div>
                ))}</div>
              </div>
            )}
          </>
        ) : activeTab === "refills" ? (
          <>
            <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Request Refill</h1>
            <div className="bg-white rounded-2xl p-5 mb-4">
              <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Eligible for Refill ({refillEligible.length})</h3>
              {refillEligible.length === 0 ? (<p className="text-[13px] text-gray-400">No medications eligible for refill at this time.</p>) : (
                <div className="flex flex-col gap-3">{refillEligible.map((rx) => {
                  const pharmacy = pharmacies.find((p) => p.id === rx.pharmacyId);
                  const requested = requestedRxIds.includes(rx.id);
                  return (
                    <div key={rx.id} className="border border-gray-100 rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication} — {rx.dosage}</p>
                        <p className="text-[12px] text-gray-500">{rx.frequency} · Refills remaining: {rx.refills - rx.refillsUsed}</p>
                        <p className="text-[11px] text-gray-400 mt-1">Pharmacy: {pharmacy?.name}</p>
                      </div>
                      <button onClick={() => handleRequestRefill(rx)} disabled={requested} className={`px-4 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${requested ? "bg-emerald-100 text-emerald-700" : "bg-blue-600 text-white hover:bg-blue-700"}`} style={{ fontWeight: 500 }}>{requested ? "Requested" : "Request Refill"}</button>
                    </div>
                  );
                })}</div>
              )}
            </div>

            {/* Refill Request History */}
            {myRefillRequests.length > 0 && (
              <div className="bg-white rounded-2xl p-5">
                <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Refill History</h3>
                <div className="flex flex-col gap-2">
                  {myRefillRequests.map((rr) => (
                    <div key={rr.id} className="border border-gray-100 rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{rr.medication}</p>
                        <p className="text-[11px] text-gray-400">Requested: {rr.requestedAt}{rr.processedAt ? ` · Processed: ${rr.processedAt}` : ""}</p>
                      </div>
                      <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${rr.status === "completed" ? "bg-emerald-100 text-emerald-700" : rr.status === "denied" ? "bg-red-100 text-red-700" : rr.status === "approved" || rr.status === "processing" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}`} style={{ fontWeight: 500 }}>{rr.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : activeTab === "adherence" ? (
          <>
            <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Medication Adherence</h1>

            {/* Overall Score */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-white rounded-2xl p-5 text-center">
                <div className={`text-[36px] ${adherenceRate >= 80 ? "text-emerald-600" : adherenceRate >= 60 ? "text-yellow-600" : "text-red-600"}`} style={{ fontWeight: 700 }}>{adherenceRate}%</div>
                <p className="text-[13px] text-gray-500 mt-1">Overall Adherence</p>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-3">
                  <div className={`h-2 rounded-full ${adherenceRate >= 80 ? "bg-emerald-500" : adherenceRate >= 60 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${adherenceRate}%` }} />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 text-center">
                <div className="text-[36px] text-blue-600" style={{ fontWeight: 700 }}>{patientAdherence.filter((r) => r.taken).length}</div>
                <p className="text-[13px] text-gray-500 mt-1">Doses Taken</p>
                <p className="text-[11px] text-gray-400 mt-1">out of {patientAdherence.length} scheduled</p>
              </div>
              <div className="bg-white rounded-2xl p-5 text-center">
                <div className="text-[36px] text-orange-600" style={{ fontWeight: 700 }}>{patientAdherence.filter((r) => !r.taken).length}</div>
                <p className="text-[13px] text-gray-500 mt-1">Doses Missed</p>
                <p className="text-[11px] text-gray-400 mt-1">last 14 days</p>
              </div>
            </div>

            {/* Per-Medication Breakdown */}
            <div className="bg-white rounded-2xl p-5 mb-4">
              <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}><TrendingUp className="w-4 h-4 inline mr-2 text-blue-500" />Per-Medication Adherence</h3>
              <div className="flex flex-col gap-3">
                {currentMeds.filter((rx) => rx.status === "filled").map((rx) => {
                  const rxRecords = patientAdherence.filter((r) => r.prescriptionId === rx.id);
                  const rxRate = rxRecords.length > 0 ? Math.round((rxRecords.filter((r) => r.taken).length / rxRecords.length) * 100) : 0;
                  return (
                    <div key={rx.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication} {rx.dosage}</p>
                          <p className="text-[12px] text-gray-500">{rx.frequency}</p>
                        </div>
                        <span className={`text-[14px] ${rxRate >= 80 ? "text-emerald-600" : rxRate >= 60 ? "text-yellow-600" : "text-red-600"}`} style={{ fontWeight: 700 }}>{rxRate}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${rxRate >= 80 ? "bg-emerald-500" : rxRate >= 60 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${rxRate}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Daily Log */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Daily Log (Last 7 Days)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-3 text-gray-400" style={{ fontWeight: 500 }}>Date</th>
                      <th className="text-left py-2 px-3 text-gray-400" style={{ fontWeight: 500 }}>Medication</th>
                      <th className="text-center py-2 px-3 text-gray-400" style={{ fontWeight: 500 }}>Status</th>
                      <th className="text-center py-2 px-3 text-gray-400" style={{ fontWeight: 500 }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patientAdherence.slice(-49).reverse().slice(0, 21).map((record) => {
                      const rx = currentMeds.find((m) => m.id === record.prescriptionId);
                      return (
                        <tr key={record.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                          <td className="py-2 px-3 text-gray-600">{record.date}</td>
                          <td className="py-2 px-3 text-gray-900" style={{ fontWeight: 500 }}>{rx?.medication || "—"}</td>
                          <td className="py-2 px-3 text-center">
                            {record.taken ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle className="w-3.5 h-3.5" />Taken</span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-red-500"><XCircle className="w-3.5 h-3.5" />Missed</span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-center">
                            <button onClick={() => toggleAdherence(record.id)} className="text-blue-600 hover:text-blue-700 cursor-pointer text-[11px]" style={{ fontWeight: 500 }}>
                              {record.taken ? "Mark Missed" : "Mark Taken"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : activeTab === "insurance" ? (
          <>
            <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Insurance & Coverage</h1>
            {insurancePlan ? (
              <>
                <div className="bg-white rounded-2xl p-5 mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center"><Shield className="w-6 h-6 text-blue-600" /></div>
                    <div>
                      <h3 className="text-[17px] text-gray-900" style={{ fontWeight: 600 }}>{insurancePlan.name}</h3>
                      <p className="text-[13px] text-gray-500">{insurancePlan.provider} · {insurancePlan.type}</p>
                    </div>
                    <span className={`ml-auto text-[11px] px-2.5 py-0.5 rounded-full ${insurancePlan.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{insurancePlan.status}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {Object.entries(insurancePlan.copay).map(([tier, amount]) => (
                      <div key={tier} className="border border-gray-100 rounded-xl p-3 text-center">
                        <p className="text-[11px] text-gray-400">Tier {tier}</p>
                        <p className="text-[18px] text-gray-900 mt-1" style={{ fontWeight: 700 }}>${amount}</p>
                        <p className="text-[10px] text-gray-400">copay</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coverage for current meds */}
                <div className="bg-white rounded-2xl p-5">
                  <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>My Medication Coverage</h3>
                  <div className="flex flex-col gap-2">
                    {currentMeds.map((rx) => {
                      const tier = insurancePlan.formularyTier[rx.medication];
                      const copay = tier ? insurancePlan.copay[tier] : undefined;
                      const requiresPA = insurancePlan.priorAuthRequired.includes(rx.medication);
                      return (
                        <div key={rx.id} className="border border-gray-100 rounded-xl p-3 flex items-center justify-between">
                          <div>
                            <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{rx.medication} {rx.dosage}</p>
                            <p className="text-[11px] text-gray-400">{rx.frequency}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            {requiresPA && <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>PA Required</span>}
                            {tier ? (
                              <div className="text-right">
                                <span className="text-[11px] text-gray-400">Tier {tier}</span>
                                <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>${copay} copay</p>
                              </div>
                            ) : (
                              <span className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>Not Covered</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center">
                <Shield className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-[14px] text-gray-400">No insurance plan on file.</p>
                <p className="text-[12px] text-gray-300 mt-1">Contact your provider to update your insurance information.</p>
              </div>
            )}
          </>
        ) : activeTab === "reminders" ? (
          <>
            <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Reminders</h1>
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}><Bell className="w-4 h-4 inline mr-2 text-blue-500" />Today's Medication Reminders</h3>
              {reminders.length === 0 ? (<p className="text-[13px] text-gray-400">No reminders at this time.</p>) : (
                <div className="flex flex-col gap-3">{reminders.map((rem) => (
                  <div key={rem.id} className="border border-gray-100 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><Clock className="w-6 h-6 text-blue-600" /></div>
                    <div className="flex-1">
                      <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rem.medication} — {rem.dosage}</p>
                      <p className="text-[12px] text-gray-500">{rem.frequency} · Next: {rem.nextDue}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{rem.instructions}</p>
                    </div>
                  </div>
                ))}</div>
              )}
            </div>
          </>
        ) : (
          /* Profile Tab */
          <>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>My Profile</h1>
              <button onClick={() => setEditingProfile(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-blue-700 transition-colors cursor-pointer" style={{ fontWeight: 500 }}><Pencil className="w-4 h-4" />Edit Profile</button>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center"><span className="text-blue-700 text-[28px]" style={{ fontWeight: 600 }}>{patient.name.split(" ").map((n) => n[0]).join("")}</span></div>
                <div><h2 className="text-[22px] text-gray-900" style={{ fontWeight: 700 }}>{patient.name}</h2><p className="text-[13px] text-gray-400">{patient.gender} · DOB: {patient.dob}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div><p className="text-[11px] text-gray-400 mb-1">Email</p><p className="text-[14px] text-gray-900">{patient.email}</p></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Phone</p><p className="text-[14px] text-gray-900">{patient.phone}</p></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Blood Type</p><p className="text-[14px] text-gray-900">{patient.bloodType}</p></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Insurance ID</p><p className="text-[14px] text-gray-900">{patient.insuranceId}</p></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Emergency Contact</p><p className="text-[14px] text-gray-900">{patient.emergencyContact}</p></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Status</p><span className={`text-[12px] px-2.5 py-1 rounded-full ${patient.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{patient.status}</span></div>
                <div><p className="text-[11px] text-gray-400 mb-1">Allergies</p>{patient.allergies.length > 0 ? <div className="flex flex-wrap gap-1.5">{patient.allergies.map((a) => <span key={a} className="text-[12px] bg-red-100 text-red-700 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>{a}</span>)}</div> : <p className="text-[14px] text-gray-400">None</p>}</div>
                <div><p className="text-[11px] text-gray-400 mb-1">Conditions</p>{patient.conditions.length > 0 ? <div className="flex flex-wrap gap-1.5">{patient.conditions.map((c) => <span key={c} className="text-[12px] bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>{c}</span>)}</div> : <p className="text-[14px] text-gray-400">None</p>}</div>
              </div>
            </div>

            {editingProfile && (
              <ProfileEditModal patient={patient} onClose={() => setEditingProfile(false)} onSave={(data) => { updatePatient(patient.id, data); setEditingProfile(false); }} />
            )}
          </>
        )}
    </PortalLayout>
  );
}

function ProfileEditModal({ patient, onClose, onSave }: { patient: any; onClose: () => void; onSave: (data: any) => void }) {
  const [form, setForm] = useState({ ...patient });
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  return (
    <Modal open={true} onClose={onClose} title="Edit My Profile" width="max-w-lg">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} /></FormField>
        <FormField label="Email"><input className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} /></FormField>
        <FormField label="Emergency Contact" className="col-span-2"><input className={inputClass} value={form.emergencyContact} onChange={(e) => set("emergencyContact", e.target.value)} /></FormField>
        <FormField label="Insurance ID"><input className={inputClass} value={form.insuranceId} onChange={(e) => set("insuranceId", e.target.value)} /></FormField>
        <FormField label="Blood Type">
          <select className={selectClass} value={form.bloodType} onChange={(e) => set("bloodType", e.target.value)}>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bt => <option key={bt}>{bt}</option>)}</select>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave(form)} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-[13px] hover:bg-blue-700 cursor-pointer" style={{ fontWeight: 500 }}>Save Changes</button>
      </div>
    </Modal>
  );
}