import { useState } from "react";
import {
  Pill,
  LayoutDashboard,
  Users,
  ShieldCheck,
  FileText,
  Search,
  Stethoscope,
  Building2,
  User,
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  Activity,
  Shield,
  RefreshCw,
  BarChart3,
  Bell,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Modal, ConfirmDelete, FormField, inputClass, selectClass, textareaClass } from "../ui/Modal";
import { PortalLayout, type NavItem } from "../shared/PortalLayout";
import { auditActionColors } from "../../config/portal";
import type { UserRole } from "../../data/seedData";

type Tab = "overview" | "users" | "providers" | "pharmacies" | "medications" | "interactions" | "prior_auth" | "alerts" | "refills" | "insurance" | "reporting" | "audit";

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Overview", key: "overview" },
  { icon: Users, label: "Users", key: "users" },
  { icon: Stethoscope, label: "Providers", key: "providers" },
  { icon: Building2, label: "Pharmacies", key: "pharmacies" },
  { icon: Pill, label: "Medications", key: "medications" },
  { icon: AlertTriangle, label: "Interactions", key: "interactions" },
  { icon: Shield, label: "Insurance", key: "insurance" },
  { icon: FileText, label: "Prior Auth", key: "prior_auth" },
  { icon: Bell, label: "Clinical Alerts", key: "alerts" },
  { icon: RefreshCw, label: "Refill Requests", key: "refills" },
  { icon: BarChart3, label: "Reporting", key: "reporting" },
  { icon: Activity, label: "Audit Logs", key: "audit" },
];

const actionTypeColors = auditActionColors;

export function AdminLayout() {
  const { currentUser } = useAuth();
  const data = useData();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  return (
    <PortalLayout role="admin" navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "users" && <UsersTab />}
        {activeTab === "providers" && <ProvidersTab />}
        {activeTab === "pharmacies" && <PharmaciesTab />}
        {activeTab === "medications" && <MedicationsTab />}
        {activeTab === "interactions" && <InteractionsTab />}
        {activeTab === "insurance" && <InsuranceTab />}
        {activeTab === "prior_auth" && <PriorAuthTab />}
        {activeTab === "alerts" && <ClinicalAlertsTab />}
        {activeTab === "refills" && <RefillRequestsTab />}
        {activeTab === "reporting" && <ReportingTab />}
        {activeTab === "audit" && <AuditTab />}
    </PortalLayout>
  );
}

// ======================== OVERVIEW ========================
function OverviewTab() {
  const { users, providers, patients, pharmacies, prescriptions, medications, drugInteractions, insurancePlans, priorAuthorizations, clinicalAlerts, refillRequests, auditLogs } = useData();
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>System Overview</h1>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Users", value: users.length, icon: Users, color: "bg-purple-50 text-purple-600" },
          { label: "Providers", value: providers.length, icon: Stethoscope, color: "bg-emerald-50 text-emerald-600" },
          { label: "Patients", value: patients.length, icon: User, color: "bg-blue-50 text-blue-600" },
          { label: "Pharmacies", value: pharmacies.length, icon: Building2, color: "bg-orange-50 text-orange-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
            <p className="text-[11px] text-gray-400">{s.label}</p><p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Prescriptions", value: prescriptions.length },
          { label: "Medications", value: medications.length },
          { label: "Interaction Rules", value: drugInteractions.length },
          { label: "Insurance Plans", value: insurancePlans.length },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400 mb-1">{s.label}</p><p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{s.value}</p></div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Prior Authorizations", value: priorAuthorizations.length, color: "text-orange-600" },
          { label: "Active Alerts", value: clinicalAlerts.filter((a) => a.status === "active").length, color: "text-red-600" },
          { label: "Refill Requests", value: refillRequests.filter((r) => r.status === "requested").length, color: "text-blue-600" },
          { label: "Audit Log Entries", value: auditLogs.length, color: "text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400 mb-1">{s.label}</p><p className={`text-[28px] ${s.color}`} style={{ fontWeight: 600 }}>{s.value}</p></div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-5">
        <h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Prescription Status Breakdown</h3>
        <div className="flex gap-4">
          {(["pending", "sent", "filled", "cancelled", "expired"] as const).map((status) => {
            const count = prescriptions.filter((r) => r.status === status).length;
            const pct = prescriptions.length ? Math.round((count / prescriptions.length) * 100) : 0;
            const colors: Record<string, string> = { pending: "bg-yellow-500", sent: "bg-blue-500", filled: "bg-emerald-500", cancelled: "bg-red-500", expired: "bg-gray-400" };
            return (
              <div key={status} className="flex-1">
                <div className="flex items-center justify-between mb-2"><span className="text-[12px] text-gray-600 capitalize">{status}</span><span className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>{count}</span></div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${colors[status]}`} style={{ width: `${pct}%` }} /></div>
                <p className="text-[11px] text-gray-400 mt-1">{pct}%</p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ======================== USERS ========================
function UsersTab() {
  const { users, addUser, updateUser, deleteUser, generateId } = useData();
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const filtered = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.role.includes(search.toLowerCase()));
  const roleColors: Record<string, string> = { provider: "bg-emerald-100 text-emerald-700", patient: "bg-blue-100 text-blue-700", pharmacy: "bg-orange-100 text-orange-700", admin: "bg-purple-100 text-purple-700" };
  const roleIcons: Record<string, any> = { provider: Stethoscope, patient: User, pharmacy: Building2, admin: ShieldCheck };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>User Management</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-purple-700 cursor-pointer" style={{ fontWeight: 500 }}><Plus className="w-4 h-4" />Add User</button>
      </div>
      <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 mb-6 max-w-md">
        <Search className="w-4 h-4 text-gray-400" /><input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400" />
      </div>
      <div className="bg-white rounded-2xl p-5">
        <table className="w-full">
          <thead><tr className="text-[11px] text-gray-400 border-b border-gray-100"><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>User</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Email</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Role</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>ID</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Actions</th></tr></thead>
          <tbody>{filtered.map((user) => {
            const RoleIcon = roleIcons[user.role] || User;
            return (
              <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 group">
                <td className="py-3 px-2"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><RoleIcon className="w-4 h-4 text-gray-500" /></div><span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{user.name}</span></div></td>
                <td className="py-3 px-2 text-[13px] text-gray-500">{user.email}</td>
                <td className="py-3 px-2"><span className={`text-[11px] px-2.5 py-1 rounded-full ${roleColors[user.role]}`} style={{ fontWeight: 500 }}>{user.role}</span></td>
                <td className="py-3 px-2 text-[12px] text-gray-400">{user.id}</td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEditTarget(user)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button>
                    <button onClick={() => setDeleteTarget(user)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
                  </div>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>

      {/* Add User */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add User">
        <UserForm onSave={(d) => { addUser({ ...d, id: generateId("user") }); setShowAdd(false); }} onClose={() => setShowAdd(false)} />
      </Modal>

      {/* Edit User */}
      {editTarget && (
        <Modal open={true} onClose={() => setEditTarget(null)} title="Edit User">
          <UserForm initial={editTarget} onSave={(d) => { updateUser(editTarget.id, d); setEditTarget(null); }} onClose={() => setEditTarget(null)} />
        </Modal>
      )}

      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deleteUser(deleteTarget.id); }} itemName={deleteTarget?.name || ""} />
    </>
  );
}

function UserForm({ initial, onSave, onClose }: { initial?: any; onSave: (d: any) => void; onClose: () => void }) {
  const [name, setName] = useState(initial?.name || "");
  const [email, setEmail] = useState(initial?.email || "");
  const [role, setRole] = useState<UserRole>(initial?.role || "patient");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></FormField>
        <FormField label="Email"><input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" /></FormField>
        <FormField label="Role" className="col-span-2">
          <select className={selectClass} value={role} onChange={(e) => setRole(e.target.value as UserRole)}><option value="provider">Provider</option><option value="patient">Patient</option><option value="pharmacy">Pharmacy</option><option value="admin">Admin</option></select>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ name, email, role })} disabled={!name || !email} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-[13px] hover:bg-purple-700 disabled:opacity-40 cursor-pointer" style={{ fontWeight: 500 }}>{initial ? "Save" : "Add User"}</button>
      </div>
    </>
  );
}

// ======================== PROVIDERS ========================
function ProvidersTab() {
  const { providers, addProvider, updateProvider, deleteProvider, generateId } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>Providers</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-purple-700 cursor-pointer" style={{ fontWeight: 500 }}><Plus className="w-4 h-4" />Add Provider</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {providers.map((prov) => (
          <div key={prov.id} className="bg-white rounded-2xl p-5 group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center"><span className="text-emerald-700 text-[15px]" style={{ fontWeight: 600 }}>{prov.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</span></div>
                <div><p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{prov.name}</p><p className="text-[12px] text-gray-400">{prov.specialty} · {prov.department}</p><p className="text-[11px] text-gray-400">License: {prov.licenseNumber} · {prov.phone}</p></div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setEditTarget(prov)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button>
                <button onClick={() => setDeleteTarget(prov)} className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Provider">
        <ProviderForm onSave={(d) => { const id = generateId("prov"); addProvider({ ...d, id, userId: generateId("user-prov"), avatar: "" }); setShowAdd(false); }} onClose={() => setShowAdd(false)} />
      </Modal>
      {editTarget && <Modal open={true} onClose={() => setEditTarget(null)} title="Edit Provider"><ProviderForm initial={editTarget} onSave={(d) => { updateProvider(editTarget.id, d); setEditTarget(null); }} onClose={() => setEditTarget(null)} /></Modal>}
      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deleteProvider(deleteTarget.id); }} itemName={deleteTarget?.name || ""} />
    </>
  );
}

function ProviderForm({ initial, onSave, onClose }: { initial?: any; onSave: (d: any) => void; onClose: () => void }) {
  const [name, setName] = useState(initial?.name || "");
  const [specialty, setSpecialty] = useState(initial?.specialty || "");
  const [department, setDepartment] = useState(initial?.department || "");
  const [license, setLicense] = useState(initial?.licenseNumber || "");
  const [phone, setPhone] = useState(initial?.phone || "");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Full Name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Dr. Jane Doe" /></FormField>
        <FormField label="Specialty"><input className={inputClass} value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="Cardiology" /></FormField>
        <FormField label="Department"><input className={inputClass} value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Cardiology" /></FormField>
        <FormField label="License Number"><input className={inputClass} value={license} onChange={(e) => setLicense(e.target.value)} placeholder="MD-XXXX-XX" /></FormField>
        <FormField label="Phone"><input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(415) 555-XXXX" /></FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ name, specialty, department, licenseNumber: license, phone })} disabled={!name || !specialty} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-[13px] hover:bg-purple-700 disabled:opacity-40 cursor-pointer" style={{ fontWeight: 500 }}>{initial ? "Save" : "Add Provider"}</button>
      </div>
    </>
  );
}

// ======================== PHARMACIES ========================
function PharmaciesTab() {
  const { pharmacies, addPharmacy, updatePharmacy, deletePharmacy, generateId } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>Pharmacies</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-purple-700 cursor-pointer" style={{ fontWeight: 500 }}><Plus className="w-4 h-4" />Add Pharmacy</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {pharmacies.map((ph) => (
          <div key={ph.id} className="bg-white rounded-2xl p-5 group">
            <div className="flex items-start justify-between">
              <div><p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{ph.name}</p><p className="text-[12px] text-gray-400">{ph.address}</p><p className="text-[11px] text-gray-400">{ph.phone} · {ph.type} · <span className={ph.status === "active" ? "text-emerald-600" : "text-gray-400"}>{ph.status}</span></p></div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setEditTarget(ph)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button>
                <button onClick={() => setDeleteTarget(ph)} className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Pharmacy">
        <PharmacyForm onSave={(d) => { const id = generateId("pharm"); addPharmacy({ ...d, id, userId: generateId("user-pharm") }); setShowAdd(false); }} onClose={() => setShowAdd(false)} />
      </Modal>
      {editTarget && <Modal open={true} onClose={() => setEditTarget(null)} title="Edit Pharmacy"><PharmacyForm initial={editTarget} onSave={(d) => { updatePharmacy(editTarget.id, d); setEditTarget(null); }} onClose={() => setEditTarget(null)} /></Modal>}
      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deletePharmacy(deleteTarget.id); }} itemName={deleteTarget?.name || ""} />
    </>
  );
}

function PharmacyForm({ initial, onSave, onClose }: { initial?: any; onSave: (d: any) => void; onClose: () => void }) {
  const [name, setName] = useState(initial?.name || "");
  const [address, setAddress] = useState(initial?.address || "");
  const [phone, setPhone] = useState(initial?.phone || "");
  const [fax, setFax] = useState(initial?.fax || "");
  const [hours, setHours] = useState(initial?.hours || "");
  const [type, setType] = useState(initial?.type || "retail");
  const [status, setStatus] = useState(initial?.status || "active");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Name" className="col-span-2"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} /></FormField>
        <FormField label="Address" className="col-span-2"><input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} /></FormField>
        <FormField label="Phone"><input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} /></FormField>
        <FormField label="Fax"><input className={inputClass} value={fax} onChange={(e) => setFax(e.target.value)} /></FormField>
        <FormField label="Hours" className="col-span-2"><input className={inputClass} value={hours} onChange={(e) => setHours(e.target.value)} /></FormField>
        <FormField label="Type"><select className={selectClass} value={type} onChange={(e) => setType(e.target.value)}><option value="retail">Retail</option><option value="hospital">Hospital</option><option value="mail-order">Mail Order</option></select></FormField>
        <FormField label="Status"><select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select></FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ name, address, phone, fax, hours, type, status })} disabled={!name || !address} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-[13px] hover:bg-purple-700 disabled:opacity-40 cursor-pointer" style={{ fontWeight: 500 }}>{initial ? "Save" : "Add Pharmacy"}</button>
      </div>
    </>
  );
}

// ======================== MEDICATIONS ========================
function MedicationsTab() {
  const { medications, addMedication, updateMedication, deleteMedication, generateId } = useData();
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const filtered = medications.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>Medications ({medications.length})</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-purple-700 cursor-pointer" style={{ fontWeight: 500 }}><Plus className="w-4 h-4" />Add Medication</button>
      </div>
      <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 mb-6 max-w-md">
        <Search className="w-4 h-4 text-gray-400" /><input type="text" placeholder="Search medications..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400" />
      </div>
      <div className="bg-white rounded-2xl p-5">
        <table className="w-full">
          <thead><tr className="text-[11px] text-gray-400 border-b border-gray-100"><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Name</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Generic</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Category</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Form</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Controlled</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Actions</th></tr></thead>
          <tbody>{filtered.map((med) => (
            <tr key={med.id} className="border-b border-gray-50 hover:bg-gray-50/50 group">
              <td className="py-3 px-2 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{med.name}</td>
              <td className="py-3 px-2 text-[12px] text-gray-500">{med.genericName}</td>
              <td className="py-3 px-2 text-[12px] text-gray-500">{med.category}</td>
              <td className="py-3 px-2 text-[12px] text-gray-500">{med.form}</td>
              <td className="py-3 px-2">{med.controlled ? <span className="text-[11px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full" style={{ fontWeight: 500 }}>{med.schedule}</span> : <span className="text-[11px] text-gray-400">No</span>}</td>
              <td className="py-3 px-2"><div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => setEditTarget(med)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button><button onClick={() => setDeleteTarget(med)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button></div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Medication" width="max-w-2xl">
        <MedicationForm onSave={(d) => { addMedication({ ...d, id: generateId("med") }); setShowAdd(false); }} onClose={() => setShowAdd(false)} />
      </Modal>
      {editTarget && <Modal open={true} onClose={() => setEditTarget(null)} title="Edit Medication" width="max-w-2xl"><MedicationForm initial={editTarget} onSave={(d) => { updateMedication(editTarget.id, d); setEditTarget(null); }} onClose={() => setEditTarget(null)} /></Modal>}
      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deleteMedication(deleteTarget.id); }} itemName={deleteTarget?.name || ""} />
    </>
  );
}

function MedicationForm({ initial, onSave, onClose }: { initial?: any; onSave: (d: any) => void; onClose: () => void }) {
  const [name, setName] = useState(initial?.name || "");
  const [genericName, setGenericName] = useState(initial?.genericName || "");
  const [category, setCategory] = useState(initial?.category || "");
  const [form, setFormVal] = useState(initial?.form || "Tablet");
  const [strengths, setStrengths] = useState(initial?.strengths?.join(", ") || "");
  const [manufacturer, setManufacturer] = useState(initial?.manufacturer || "");
  const [controlled, setControlled] = useState(initial?.controlled || false);
  const [schedule, setSchedule] = useState(initial?.schedule || "");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Brand Name"><input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} /></FormField>
        <FormField label="Generic Name"><input className={inputClass} value={genericName} onChange={(e) => setGenericName(e.target.value)} /></FormField>
        <FormField label="Category"><input className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. ACE Inhibitor" /></FormField>
        <FormField label="Form"><select className={selectClass} value={form} onChange={(e) => setFormVal(e.target.value)}><option>Tablet</option><option>Capsule</option><option>Inhaler</option><option>Injection</option><option>Liquid</option><option>Patch</option><option>Cream</option></select></FormField>
        <FormField label="Strengths (comma separated)" className="col-span-2"><input className={inputClass} value={strengths} onChange={(e) => setStrengths(e.target.value)} placeholder="5mg, 10mg, 20mg" /></FormField>
        <FormField label="Manufacturer"><input className={inputClass} value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} /></FormField>
        <FormField label="Controlled Substance">
          <div className="flex items-center gap-4 mt-1">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={controlled} onChange={(e) => setControlled(e.target.checked)} className="w-4 h-4 accent-purple-600" /><span className="text-[13px] text-gray-700">Yes</span></label>
            {controlled && <input className={inputClass + " max-w-[200px]"} value={schedule} onChange={(e) => setSchedule(e.target.value)} placeholder="e.g. Schedule II" />}
          </div>
        </FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ name, genericName, category, form, strengths: strengths.split(",").map((s: string) => s.trim()).filter(Boolean), manufacturer, controlled, schedule: controlled ? schedule : undefined })} disabled={!name || !genericName} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-[13px] hover:bg-purple-700 disabled:opacity-40 cursor-pointer" style={{ fontWeight: 500 }}>{initial ? "Save" : "Add Medication"}</button>
      </div>
    </>
  );
}

// ======================== INTERACTIONS ========================
function InteractionsTab() {
  const { drugInteractions, medications, addDrugInteraction, updateDrugInteraction, deleteDrugInteraction, generateId } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const severityColors: Record<string, string> = { mild: "bg-yellow-100 text-yellow-700", moderate: "bg-orange-100 text-orange-700", severe: "bg-red-100 text-red-700" };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] text-gray-900" style={{ fontWeight: 700 }}>Drug Interactions ({drugInteractions.length})</h1>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl text-[13px] hover:bg-purple-700 cursor-pointer" style={{ fontWeight: 500 }}><Plus className="w-4 h-4" />Add Interaction</button>
      </div>
      <div className="flex flex-col gap-3">
        {drugInteractions.map((di) => (
          <div key={di.id} className="bg-white rounded-2xl p-4 flex items-start justify-between group">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{di.drug1} + {di.drug2}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${severityColors[di.severity]}`} style={{ fontWeight: 500 }}>{di.severity}</span>
              </div>
              <p className="text-[12px] text-gray-500">{di.description}</p>
              <p className="text-[11px] text-emerald-600 mt-1" style={{ fontWeight: 500 }}>Rec: {di.recommendation}</p>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => setEditTarget(di)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer"><Pencil className="w-3.5 h-3.5 text-gray-400" /></button>
              <button onClick={() => setDeleteTarget(di)} className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Drug Interaction" width="max-w-2xl">
        <InteractionForm medications={medications} onSave={(d) => { addDrugInteraction({ ...d, id: generateId("di") }); setShowAdd(false); }} onClose={() => setShowAdd(false)} />
      </Modal>
      {editTarget && <Modal open={true} onClose={() => setEditTarget(null)} title="Edit Drug Interaction" width="max-w-2xl"><InteractionForm initial={editTarget} medications={medications} onSave={(d) => { updateDrugInteraction(editTarget.id, d); setEditTarget(null); }} onClose={() => setEditTarget(null)} /></Modal>}
      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) deleteDrugInteraction(deleteTarget.id); }} itemName={deleteTarget ? `${deleteTarget.drug1} + ${deleteTarget.drug2}` : ""} />
    </>
  );
}

function InteractionForm({ initial, medications, onSave, onClose }: { initial?: any; medications: any[]; onSave: (d: any) => void; onClose: () => void }) {
  const [drug1, setDrug1] = useState(initial?.drug1 || "");
  const [drug2, setDrug2] = useState(initial?.drug2 || "");
  const [severity, setSeverity] = useState(initial?.severity || "moderate");
  const [description, setDescription] = useState(initial?.description || "");
  const [recommendation, setRecommendation] = useState(initial?.recommendation || "");
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Drug 1">
          <select className={selectClass} value={drug1} onChange={(e) => setDrug1(e.target.value)}>
            <option value="">Select drug...</option>{medications.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
          </select>
        </FormField>
        <FormField label="Drug 2">
          <select className={selectClass} value={drug2} onChange={(e) => setDrug2(e.target.value)}>
            <option value="">Select drug...</option>{medications.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
          </select>
        </FormField>
        <FormField label="Severity" className="col-span-2">
          <select className={selectClass} value={severity} onChange={(e) => setSeverity(e.target.value)}><option value="mild">Mild</option><option value="moderate">Moderate</option><option value="severe">Severe</option></select>
        </FormField>
        <FormField label="Description" className="col-span-2"><textarea className={textareaClass} value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="Describe the interaction..." /></FormField>
        <FormField label="Recommendation" className="col-span-2"><textarea className={textareaClass} value={recommendation} onChange={(e) => setRecommendation(e.target.value)} rows={2} placeholder="Clinical recommendation..." /></FormField>
      </div>
      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-[13px] text-gray-600 hover:bg-gray-100 cursor-pointer" style={{ fontWeight: 500 }}>Cancel</button>
        <button onClick={() => onSave({ drug1, drug2, severity, description, recommendation })} disabled={!drug1 || !drug2 || !description} className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-[13px] hover:bg-purple-700 disabled:opacity-40 cursor-pointer" style={{ fontWeight: 500 }}>{initial ? "Save" : "Add Interaction"}</button>
      </div>
    </>
  );
}

// ======================== INSURANCE ========================
function InsuranceTab() {
  const { insurancePlans } = useData();
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Insurance Plans ({insurancePlans.length})</h1>
      <div className="grid grid-cols-2 gap-4">
        {insurancePlans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div><p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{plan.name}</p><p className="text-[12px] text-gray-400">{plan.provider} · {plan.type}</p></div>
              <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${plan.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{plan.status}</span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {Object.entries(plan.copay).map(([tier, amount]) => (
                <div key={tier} className="border border-gray-100 rounded-lg p-2 text-center"><p className="text-[10px] text-gray-400">Tier {tier}</p><p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>${amount}</p></div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-gray-400">{Object.keys(plan.formularyTier).length} meds covered</span>
              <span className="text-orange-600" style={{ fontWeight: 500 }}>{plan.priorAuthRequired.length} require PA</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ======================== PRIOR AUTH ========================
function PriorAuthTab() {
  const { priorAuthorizations, patients, providers, insurancePlans, updatePriorAuth } = useData();
  const stColors: Record<string, string> = { submitted: "bg-yellow-100 text-yellow-700", pending_review: "bg-blue-100 text-blue-700", approved: "bg-emerald-100 text-emerald-700", denied: "bg-red-100 text-red-700" };
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Prior Authorizations ({priorAuthorizations.length})</h1>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {(["submitted","pending_review","approved","denied"] as const).map((s) => (
          <div key={s} className="bg-white rounded-2xl p-5 text-center"><p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{priorAuthorizations.filter((pa) => pa.status === s).length}</p><p className="text-[12px] text-gray-500 capitalize">{s.replace("_"," ")}</p></div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {priorAuthorizations.map((pa) => {
          const patient = patients.find((p) => p.id === pa.patientId);
          const provider = providers.find((p) => p.id === pa.providerId);
          const plan = insurancePlans.find((p) => p.id === pa.insurancePlanId);
          return (
            <div key={pa.id} className="bg-white rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1"><span className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{pa.medication}</span><span className={`text-[11px] px-2.5 py-0.5 rounded-full ${stColors[pa.status]}`} style={{ fontWeight: 500 }}>{pa.status.replace("_"," ")}</span></div>
                  <p className="text-[12px] text-gray-500">Patient: {patient?.name} · Provider: {provider?.name}</p>
                  <p className="text-[11px] text-gray-400">Plan: {plan?.name} · Submitted: {pa.submittedAt}</p>
                </div>
                {(pa.status === "submitted" || pa.status === "pending_review") && (
                  <div className="flex items-center gap-2">
                    <button onClick={() => updatePriorAuth(pa.id, { status: "approved", reviewedAt: new Date().toISOString().split("T")[0], reviewNotes: "Approved by admin.", expiresAt: "2027-03-14" })} className="px-3 py-1.5 bg-emerald-600 text-white text-[12px] rounded-lg hover:bg-emerald-700 cursor-pointer" style={{ fontWeight: 500 }}>Approve</button>
                    <button onClick={() => updatePriorAuth(pa.id, { status: "denied", reviewedAt: new Date().toISOString().split("T")[0], reviewNotes: "Denied. Alternative recommended." })} className="px-3 py-1.5 bg-red-600 text-white text-[12px] rounded-lg hover:bg-red-700 cursor-pointer" style={{ fontWeight: 500 }}>Deny</button>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[12px] text-gray-600"><span style={{ fontWeight: 500 }}>Reason:</span> {pa.reason}</p>
                {pa.reviewNotes && <p className="text-[12px] text-gray-500 mt-1"><span style={{ fontWeight: 500 }}>Review:</span> {pa.reviewNotes}</p>}
                {pa.expiresAt && <p className="text-[11px] text-gray-400 mt-1">Expires: {pa.expiresAt}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ======================== CLINICAL ALERTS ========================
function ClinicalAlertsTab() {
  const { clinicalAlerts, patients, acknowledgeClinicalAlert, dismissClinicalAlert } = useData();
  const sevColors: Record<string, string> = { info: "bg-blue-100 text-blue-700", warning: "bg-yellow-100 text-yellow-700", critical: "bg-red-100 text-red-700" };
  const typeClr: Record<string, string> = { interaction: "bg-purple-100 text-purple-700", allergy: "bg-red-100 text-red-700", duplicate: "bg-orange-100 text-orange-700", contraindication: "bg-pink-100 text-pink-700", adherence: "bg-yellow-100 text-yellow-700", lab_result: "bg-blue-100 text-blue-700" };
  const active = clinicalAlerts.filter((a) => a.status === "active");
  const acknowledged = clinicalAlerts.filter((a) => a.status === "acknowledged");
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Clinical Alerts</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 text-center"><p className="text-[28px] text-red-600" style={{ fontWeight: 600 }}>{active.length}</p><p className="text-[12px] text-gray-500">Active</p></div>
        <div className="bg-white rounded-2xl p-5 text-center"><p className="text-[28px] text-emerald-600" style={{ fontWeight: 600 }}>{acknowledged.length}</p><p className="text-[12px] text-gray-500">Acknowledged</p></div>
        <div className="bg-white rounded-2xl p-5 text-center"><p className="text-[28px] text-gray-400" style={{ fontWeight: 600 }}>{clinicalAlerts.filter((a) => a.status === "dismissed").length}</p><p className="text-[12px] text-gray-500">Dismissed</p></div>
      </div>
      {active.length > 0 && <h3 className="text-[15px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Active Alerts</h3>}
      <div className="flex flex-col gap-3 mb-6">
        {active.map((alert) => {
          const patient = patients.find((p) => p.id === alert.patientId);
          return (
            <div key={alert.id} className="bg-white rounded-2xl p-5 border-l-4 border-red-500">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1"><span className={`text-[10px] px-2 py-0.5 rounded-full ${sevColors[alert.severity]}`} style={{ fontWeight: 600 }}>{alert.severity}</span><span className={`text-[10px] px-2 py-0.5 rounded-full ${typeClr[alert.type]}`} style={{ fontWeight: 500 }}>{alert.type.replace("_"," ")}</span></div>
                  <p className="text-[14px] text-gray-900" style={{ fontWeight: 600 }}>{alert.title}</p>
                  <p className="text-[12px] text-gray-500 mt-1">{alert.message}</p>
                  <p className="text-[11px] text-gray-400 mt-1">Patient: {patient?.name} · {alert.createdAt}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => acknowledgeClinicalAlert(alert.id, "System Admin")} className="px-3 py-1.5 bg-emerald-600 text-white text-[12px] rounded-lg hover:bg-emerald-700 cursor-pointer" style={{ fontWeight: 500 }}>Acknowledge</button>
                  <button onClick={() => dismissClinicalAlert(alert.id)} className="px-3 py-1.5 bg-gray-200 text-gray-600 text-[12px] rounded-lg hover:bg-gray-300 cursor-pointer" style={{ fontWeight: 500 }}>Dismiss</button>
                </div>
              </div>
            </div>
          );
        })}
        {active.length === 0 && <div className="bg-white rounded-2xl p-8 text-center"><Bell className="w-10 h-10 text-gray-200 mx-auto mb-2" /><p className="text-[13px] text-gray-400">No active clinical alerts.</p></div>}
      </div>
      {acknowledged.length > 0 && (
        <><h3 className="text-[15px] text-gray-900 mb-3" style={{ fontWeight: 600 }}>Acknowledged</h3>
        <div className="flex flex-col gap-2">{acknowledged.map((a) => (
          <div key={a.id} className="bg-white rounded-xl p-4 opacity-70"><div className="flex items-center gap-2 mb-1"><span className={`text-[10px] px-2 py-0.5 rounded-full ${sevColors[a.severity]}`} style={{ fontWeight: 600 }}>{a.severity}</span><span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{a.title}</span></div><p className="text-[11px] text-gray-400">Acknowledged by {a.acknowledgedBy} on {a.acknowledgedAt}</p></div>
        ))}</div></>
      )}
    </>
  );
}

// ======================== REFILL REQUESTS ========================
function RefillRequestsTab() {
  const { refillRequests, patients, pharmacies, updateRefillRequest } = useData();
  const stColors: Record<string, string> = { requested: "bg-yellow-100 text-yellow-700", approved: "bg-blue-100 text-blue-700", processing: "bg-purple-100 text-purple-700", completed: "bg-emerald-100 text-emerald-700", denied: "bg-red-100 text-red-700" };
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Refill Requests ({refillRequests.length})</h1>
      <div className="grid grid-cols-5 gap-3 mb-6">
        {(["requested","approved","processing","completed","denied"] as const).map((s) => (
          <div key={s} className="bg-white rounded-2xl p-4 text-center"><p className="text-[24px] text-gray-900" style={{ fontWeight: 600 }}>{refillRequests.filter((r) => r.status === s).length}</p><p className="text-[11px] text-gray-500 capitalize">{s}</p></div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-5">
        <table className="w-full"><thead><tr className="text-[11px] text-gray-400 border-b border-gray-100"><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Medication</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Patient</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Pharmacy</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Requested</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Status</th><th className="text-left pb-3 px-2" style={{ fontWeight: 500 }}>Actions</th></tr></thead>
        <tbody>{refillRequests.map((rr) => {
          const patient = patients.find((p) => p.id === rr.patientId);
          const pharmacy = pharmacies.find((p) => p.id === rr.pharmacyId);
          return (
            <tr key={rr.id} className="border-b border-gray-50 hover:bg-gray-50/50">
              <td className="py-3 px-2 text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{rr.medication}</td>
              <td className="py-3 px-2 text-[12px] text-gray-500">{patient?.name}</td>
              <td className="py-3 px-2 text-[12px] text-gray-500">{pharmacy?.name?.split(" ").slice(0,2).join(" ")}</td>
              <td className="py-3 px-2 text-[12px] text-gray-400">{rr.requestedAt}</td>
              <td className="py-3 px-2"><span className={`text-[11px] px-2 py-0.5 rounded-full ${stColors[rr.status]}`} style={{ fontWeight: 500 }}>{rr.status}</span></td>
              <td className="py-3 px-2">{rr.status === "requested" && (<div className="flex items-center gap-1"><button onClick={() => updateRefillRequest(rr.id, { status: "approved", processedAt: new Date().toISOString().split("T")[0], processedBy: "System Admin" })} className="w-7 h-7 rounded-lg hover:bg-emerald-50 flex items-center justify-center cursor-pointer" title="Approve"><CheckCircle className="w-4 h-4 text-emerald-500" /></button><button onClick={() => updateRefillRequest(rr.id, { status: "denied", processedAt: new Date().toISOString().split("T")[0], processedBy: "System Admin" })} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center cursor-pointer" title="Deny"><XCircle className="w-4 h-4 text-red-500" /></button></div>)}</td>
            </tr>
          );
        })}</tbody></table>
      </div>
    </>
  );
}

// ======================== REPORTING ========================
function ReportingTab() {
  const { prescriptions, patients, providers, medications, getPatientAdherenceRate } = useData();
  const providerStats = providers.map((prov) => ({ name: prov.name.replace("Dr. ",""), count: prescriptions.filter((rx) => rx.providerId === prov.id).length })).sort((a,b) => b.count - a.count);
  const maxProv = Math.max(...providerStats.map((p) => p.count), 1);
  const categoryMap: Record<string,number> = {};
  prescriptions.forEach((rx) => { const med = medications.find((m) => m.name === rx.medication); categoryMap[med?.category || "Other"] = (categoryMap[med?.category || "Other"] || 0) + 1; });
  const topCat = Object.entries(categoryMap).sort((a,b) => b[1] - a[1]).slice(0,8);
  const maxCat = Math.max(...topCat.map(([,c]) => c), 1);
  const adherenceRank = patients.filter((p) => p.status === "active").map((p) => ({ name: p.name, rate: getPatientAdherenceRate(p.id) })).sort((a,b) => b.rate - a.rate);
  const controlledCount = prescriptions.filter((rx) => medications.find((m) => m.name === rx.medication)?.controlled).length;
  const avgAdh = Math.round(adherenceRank.reduce((a,b) => a + b.rate, 0) / (adherenceRank.length || 1));
  const months = ["Oct","Nov","Dec","Jan","Feb","Mar"];
  const mCounts = [32,28,35,42,45,50];
  const maxM = Math.max(...mCounts);
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Reporting & Analytics</h1>
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400">Total Rx</p><p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>{prescriptions.length}</p></div>
        <div className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400">Controlled Substances</p><p className="text-[28px] text-orange-600" style={{ fontWeight: 600 }}>{controlledCount}</p></div>
        <div className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400">Avg Adherence</p><p className="text-[28px] text-emerald-600" style={{ fontWeight: 600 }}>{avgAdh}%</p></div>
        <div className="bg-white rounded-2xl p-5"><p className="text-[11px] text-gray-400">Active Patients</p><p className="text-[28px] text-blue-600" style={{ fontWeight: 600 }}>{patients.filter((p) => p.status === "active").length}</p></div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-2xl p-5"><h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Prescriptions by Provider</h3><div className="flex flex-col gap-2">{providerStats.map((p) => (<div key={p.name}><div className="flex items-center justify-between mb-1"><span className="text-[12px] text-gray-600">{p.name}</span><span className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>{p.count}</span></div><div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-purple-500 rounded-full" style={{ width: `${(p.count/maxProv)*100}%` }} /></div></div>))}</div></div>
        <div className="bg-white rounded-2xl p-5"><h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Top Medication Categories</h3><div className="flex flex-col gap-2">{topCat.map(([cat,count]) => (<div key={cat}><div className="flex items-center justify-between mb-1"><span className="text-[12px] text-gray-600">{cat}</span><span className="text-[12px] text-gray-900" style={{ fontWeight: 600 }}>{count}</span></div><div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${(count/maxCat)*100}%` }} /></div></div>))}</div></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5"><h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Patient Adherence Ranking</h3><div className="flex flex-col gap-2">{adherenceRank.map((p,i) => (<div key={p.name} className="flex items-center gap-3"><span className="text-[11px] text-gray-400 w-4">{i+1}</span><span className="text-[12px] text-gray-900 flex-1" style={{ fontWeight: 500 }}>{p.name}</span><div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${p.rate >= 80 ? "bg-emerald-500" : p.rate >= 60 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${p.rate}%` }} /></div><span className={`text-[12px] w-10 text-right ${p.rate >= 80 ? "text-emerald-600" : p.rate >= 60 ? "text-yellow-600" : "text-red-600"}`} style={{ fontWeight: 600 }}>{p.rate}%</span></div>))}</div></div>
        <div className="bg-white rounded-2xl p-5"><h3 className="text-[15px] text-gray-900 mb-4" style={{ fontWeight: 600 }}>Prescription Volume (6 Months)</h3><div className="flex items-end gap-3 h-[180px]">{months.map((m,i) => (<div key={m} className="flex-1 flex flex-col items-center justify-end h-full"><div className="w-full bg-emerald-500 rounded-t-lg" style={{ height: `${(mCounts[i]/maxM)*100}%` }} /><p className="text-[11px] text-gray-400 mt-2">{m}</p><p className="text-[10px] text-gray-500" style={{ fontWeight: 500 }}>{mCounts[i]}</p></div>))}</div></div>
      </div>
    </>
  );
}

// ======================== AUDIT ========================
function AuditTab() {
  const { auditLogs: logs } = useData();
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? logs : logs.filter((l) => l.type === filter);
  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Audit Logs ({logs.length})</h1>
      <div className="flex items-center gap-2 mb-4">
        {["all","create","update","delete","alert","auth"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-[12px] cursor-pointer transition-colors ${filter === f ? "bg-purple-600 text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`} style={{ fontWeight: 500 }}>{f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-5">
        <div className="flex flex-col gap-2">
          {filtered.slice(0,50).map((log) => (
            <div key={log.id} className="flex items-center gap-4 border-b border-gray-50 pb-2.5 last:border-0">
              <span className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${actionTypeColors[log.type] || "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 600 }}>{log.type.toUpperCase()}</span>
              <div className="flex-1 min-w-0"><p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>{log.action}</p><p className="text-[12px] text-gray-500 truncate">By {log.userName} — {log.target}</p></div>
              <span className="text-[11px] text-gray-400 whitespace-nowrap shrink-0">{log.timestamp}</span>
            </div>
          ))}
          {filtered.length === 0 && <p className="text-[13px] text-gray-400 text-center py-8">No audit logs matching filter.</p>}
        </div>
      </div>
    </>
  );
}