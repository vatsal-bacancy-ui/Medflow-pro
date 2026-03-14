import { useState } from "react";
import {
  Search,
  ChevronRight,
  Heart,
  AlertTriangle,
  Pill,
  FileText,
  X,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";
import { useData } from "../../context/DataContext";
import { Modal, ConfirmDelete, FormField, inputClass, selectClass, textareaClass } from "../ui/Modal";
import {
  checkDrugInteractions,
  checkDrugAllergyConflict,
  type Patient,
  type DrugInteraction,
} from "../../data/seedData";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  sent: "bg-blue-100 text-blue-700",
  filled: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
  expired: "bg-gray-100 text-gray-500",
};

const emptyPatient: Omit<Patient, "id" | "userId"> = {
  name: "",
  dob: "",
  gender: "Male",
  phone: "",
  email: "",
  bloodType: "A+",
  allergies: [],
  conditions: [],
  emergencyContact: "",
  insuranceId: "",
  avatar: "",
  status: "active",
};

export function PatientsView() {
  const { patients, prescriptions, pharmacies, medications, addPatient, updatePatient, deletePatient, addPrescription, updatePrescription, deletePrescription, generateId } = useData();
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editPatient, setEditPatient] = useState<Patient | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedPatient) {
    return (
      <PatientProfile
        patient={selectedPatient}
        onBack={() => setSelectedPatient(null)}
      />
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>Patients</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-emerald-700 transition-colors cursor-pointer"
          style={{ fontWeight: 500 }}
        >
          <Plus className="w-4 h-4" /> Add Patient
        </button>
      </div>
      <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 mb-6 max-w-md">
        <Search className="w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search patients by name or ID..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {filteredPatients.map((patient) => {
          const patientRx = prescriptions.filter((rx) => rx.patientId === patient.id);
          const activeRx = patientRx.filter((rx) => ["filled", "sent", "pending"].includes(rx.status));
          return (
            <div key={patient.id} className="bg-white rounded-2xl p-5 hover:shadow-md transition-all group">
              <div className="flex items-start justify-between">
                <button onClick={() => setSelectedPatient(patient)} className="flex items-center gap-3 text-left cursor-pointer flex-1">
                  <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <span className="text-emerald-700 text-[14px]" style={{ fontWeight: 600 }}>{patient.name.split(" ").map((n) => n[0]).join("")}</span>
                  </div>
                  <div>
                    <p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{patient.name}</p>
                    <p className="text-[12px] text-gray-400">{patient.gender} · DOB: {patient.dob} · {patient.bloodType}</p>
                  </div>
                </button>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setEditPatient(patient)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer" title="Edit">
                    <Pencil className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                  <button onClick={() => setDeleteTarget(patient)} className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer" title="Delete">
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1.5">
                  <Pill className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-[12px] text-gray-500">{activeRx.length} active Rx</span>
                </div>
                {patient.allergies.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-[12px] text-orange-600">{patient.allergies.length} allerg{patient.allergies.length > 1 ? "ies" : "y"}</span>
                  </div>
                )}
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${patient.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{patient.status}</span>
              </div>
              {patient.conditions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {patient.conditions.map((cond) => (
                    <span key={cond} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{cond}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Patient Modal */}
      <PatientForm
        open={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSave={(data) => {
          const id = generateId("pat");
          const userId = generateId("user-pat");
          addPatient({ ...data, id, userId });
          setShowAddForm(false);
        }}
        title="Add New Patient"
      />

      {/* Edit Patient Modal */}
      <PatientForm
        open={!!editPatient}
        onClose={() => setEditPatient(null)}
        onSave={(data) => {
          if (editPatient) {
            updatePatient(editPatient.id, data);
            setEditPatient(null);
          }
        }}
        title="Edit Patient"
        initial={editPatient || undefined}
      />

      {/* Delete Confirmation */}
      <ConfirmDelete
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => { if (deleteTarget) deletePatient(deleteTarget.id); }}
        itemName={deleteTarget?.name || ""}
      />
    </div>
  );
}

// ========================
// Patient Form
// ========================
function PatientForm({
  open,
  onClose,
  onSave,
  title,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: Omit<Patient, "id" | "userId">) => void;
  title: string;
  initial?: Patient;
}) {
  const [form, setForm] = useState(initial ? { ...initial } : { ...emptyPatient });
  const [allergyInput, setAllergyInput] = useState("");
  const [conditionInput, setConditionInput] = useState("");

  // Reset form when modal opens with new data
  const handleOpen = () => {
    if (initial) setForm({ ...initial });
    else setForm({ ...emptyPatient });
  };

  if (!open) return null;

  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  return (
    <Modal open={open} onClose={onClose} title={title} width="max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Full Name">
          <input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="John Doe" />
        </FormField>
        <FormField label="Email">
          <input className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="john@email.com" />
        </FormField>
        <FormField label="Date of Birth">
          <input type="date" className={inputClass} value={form.dob} onChange={(e) => set("dob", e.target.value)} />
        </FormField>
        <FormField label="Gender">
          <select className={selectClass} value={form.gender} onChange={(e) => set("gender", e.target.value)}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </FormField>
        <FormField label="Phone">
          <input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(415) 555-0000" />
        </FormField>
        <FormField label="Blood Type">
          <select className={selectClass} value={form.bloodType} onChange={(e) => set("bloodType", e.target.value)}>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bt) => (
              <option key={bt}>{bt}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Insurance ID">
          <input className={inputClass} value={form.insuranceId} onChange={(e) => set("insuranceId", e.target.value)} placeholder="INS-XXXXX" />
        </FormField>
        <FormField label="Status">
          <select className={selectClass} value={form.status} onChange={(e) => set("status", e.target.value as any)}>
            <option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
        </FormField>
        <FormField label="Emergency Contact" className="col-span-2">
          <input className={inputClass} value={form.emergencyContact} onChange={(e) => set("emergencyContact", e.target.value)} placeholder="Name - Phone" />
        </FormField>
        <FormField label="Allergies" className="col-span-1">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {form.allergies.map((a: string) => (
              <span key={a} className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                {a}
                <button onClick={() => set("allergies", form.allergies.filter((x: string) => x !== a))} className="cursor-pointer"><X className="w-3 h-3" /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input className={inputClass} value={allergyInput} onChange={(e) => setAllergyInput(e.target.value)} placeholder="Add allergy" onKeyDown={(e) => { if (e.key === "Enter" && allergyInput.trim()) { set("allergies", [...form.allergies, allergyInput.trim()]); setAllergyInput(""); } }} />
            <button onClick={() => { if (allergyInput.trim()) { set("allergies", [...form.allergies, allergyInput.trim()]); setAllergyInput(""); } }} className="px-3 py-2 bg-red-50 text-red-600 rounded-xl text-[12px] hover:bg-red-100 cursor-pointer whitespace-nowrap" style={{ fontWeight: 500 }}>+ Add</button>
          </div>
        </FormField>
        <FormField label="Conditions" className="col-span-1">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {form.conditions.map((c: string) => (
              <span key={c} className="text-[11px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                {c}
                <button onClick={() => set("conditions", form.conditions.filter((x: string) => x !== c))} className="cursor-pointer"><X className="w-3 h-3" /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input className={inputClass} value={conditionInput} onChange={(e) => setConditionInput(e.target.value)} placeholder="Add condition" onKeyDown={(e) => { if (e.key === "Enter" && conditionInput.trim()) { set("conditions", [...form.conditions, conditionInput.trim()]); setConditionInput(""); } }} />
            <button onClick={() => { if (conditionInput.trim()) { set("conditions", [...form.conditions, conditionInput.trim()]); setConditionInput(""); } }} className="px-3 py-2 bg-blue-50 text-blue-600 rounded-xl text-[12px] hover:bg-blue-100 cursor-pointer whitespace-nowrap" style={{ fontWeight: 500 }}>+ Add</button>
          </div>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button
          onClick={() => onSave(form)}
          disabled={!form.name || !form.email || !form.dob}
          className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[13px] hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          style={{ fontWeight: 500 }}
        >
          {initial ? "Save Changes" : "Add Patient"}
        </button>
      </div>
    </Modal>
  );
}

// ========================
// Patient Profile (with Rx CRUD)
// ========================
function PatientProfile({ patient, onBack }: { patient: Patient; onBack: () => void }) {
  const { prescriptions, pharmacies, medications, providers, addPrescription, updatePrescription, deletePrescription, generateId, updatePatient } = useData();
  const [showRxForm, setShowRxForm] = useState(false);
  const [editRx, setEditRx] = useState<any>(null);
  const [deleteRxTarget, setDeleteRxTarget] = useState<any>(null);
  const [editingPatient, setEditingPatient] = useState(false);

  const patientRx = prescriptions.filter((rx) => rx.patientId === patient.id);
  const activeRx = patientRx.filter((rx) => ["filled", "sent", "pending"].includes(rx.status));
  const pastRx = patientRx.filter((rx) => ["cancelled", "expired"].includes(rx.status));

  return (
    <div>
      <button onClick={onBack} className="text-[13px] text-emerald-600 flex items-center gap-1 mb-4 cursor-pointer hover:text-emerald-500 transition-colors" style={{ fontWeight: 500 }}>
        <ChevronRight className="w-4 h-4 rotate-180" /> Back to Patients
      </button>

      {/* Patient Header */}
      <div className="bg-white rounded-2xl p-6 mb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="text-emerald-700 text-[22px]" style={{ fontWeight: 600 }}>{patient.name.split(" ").map((n) => n[0]).join("")}</span>
            </div>
            <div>
              <h2 className="text-[22px] text-gray-900" style={{ fontWeight: 700 }}>{patient.name}</h2>
              <p className="text-[13px] text-gray-400">{patient.gender} · DOB: {patient.dob} · Blood Type: {patient.bloodType}</p>
              <p className="text-[13px] text-gray-400">ID: {patient.id} · Insurance: {patient.insuranceId}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setEditingPatient(true)} className="flex items-center gap-2 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-[13px] hover:bg-gray-50 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
              <Pencil className="w-4 h-4" /> Edit
            </button>
            <button onClick={() => setShowRxForm(true)} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-emerald-700 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>
              <Plus className="w-4 h-4" /> New Prescription
            </button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-red-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><AlertTriangle className="w-4 h-4 text-red-500" /><span className="text-[13px] text-red-700" style={{ fontWeight: 600 }}>Allergies</span></div>
            {patient.allergies.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">{patient.allergies.map((a) => (<span key={a} className="text-[12px] bg-red-100 text-red-700 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>{a}</span>))}</div>
            ) : (<p className="text-[12px] text-red-400">No known allergies</p>)}
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><Heart className="w-4 h-4 text-blue-500" /><span className="text-[13px] text-blue-700" style={{ fontWeight: 600 }}>Conditions</span></div>
            <div className="flex flex-wrap gap-1.5">{patient.conditions.map((c) => (<span key={c} className="text-[12px] bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full" style={{ fontWeight: 500 }}>{c}</span>))}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><FileText className="w-4 h-4 text-gray-500" /><span className="text-[13px] text-gray-700" style={{ fontWeight: 600 }}>Contact</span></div>
            <p className="text-[12px] text-gray-600">{patient.phone}</p>
            <p className="text-[12px] text-gray-600">{patient.email}</p>
            <p className="text-[12px] text-gray-500 mt-1">Emergency: {patient.emergencyContact}</p>
          </div>
        </div>
      </div>

      {/* Active Medications */}
      <div className="bg-white rounded-2xl p-5 mb-4">
        <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Active Medications ({activeRx.length})</h3>
        <div className="grid grid-cols-2 gap-3">
          {activeRx.map((rx) => (
            <div key={rx.id} className="border border-gray-100 rounded-xl p-4 hover:border-emerald-200 transition-colors group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span>
                <div className="flex items-center gap-1">
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span>
                  <button onClick={() => setEditRx(rx)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity" title="Edit"><Pencil className="w-3 h-3 text-gray-400" /></button>
                  <button onClick={() => setDeleteRxTarget(rx)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity" title="Delete"><Trash2 className="w-3 h-3 text-red-400" /></button>
                </div>
              </div>
              <p className="text-[12px] text-gray-500">{rx.dosage} · {rx.frequency}</p>
              <p className="text-[12px] text-gray-400 mt-1">{rx.instructions}</p>
              <div className="flex items-center justify-between mt-3"><span className="text-[11px] text-gray-400">Refills: {rx.refillsUsed}/{rx.refills}</span><span className="text-[11px] text-gray-400">{rx.createdAt}</span></div>
            </div>
          ))}
        </div>
      </div>

      {pastRx.length > 0 && (
        <div className="bg-white rounded-2xl p-5">
          <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Past Medications ({pastRx.length})</h3>
          <div className="grid grid-cols-2 gap-3">
            {pastRx.map((rx) => (
              <div key={rx.id} className="border border-gray-100 rounded-xl p-4 opacity-60 group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{rx.medication}</span>
                  <div className="flex items-center gap-1">
                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${statusColors[rx.status]}`} style={{ fontWeight: 500 }}>{rx.status}</span>
                    <button onClick={() => setDeleteRxTarget(rx)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3 h-3 text-red-400" /></button>
                  </div>
                </div>
                <p className="text-[12px] text-gray-500">{rx.dosage} · {rx.frequency}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Prescription */}
      <PrescriptionForm
        open={showRxForm || !!editRx}
        onClose={() => { setShowRxForm(false); setEditRx(null); }}
        patient={patient}
        initial={editRx}
        onSave={(data) => {
          if (editRx) {
            updatePrescription(editRx.id, data);
            setEditRx(null);
          } else {
            const id = generateId("rx");
            addPrescription({ ...data, id } as any);
            setShowRxForm(false);
          }
        }}
      />

      {/* Delete Rx Confirm */}
      <ConfirmDelete
        open={!!deleteRxTarget}
        onClose={() => setDeleteRxTarget(null)}
        onConfirm={() => { if (deleteRxTarget) deletePrescription(deleteRxTarget.id); }}
        itemName={deleteRxTarget ? `${deleteRxTarget.medication} (${deleteRxTarget.id})` : ""}
      />

      {/* Edit Patient Modal (inline) */}
      {editingPatient && (
        <PatientEditModal
          patient={patient}
          onClose={() => setEditingPatient(false)}
          onSave={(data) => {
            updatePatient(patient.id, data);
            setEditingPatient(false);
          }}
        />
      )}
    </div>
  );
}

// ========================
// Prescription Form
// ========================
function PrescriptionForm({
  open,
  onClose,
  patient,
  initial,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  patient: Patient;
  initial?: any;
  onSave: (data: any) => void;
}) {
  const { medications, pharmacies, prescriptions, providers } = useData();
  const [drugSearch, setDrugSearch] = useState(initial?.medication || "");
  const [drugName, setDrugName] = useState(initial?.medication || "");
  const [dosage, setDosage] = useState(initial?.dosage || "");
  const [frequency, setFrequency] = useState(initial?.frequency || "");
  const [duration, setDuration] = useState(initial?.duration || "");
  const [instructions, setInstructions] = useState(initial?.instructions || "");
  const [selectedPharmacy, setSelectedPharmacy] = useState(initial?.pharmacyId || "");
  const [status, setStatus] = useState(initial?.status || "pending");
  const [refills, setRefills] = useState(initial?.refills?.toString() || "3");
  const [showDrugList, setShowDrugList] = useState(false);
  const [interactionWarnings, setInteractionWarnings] = useState<DrugInteraction[]>([]);
  const [allergyWarning, setAllergyWarning] = useState<string | null>(null);

  const activePharmacies = pharmacies.filter((p) => p.status === "active");
  const currentMeds = prescriptions.filter((rx) => rx.patientId === patient.id && ["filled", "sent", "pending"].includes(rx.status)).map((rx) => rx.medication);
  const filteredMeds = medications.filter((m) => m.name.toLowerCase().includes(drugSearch.toLowerCase()) || m.genericName.toLowerCase().includes(drugSearch.toLowerCase()));

  const handleDrugSelect = (med: any) => {
    setDrugName(med.name);
    setDrugSearch(med.name);
    setShowDrugList(false);
    setDosage(med.strengths[0] || "");
    const warnings: DrugInteraction[] = [];
    for (const currentMed of currentMeds) {
      const interactions = checkDrugInteractions(med.name, currentMed);
      warnings.push(...interactions);
    }
    setInteractionWarnings(warnings);
    const allergyCheck = checkDrugAllergyConflict(med.name, patient.allergies);
    setAllergyWarning(allergyCheck.hasConflict ? `ALLERGY CONFLICT: ${med.name} conflicts with allergy to ${allergyCheck.allergy}` : null);
  };

  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit Prescription" : `New Prescription for ${patient.name}`} width="max-w-2xl">
      {allergyWarning && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <p className="text-[13px] text-red-700" style={{ fontWeight: 600 }}>{allergyWarning}</p>
          <p className="text-[12px] text-red-500 mt-1">Do NOT prescribe this medication.</p>
        </div>
      )}
      {interactionWarnings.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
          <p className="text-[13px] text-orange-700 mb-2" style={{ fontWeight: 600 }}><AlertTriangle className="w-4 h-4 inline mr-1" />Drug Interaction Alerts ({interactionWarnings.length})</p>
          {interactionWarnings.map((w) => (
            <div key={w.id} className="mb-2 last:mb-0">
              <p className="text-[12px] text-orange-800" style={{ fontWeight: 500 }}>{w.drug1} + {w.drug2} <span className={`ml-1 px-1.5 py-0.5 rounded text-[10px] ${w.severity === "severe" ? "bg-red-100 text-red-700" : w.severity === "moderate" ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"}`} style={{ fontWeight: 600 }}>{w.severity.toUpperCase()}</span></p>
              <p className="text-[11px] text-orange-600">{w.recommendation}</p>
            </div>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Drug Name">
          <div className="relative">
            <input className={inputClass} value={drugSearch} onChange={(e) => { setDrugSearch(e.target.value); setShowDrugList(true); }} onFocus={() => setShowDrugList(true)} placeholder="Search medication..." />
            {showDrugList && drugSearch && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto z-10">
                {filteredMeds.slice(0, 10).map((med) => (
                  <button key={med.id} onClick={() => handleDrugSelect(med)} className="w-full text-left px-4 py-2.5 hover:bg-emerald-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0">
                    <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{med.name}</p>
                    <p className="text-[11px] text-gray-400">{med.genericName} · {med.category}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </FormField>
        <FormField label="Dosage"><input className={inputClass} value={dosage} onChange={(e) => setDosage(e.target.value)} placeholder="e.g. 10mg" /></FormField>
        <FormField label="Frequency">
          <select className={selectClass} value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option value="">Select frequency</option>
            <option value="Once daily">Once daily</option><option value="Twice daily">Twice daily</option>
            <option value="Three times daily">Three times daily</option><option value="Every 6 hours">Every 6 hours</option>
            <option value="Every 8 hours">Every 8 hours</option><option value="As needed">As needed (PRN)</option><option value="At bedtime">At bedtime</option>
          </select>
        </FormField>
        <FormField label="Duration">
          <select className={selectClass} value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="">Select duration</option>
            <option value="5 days">5 days</option><option value="7 days">7 days</option><option value="14 days">14 days</option>
            <option value="30 days">30 days</option><option value="60 days">60 days</option><option value="90 days">90 days</option>
          </select>
        </FormField>
        <FormField label="Refills"><input type="number" className={inputClass} value={refills} onChange={(e) => setRefills(e.target.value)} min="0" max="12" /></FormField>
        {initial && (
          <FormField label="Status">
            <select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="pending">Pending</option><option value="sent">Sent</option><option value="filled">Filled</option><option value="cancelled">Cancelled</option><option value="expired">Expired</option>
            </select>
          </FormField>
        )}
        <FormField label="Instructions" className="col-span-2">
          <textarea className={textareaClass} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Special instructions..." rows={2} />
        </FormField>
        <FormField label="Pharmacy" className="col-span-2">
          <select className={selectClass} value={selectedPharmacy} onChange={(e) => setSelectedPharmacy(e.target.value)}>
            <option value="">Select a pharmacy...</option>
            {activePharmacies.map((ph) => (<option key={ph.id} value={ph.id}>{ph.name} — {ph.address}</option>))}
          </select>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button
          onClick={() => {
            onSave({
              patientId: patient.id,
              providerId: providers[0]?.id || "prov-001",
              pharmacyId: selectedPharmacy,
              medication: drugName,
              dosage,
              frequency,
              duration,
              instructions,
              status: initial ? status : "pending",
              createdAt: initial?.createdAt || new Date().toISOString().split("T")[0],
              refills: parseInt(refills) || 3,
              refillsUsed: initial?.refillsUsed || 0,
            });
          }}
          disabled={!drugName || !dosage || !frequency || !selectedPharmacy || !!allergyWarning}
          className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[13px] hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          style={{ fontWeight: 500 }}
        >
          {initial ? "Save Changes" : "Send Prescription"}
        </button>
      </div>
    </Modal>
  );
}

// ========================
// Patient Edit Modal
// ========================
function PatientEditModal({ patient, onClose, onSave }: { patient: Patient; onClose: () => void; onSave: (data: Partial<Patient>) => void }) {
  const [form, setForm] = useState({ ...patient });
  const [allergyInput, setAllergyInput] = useState("");
  const [conditionInput, setConditionInput] = useState("");
  const set = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }));

  return (
    <Modal open={true} onClose={onClose} title="Edit Patient" width="max-w-2xl">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Full Name"><input className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} /></FormField>
        <FormField label="Email"><input className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} /></FormField>
        <FormField label="Date of Birth"><input type="date" className={inputClass} value={form.dob} onChange={(e) => set("dob", e.target.value)} /></FormField>
        <FormField label="Gender"><select className={selectClass} value={form.gender} onChange={(e) => set("gender", e.target.value)}><option>Male</option><option>Female</option><option>Other</option></select></FormField>
        <FormField label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} /></FormField>
        <FormField label="Blood Type"><select className={selectClass} value={form.bloodType} onChange={(e) => set("bloodType", e.target.value)}>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bt => <option key={bt}>{bt}</option>)}</select></FormField>
        <FormField label="Insurance ID"><input className={inputClass} value={form.insuranceId} onChange={(e) => set("insuranceId", e.target.value)} /></FormField>
        <FormField label="Status"><select className={selectClass} value={form.status} onChange={(e) => set("status", e.target.value as any)}><option value="active">Active</option><option value="inactive">Inactive</option></select></FormField>
        <FormField label="Emergency Contact" className="col-span-2"><input className={inputClass} value={form.emergencyContact} onChange={(e) => set("emergencyContact", e.target.value)} /></FormField>
        <FormField label="Allergies">
          <div className="flex flex-wrap gap-1.5 mb-2">{form.allergies.map((a: string) => (<span key={a} className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full flex items-center gap-1">{a}<button onClick={() => set("allergies", form.allergies.filter((x: string) => x !== a))} className="cursor-pointer"><X className="w-3 h-3" /></button></span>))}</div>
          <div className="flex gap-2"><input className={inputClass} value={allergyInput} onChange={(e) => setAllergyInput(e.target.value)} placeholder="Add allergy" onKeyDown={(e) => { if (e.key === "Enter" && allergyInput.trim()) { set("allergies", [...form.allergies, allergyInput.trim()]); setAllergyInput(""); }}} /><button onClick={() => { if (allergyInput.trim()) { set("allergies", [...form.allergies, allergyInput.trim()]); setAllergyInput(""); }}} className="px-3 py-2 bg-red-50 text-red-600 rounded-xl text-[12px] hover:bg-red-100 cursor-pointer whitespace-nowrap" style={{ fontWeight: 500 }}>+ Add</button></div>
        </FormField>
        <FormField label="Conditions">
          <div className="flex flex-wrap gap-1.5 mb-2">{form.conditions.map((c: string) => (<span key={c} className="text-[11px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex items-center gap-1">{c}<button onClick={() => set("conditions", form.conditions.filter((x: string) => x !== c))} className="cursor-pointer"><X className="w-3 h-3" /></button></span>))}</div>
          <div className="flex gap-2"><input className={inputClass} value={conditionInput} onChange={(e) => setConditionInput(e.target.value)} placeholder="Add condition" onKeyDown={(e) => { if (e.key === "Enter" && conditionInput.trim()) { set("conditions", [...form.conditions, conditionInput.trim()]); setConditionInput(""); }}} /><button onClick={() => { if (conditionInput.trim()) { set("conditions", [...form.conditions, conditionInput.trim()]); setConditionInput(""); }}} className="px-3 py-2 bg-blue-50 text-blue-600 rounded-xl text-[12px] hover:bg-blue-100 cursor-pointer whitespace-nowrap" style={{ fontWeight: 500 }}>+ Add</button></div>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave(form)} className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[13px] hover:bg-emerald-700 cursor-pointer" style={{ fontWeight: 500 }}>Save Changes</button>
      </div>
    </Modal>
  );
}
