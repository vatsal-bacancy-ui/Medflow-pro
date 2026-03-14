import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import {
  patients as seedPatients,
  providers as seedProviders,
  pharmacies as seedPharmacies,
  prescriptions as seedPrescriptions,
  medications as seedMedications,
  drugInteractions as seedDrugInteractions,
  users as seedUsers,
  insurancePlans as seedInsurancePlans,
  adherenceRecords as seedAdherenceRecords,
  priorAuthorizations as seedPriorAuths,
  clinicalAlerts as seedClinicalAlerts,
  refillRequests as seedRefillRequests,
  auditLogs as seedAuditLogs,
  patientInsuranceMap,
  type Patient,
  type Provider,
  type Pharmacy,
  type Prescription,
  type Medication,
  type DrugInteraction,
  type User,
  type InsurancePlan,
  type AdherenceRecord,
  type PriorAuthorization,
  type ClinicalAlert,
  type RefillRequest,
  type AuditLog,
} from "../data/seedData";
import {
  fetchAll,
  createEntity,
  updateEntity as apiUpdate,
  deleteEntity as apiDelete,
  batchUpsert,
  seedCheck,
} from "../data/api";

interface DataContextType {
  // Loading state
  isLoading: boolean;

  // Data
  patients: Patient[];
  providers: Provider[];
  pharmacies: Pharmacy[];
  prescriptions: Prescription[];
  medications: Medication[];
  drugInteractions: DrugInteraction[];
  users: User[];
  insurancePlans: InsurancePlan[];
  adherenceRecords: AdherenceRecord[];
  priorAuthorizations: PriorAuthorization[];
  clinicalAlerts: ClinicalAlert[];
  refillRequests: RefillRequest[];
  auditLogs: AuditLog[];

  // Patient CRUD
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, data: Partial<Patient>) => void;
  deletePatient: (id: string) => void;

  // Provider CRUD
  addProvider: (provider: Provider) => void;
  updateProvider: (id: string, data: Partial<Provider>) => void;
  deleteProvider: (id: string) => void;

  // Pharmacy CRUD
  addPharmacy: (pharmacy: Pharmacy) => void;
  updatePharmacy: (id: string, data: Partial<Pharmacy>) => void;
  deletePharmacy: (id: string) => void;

  // Prescription CRUD
  addPrescription: (prescription: Prescription) => void;
  updatePrescription: (id: string, data: Partial<Prescription>) => void;
  deletePrescription: (id: string) => void;

  // Medication CRUD
  addMedication: (medication: Medication) => void;
  updateMedication: (id: string, data: Partial<Medication>) => void;
  deleteMedication: (id: string) => void;

  // Drug Interaction CRUD
  addDrugInteraction: (interaction: DrugInteraction) => void;
  updateDrugInteraction: (id: string, data: Partial<DrugInteraction>) => void;
  deleteDrugInteraction: (id: string) => void;

  // User CRUD
  addUser: (user: User) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Insurance Plan CRUD
  addInsurancePlan: (plan: InsurancePlan) => void;
  updateInsurancePlan: (id: string, data: Partial<InsurancePlan>) => void;
  deleteInsurancePlan: (id: string) => void;

  // Adherence CRUD
  addAdherenceRecord: (record: AdherenceRecord) => void;
  toggleAdherence: (id: string) => void;

  // Prior Auth CRUD
  addPriorAuth: (pa: PriorAuthorization) => void;
  updatePriorAuth: (id: string, data: Partial<PriorAuthorization>) => void;

  // Clinical Alert CRUD
  addClinicalAlert: (alert: ClinicalAlert) => void;
  acknowledgeClinicalAlert: (id: string, acknowledgedBy: string) => void;
  dismissClinicalAlert: (id: string) => void;

  // Refill Request CRUD
  addRefillRequest: (request: RefillRequest) => void;
  updateRefillRequest: (id: string, data: Partial<RefillRequest>) => void;

  // Audit Log
  addAuditLog: (log: Omit<AuditLog, "id" | "timestamp">) => void;

  // Helpers
  generateId: (prefix: string) => string;
  getPatientInsurancePlan: (patientId: string) => InsurancePlan | undefined;
  getPatientAdherenceRate: (patientId: string) => number;
  checkFormulary: (medication: string, insurancePlanId: string) => { tier: number; copay: number; covered: boolean; requiresPA: boolean } | null;
}

const DataContext = createContext<DataContextType | null>(null);

const noOp = () => {};
const defaultContext: DataContextType = {
  isLoading: false,
  patients: [], providers: [], pharmacies: [], prescriptions: [], medications: [],
  drugInteractions: [], users: [], insurancePlans: [], adherenceRecords: [],
  priorAuthorizations: [], clinicalAlerts: [], refillRequests: [], auditLogs: [],
  addPatient: noOp, updatePatient: noOp, deletePatient: noOp,
  addProvider: noOp, updateProvider: noOp, deleteProvider: noOp,
  addPharmacy: noOp, updatePharmacy: noOp, deletePharmacy: noOp,
  addPrescription: noOp, updatePrescription: noOp, deletePrescription: noOp,
  addMedication: noOp, updateMedication: noOp, deleteMedication: noOp,
  addDrugInteraction: noOp, updateDrugInteraction: noOp, deleteDrugInteraction: noOp,
  addUser: noOp, updateUser: noOp, deleteUser: noOp,
  addInsurancePlan: noOp, updateInsurancePlan: noOp, deleteInsurancePlan: noOp,
  addAdherenceRecord: noOp, toggleAdherence: noOp,
  addPriorAuth: noOp, updatePriorAuth: noOp,
  addClinicalAlert: noOp, acknowledgeClinicalAlert: noOp, dismissClinicalAlert: noOp,
  addRefillRequest: noOp, updateRefillRequest: noOp,
  addAuditLog: noOp,
  generateId: (prefix: string) => `${prefix}-fallback`,
  getPatientInsurancePlan: () => undefined,
  getPatientAdherenceRate: () => 0,
  checkFormulary: () => null,
};

// Fire-and-forget async helper — logs errors but doesn't block UI
function sync(fn: () => Promise<unknown>) {
  fn().catch((err) => console.error("[DataContext sync]", err));
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [patients, setPatients] = useState<Patient[]>(seedPatients);
  const [providers, setProviders] = useState<Provider[]>(seedProviders);
  const [pharmaciesList, setPharmacies] = useState<Pharmacy[]>(seedPharmacies);
  const [prescriptionsList, setPrescriptions] = useState<Prescription[]>(seedPrescriptions);
  const [medicationsList, setMedications] = useState<Medication[]>(seedMedications);
  const [interactionsList, setInteractions] = useState<DrugInteraction[]>(seedDrugInteractions);
  const [usersList, setUsers] = useState<User[]>(seedUsers);
  const [insurancePlansList, setInsurancePlans] = useState<InsurancePlan[]>(seedInsurancePlans);
  const [adherenceList, setAdherence] = useState<AdherenceRecord[]>(seedAdherenceRecords);
  const [priorAuthsList, setPriorAuths] = useState<PriorAuthorization[]>(seedPriorAuths);
  const [alertsList, setAlerts] = useState<ClinicalAlert[]>(seedClinicalAlerts);
  const [refillsList, setRefills] = useState<RefillRequest[]>(seedRefillRequests);
  const [logsList, setLogs] = useState<AuditLog[]>(seedAuditLogs);

  // =============================================
  // LOAD FROM SERVER ON MOUNT (seed if empty)
  // =============================================
  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        console.log("[DataContext] Checking server for existing data...");
        const counts = await seedCheck();
        const totalItems = Object.values(counts).reduce((a, b) => a + b, 0);

        if (totalItems === 0) {
          // First run — seed all data to server
          console.log("[DataContext] No data on server, seeding...");
          await Promise.all([
            batchUpsert("user", seedUsers),
            batchUpsert("patient", seedPatients),
            batchUpsert("provider", seedProviders),
            batchUpsert("pharmacy", seedPharmacies),
            batchUpsert("prescription", seedPrescriptions),
            batchUpsert("medication", seedMedications),
            batchUpsert("drugInteraction", seedDrugInteractions),
            batchUpsert("insurancePlan", seedInsurancePlans),
            batchUpsert("adherenceRecord", seedAdherenceRecords),
            batchUpsert("priorAuthorization", seedPriorAuths),
            batchUpsert("clinicalAlert", seedClinicalAlerts),
            batchUpsert("refillRequest", seedRefillRequests),
            batchUpsert("auditLog", seedAuditLogs),
          ]);
          // Also save the insurance map as a single KV entry
          await createEntity("patientInsuranceMap", { id: "map", ...patientInsuranceMap });
          console.log("[DataContext] Seed complete!");
          // State already has seed data, so no need to update
        } else {
          // Fetch all data from server
          console.log("[DataContext] Loading data from server...");
          const [
            srvUsers, srvPatients, srvProviders, srvPharmacies,
            srvPrescriptions, srvMedications, srvInteractions,
            srvInsurance, srvAdherence, srvPriorAuth,
            srvAlerts, srvRefills, srvLogs,
          ] = await Promise.all([
            fetchAll<User>("user"),
            fetchAll<Patient>("patient"),
            fetchAll<Provider>("provider"),
            fetchAll<Pharmacy>("pharmacy"),
            fetchAll<Prescription>("prescription"),
            fetchAll<Medication>("medication"),
            fetchAll<DrugInteraction>("drugInteraction"),
            fetchAll<InsurancePlan>("insurancePlan"),
            fetchAll<AdherenceRecord>("adherenceRecord"),
            fetchAll<PriorAuthorization>("priorAuthorization"),
            fetchAll<ClinicalAlert>("clinicalAlert"),
            fetchAll<RefillRequest>("refillRequest"),
            fetchAll<AuditLog>("auditLog"),
          ]);

          if (!cancelled) {
            if (srvUsers.length > 0) setUsers(srvUsers);
            if (srvPatients.length > 0) setPatients(srvPatients);
            if (srvProviders.length > 0) setProviders(srvProviders);
            if (srvPharmacies.length > 0) setPharmacies(srvPharmacies);
            if (srvPrescriptions.length > 0) setPrescriptions(srvPrescriptions);
            if (srvMedications.length > 0) setMedications(srvMedications);
            if (srvInteractions.length > 0) setInteractions(srvInteractions);
            if (srvInsurance.length > 0) setInsurancePlans(srvInsurance);
            if (srvAdherence.length > 0) setAdherence(srvAdherence);
            if (srvPriorAuth.length > 0) setPriorAuths(srvPriorAuth);
            if (srvAlerts.length > 0) setAlerts(srvAlerts);
            if (srvRefills.length > 0) setRefills(srvRefills);
            if (srvLogs.length > 0) setLogs(srvLogs);
            console.log("[DataContext] Server data loaded!");
          }
        }
      } catch (err) {
        console.error("[DataContext] Failed to load from server, using seed data:", err);
        // Fallback: just keep using in-memory seed data
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    init();
    return () => { cancelled = true; };
  }, []);

  const generateId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  // Dynamic audit log helper (creates + syncs)
  const createAuditEntry = (log: Omit<AuditLog, "id" | "timestamp">) => {
    const entry: AuditLog = {
      ...log,
      id: `log-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleString("en-US", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: true }),
    };
    setLogs((prev) => [entry, ...prev]);
    sync(() => createEntity("auditLog", entry));
  };

  // =====================
  // Patient CRUD
  // =====================
  const addPatient = (patient: Patient) => {
    setPatients((prev) => [...prev, patient]);
    const userEntry: User = { id: patient.userId, name: patient.name, email: patient.email, role: "patient" as const };
    setUsers((prev) => [...prev, userEntry]);
    sync(() => Promise.all([createEntity("patient", patient), createEntity("user", userEntry)]));
    createAuditEntry({ action: "Patient Created", userId: patient.userId, userName: patient.name, entityType: "patient", entityId: patient.id, target: `${patient.name} added`, type: "create" });
  };
  const updatePatient = (id: string, data: Partial<Patient>) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("patient", id, data));
    const pat = patients.find((p) => p.id === id);
    createAuditEntry({ action: "Patient Updated", userId: pat?.userId || "", userName: pat?.name || "", entityType: "patient", entityId: id, target: `${pat?.name || id} updated`, type: "update" });
  };
  const deletePatient = (id: string) => {
    const pat = patients.find((p) => p.id === id);
    setPatients((prev) => prev.filter((p) => p.id !== id));
    if (pat) setUsers((prev) => prev.filter((u) => u.id !== pat.userId));
    sync(() => {
      const promises: Promise<unknown>[] = [apiDelete("patient", id)];
      if (pat) promises.push(apiDelete("user", pat.userId));
      return Promise.all(promises);
    });
    createAuditEntry({ action: "Patient Deleted", userId: "user-admin-001", userName: "System Admin", entityType: "patient", entityId: id, target: `${pat?.name || id} deleted`, type: "delete" });
  };

  // =====================
  // Provider CRUD
  // =====================
  const addProvider = (provider: Provider) => {
    setProviders((prev) => [...prev, provider]);
    const userEntry: User = { id: provider.userId, name: provider.name, email: `${provider.name.toLowerCase().replace(/[^a-z]/g, ".")}@medflow.com`, role: "provider" as const };
    setUsers((prev) => [...prev, userEntry]);
    sync(() => Promise.all([createEntity("provider", provider), createEntity("user", userEntry)]));
    createAuditEntry({ action: "Provider Created", userId: provider.userId, userName: provider.name, entityType: "provider", entityId: provider.id, target: `${provider.name} added`, type: "create" });
  };
  const updateProvider = (id: string, data: Partial<Provider>) => {
    setProviders((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("provider", id, data));
    const prov = providers.find((p) => p.id === id);
    createAuditEntry({ action: "Provider Updated", userId: prov?.userId || "", userName: prov?.name || "", entityType: "provider", entityId: id, target: `${prov?.name || id} updated`, type: "update" });
  };
  const deleteProvider = (id: string) => {
    const prov = providers.find((p) => p.id === id);
    setProviders((prev) => prev.filter((p) => p.id !== id));
    if (prov) setUsers((prev) => prev.filter((u) => u.id !== prov.userId));
    sync(() => {
      const promises: Promise<unknown>[] = [apiDelete("provider", id)];
      if (prov) promises.push(apiDelete("user", prov.userId));
      return Promise.all(promises);
    });
    createAuditEntry({ action: "Provider Deleted", userId: "user-admin-001", userName: "System Admin", entityType: "provider", entityId: id, target: `${prov?.name || id} deleted`, type: "delete" });
  };

  // =====================
  // Pharmacy CRUD
  // =====================
  const addPharmacy = (pharmacy: Pharmacy) => {
    setPharmacies((prev) => [...prev, pharmacy]);
    const userEntry: User = { id: pharmacy.userId, name: pharmacy.name, email: `info@${pharmacy.name.toLowerCase().replace(/[^a-z]/g, "")}.com`, role: "pharmacy" as const };
    setUsers((prev) => [...prev, userEntry]);
    sync(() => Promise.all([createEntity("pharmacy", pharmacy), createEntity("user", userEntry)]));
    createAuditEntry({ action: "Pharmacy Created", userId: pharmacy.userId, userName: pharmacy.name, entityType: "pharmacy", entityId: pharmacy.id, target: `${pharmacy.name} added`, type: "create" });
  };
  const updatePharmacy = (id: string, data: Partial<Pharmacy>) => {
    setPharmacies((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("pharmacy", id, data));
    const ph = pharmaciesList.find((p) => p.id === id);
    createAuditEntry({ action: "Pharmacy Updated", userId: ph?.userId || "", userName: ph?.name || "", entityType: "pharmacy", entityId: id, target: `${ph?.name || id} updated`, type: "update" });
  };
  const deletePharmacy = (id: string) => {
    const ph = pharmaciesList.find((p) => p.id === id);
    setPharmacies((prev) => prev.filter((p) => p.id !== id));
    if (ph) setUsers((prev) => prev.filter((u) => u.id !== ph.userId));
    sync(() => {
      const promises: Promise<unknown>[] = [apiDelete("pharmacy", id)];
      if (ph) promises.push(apiDelete("user", ph.userId));
      return Promise.all(promises);
    });
    createAuditEntry({ action: "Pharmacy Deleted", userId: "user-admin-001", userName: "System Admin", entityType: "pharmacy", entityId: id, target: `${ph?.name || id} deleted`, type: "delete" });
  };

  // =====================
  // Prescription CRUD
  // =====================
  const addPrescription = (rx: Prescription) => {
    setPrescriptions((prev) => [...prev, rx]);
    sync(() => createEntity("prescription", rx));
    const prov = providers.find((p) => p.id === rx.providerId);
    createAuditEntry({ action: "Prescription Created", userId: prov?.userId || "", userName: prov?.name || "", entityType: "prescription", entityId: rx.id, target: `${rx.medication} ${rx.dosage} prescribed`, type: "create" });
  };
  const updatePrescription = (id: string, data: Partial<Prescription>) => {
    setPrescriptions((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("prescription", id, data));
    const rx = prescriptionsList.find((p) => p.id === id);
    const action = data.status === "filled" ? "Prescription Filled" : data.status === "cancelled" ? "Prescription Cancelled" : "Prescription Updated";
    createAuditEntry({ action, userId: "system", userName: "System", entityType: "prescription", entityId: id, target: `${rx?.medication || id} ${action.toLowerCase()}`, type: data.status === "cancelled" ? "delete" : "update" });
  };
  const deletePrescription = (id: string) => {
    const rx = prescriptionsList.find((p) => p.id === id);
    setPrescriptions((prev) => prev.filter((p) => p.id !== id));
    sync(() => apiDelete("prescription", id));
    createAuditEntry({ action: "Prescription Deleted", userId: "user-admin-001", userName: "System Admin", entityType: "prescription", entityId: id, target: `${rx?.medication || id} deleted`, type: "delete" });
  };

  // =====================
  // Medication CRUD
  // =====================
  const addMedication = (med: Medication) => {
    setMedications((prev) => [...prev, med]);
    sync(() => createEntity("medication", med));
    createAuditEntry({ action: "Medication Added", userId: "user-admin-001", userName: "System Admin", entityType: "medication", entityId: med.id, target: `${med.name} added to formulary`, type: "create" });
  };
  const updateMedication = (id: string, data: Partial<Medication>) => {
    setMedications((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("medication", id, data));
    const med = medicationsList.find((p) => p.id === id);
    createAuditEntry({ action: "Medication Updated", userId: "user-admin-001", userName: "System Admin", entityType: "medication", entityId: id, target: `${med?.name || id} updated`, type: "update" });
  };
  const deleteMedication = (id: string) => {
    const med = medicationsList.find((p) => p.id === id);
    setMedications((prev) => prev.filter((p) => p.id !== id));
    sync(() => apiDelete("medication", id));
    createAuditEntry({ action: "Medication Removed", userId: "user-admin-001", userName: "System Admin", entityType: "medication", entityId: id, target: `${med?.name || id} removed`, type: "delete" });
  };

  // =====================
  // Drug Interaction CRUD
  // =====================
  const addDrugInteraction = (di: DrugInteraction) => {
    setInteractions((prev) => [...prev, di]);
    sync(() => createEntity("drugInteraction", di));
    createAuditEntry({ action: "Drug Interaction Rule Added", userId: "user-admin-001", userName: "System Admin", entityType: "drug_interaction", entityId: di.id, target: `${di.drug1} + ${di.drug2} rule`, type: "create" });
  };
  const updateDrugInteraction = (id: string, data: Partial<DrugInteraction>) => {
    setInteractions((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("drugInteraction", id, data));
    createAuditEntry({ action: "Drug Interaction Updated", userId: "user-admin-001", userName: "System Admin", entityType: "drug_interaction", entityId: id, target: `Interaction rule ${id} updated`, type: "update" });
  };
  const deleteDrugInteraction = (id: string) => {
    setInteractions((prev) => prev.filter((p) => p.id !== id));
    sync(() => apiDelete("drugInteraction", id));
    createAuditEntry({ action: "Drug Interaction Removed", userId: "user-admin-001", userName: "System Admin", entityType: "drug_interaction", entityId: id, target: `Interaction rule ${id} removed`, type: "delete" });
  };

  // =====================
  // User CRUD
  // =====================
  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
    sync(() => createEntity("user", user));

    // Auto-create corresponding role entity so portals work
    if (user.role === "provider") {
      const provider: Provider = {
        id: generateId("prov"),
        userId: user.id,
        name: user.name,
        specialty: "General Practice",
        licenseNumber: `MD-${Math.floor(1000 + Math.random() * 9000)}-XX`,
        phone: "(415) 555-0000",
        department: "General",
        avatar: "",
      };
      setProviders((prev) => [...prev, provider]);
      sync(() => createEntity("provider", provider));
    } else if (user.role === "patient") {
      const patient: Patient = {
        id: generateId("pat"),
        userId: user.id,
        name: user.name,
        dob: "1990-01-01",
        gender: "Other",
        phone: "(415) 555-0000",
        email: user.email,
        bloodType: "O+",
        allergies: [],
        conditions: [],
        emergencyContact: "N/A",
        insuranceId: "INS-00000",
        avatar: "",
        status: "active",
      };
      setPatients((prev) => [...prev, patient]);
      sync(() => createEntity("patient", patient));
    } else if (user.role === "pharmacy") {
      const pharmacy: Pharmacy = {
        id: generateId("pharm"),
        userId: user.id,
        name: user.name,
        address: "Address pending",
        phone: "(415) 555-0000",
        fax: "(415) 555-0001",
        hours: "Mon-Fri 9:00 AM - 6:00 PM",
        type: "retail",
        status: "active",
      };
      setPharmacies((prev) => [...prev, pharmacy]);
      sync(() => createEntity("pharmacy", pharmacy));
    }

    createAuditEntry({ action: "User Created", userId: "user-admin-001", userName: "System Admin", entityType: "user", entityId: user.id, target: `${user.name} (${user.role}) created`, type: "create" });
  };
  const updateUser = (id: string, data: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
    sync(() => apiUpdate("user", id, data));
    createAuditEntry({ action: "User Updated", userId: "user-admin-001", userName: "System Admin", entityType: "user", entityId: id, target: `User ${id} updated`, type: "update" });
  };
  const deleteUser = (id: string) => {
    const user = usersList.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    sync(() => apiDelete("user", id));

    // Also clean up the corresponding role entity
    if (user) {
      if (user.role === "provider") {
        const prov = providers.find((p) => p.userId === id);
        if (prov) {
          setProviders((prev) => prev.filter((p) => p.userId !== id));
          sync(() => apiDelete("provider", prov.id));
        }
      } else if (user.role === "patient") {
        const pat = patients.find((p) => p.userId === id);
        if (pat) {
          setPatients((prev) => prev.filter((p) => p.userId !== id));
          sync(() => apiDelete("patient", pat.id));
        }
      } else if (user.role === "pharmacy") {
        const ph = pharmaciesList.find((p) => p.userId === id);
        if (ph) {
          setPharmacies((prev) => prev.filter((p) => p.userId !== id));
          sync(() => apiDelete("pharmacy", ph.id));
        }
      }
    }

    createAuditEntry({ action: "User Deleted", userId: "user-admin-001", userName: "System Admin", entityType: "user", entityId: id, target: `User ${id} (${user?.name || "unknown"}) deleted`, type: "delete" });
  };

  // =====================
  // Insurance Plan CRUD
  // =====================
  const addInsurancePlan = (plan: InsurancePlan) => {
    setInsurancePlans((prev) => [...prev, plan]);
    sync(() => createEntity("insurancePlan", plan));
  };
  const updateInsurancePlan = (id: string, data: Partial<InsurancePlan>) => {
    setInsurancePlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("insurancePlan", id, data));
  };
  const deleteInsurancePlan = (id: string) => {
    setInsurancePlans((prev) => prev.filter((p) => p.id !== id));
    sync(() => apiDelete("insurancePlan", id));
  };

  // =====================
  // Adherence CRUD
  // =====================
  const addAdherenceRecord = (record: AdherenceRecord) => {
    setAdherence((prev) => [...prev, record]);
    sync(() => createEntity("adherenceRecord", record));
  };
  const toggleAdherence = (id: string) => {
    setAdherence((prev) => {
      const updated = prev.map((r) => (r.id === id ? { ...r, taken: !r.taken } : r));
      const toggled = updated.find((r) => r.id === id);
      if (toggled) sync(() => apiUpdate("adherenceRecord", id, { taken: toggled.taken }));
      return updated;
    });
  };

  // =====================
  // Prior Auth CRUD
  // =====================
  const addPriorAuth = (pa: PriorAuthorization) => {
    setPriorAuths((prev) => [...prev, pa]);
    sync(() => createEntity("priorAuthorization", pa));
    createAuditEntry({ action: "Prior Auth Submitted", userId: pa.providerId, userName: providers.find((p) => p.id === pa.providerId)?.name || "", entityType: "prior_auth", entityId: pa.id, target: `${pa.medication} PA for ${patients.find((p) => p.id === pa.patientId)?.name || ""}`, type: "create" });
  };
  const updatePriorAuth = (id: string, data: Partial<PriorAuthorization>) => {
    setPriorAuths((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    sync(() => apiUpdate("priorAuthorization", id, data));
    const action = data.status === "approved" ? "Prior Auth Approved" : data.status === "denied" ? "Prior Auth Denied" : "Prior Auth Updated";
    createAuditEntry({ action, userId: "system", userName: "Insurance System", entityType: "prior_auth", entityId: id, target: `PA ${id} ${data.status || "updated"}`, type: "update" });
  };

  // =====================
  // Clinical Alert CRUD
  // =====================
  const addClinicalAlert = (alert: ClinicalAlert) => {
    setAlerts((prev) => [...prev, alert]);
    sync(() => createEntity("clinicalAlert", alert));
    createAuditEntry({ action: "Clinical Alert Generated", userId: "system", userName: "System", entityType: "alert", entityId: alert.id, target: alert.title, type: "alert" });
  };
  const acknowledgeClinicalAlert = (id: string, acknowledgedBy: string) => {
    const updates = { status: "acknowledged" as const, acknowledgedAt: new Date().toISOString().split("T")[0], acknowledgedBy };
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
    sync(() => apiUpdate("clinicalAlert", id, updates));
    createAuditEntry({ action: "Clinical Alert Acknowledged", userId: "", userName: acknowledgedBy, entityType: "alert", entityId: id, target: `Alert ${id} acknowledged`, type: "update" });
  };
  const dismissClinicalAlert = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: "dismissed" as const } : a)));
    sync(() => apiUpdate("clinicalAlert", id, { status: "dismissed" }));
  };

  // =====================
  // Refill Request CRUD
  // =====================
  const addRefillRequest = (request: RefillRequest) => {
    setRefills((prev) => [...prev, request]);
    sync(() => createEntity("refillRequest", request));
    const pat = patients.find((p) => p.id === request.patientId);
    createAuditEntry({ action: "Refill Requested", userId: pat?.userId || "", userName: pat?.name || "", entityType: "refill", entityId: request.id, target: `${request.medication} refill requested`, type: "create" });
  };
  const updateRefillRequest = (id: string, data: Partial<RefillRequest>) => {
    setRefills((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
    sync(() => apiUpdate("refillRequest", id, data));
    const action = data.status === "approved" ? "Refill Approved" : data.status === "denied" ? "Refill Denied" : data.status === "completed" ? "Refill Completed" : "Refill Updated";
    createAuditEntry({ action, userId: "system", userName: data.processedBy || "System", entityType: "refill", entityId: id, target: `Refill ${id} ${data.status || "updated"}`, type: "update" });
  };

  // =====================
  // Audit Log
  // =====================
  const addAuditLog = (log: Omit<AuditLog, "id" | "timestamp">) => createAuditEntry(log);

  // =====================
  // Helper Functions
  // =====================
  const getPatientInsurancePlan = (patientId: string): InsurancePlan | undefined => {
    const pat = patients.find((p) => p.id === patientId);
    if (!pat) return undefined;
    const planId = patientInsuranceMap[pat.insuranceId];
    return insurancePlansList.find((p) => p.id === planId);
  };

  const getPatientAdherenceRate = (patientId: string): number => {
    const records = adherenceList.filter((r) => r.patientId === patientId);
    if (records.length === 0) return 0;
    const taken = records.filter((r) => r.taken).length;
    return Math.round((taken / records.length) * 100);
  };

  const checkFormulary = (medication: string, insurancePlanId: string) => {
    const plan = insurancePlansList.find((p) => p.id === insurancePlanId);
    if (!plan) return null;
    const tier = plan.formularyTier[medication];
    if (!tier) return { tier: 0, copay: 0, covered: false, requiresPA: plan.priorAuthRequired.includes(medication) };
    return { tier, copay: plan.copay[tier] || 0, covered: true, requiresPA: plan.priorAuthRequired.includes(medication) };
  };

  return (
    <DataContext.Provider
      value={{
        isLoading,
        patients,
        providers,
        pharmacies: pharmaciesList,
        prescriptions: prescriptionsList,
        medications: medicationsList,
        drugInteractions: interactionsList,
        users: usersList,
        insurancePlans: insurancePlansList,
        adherenceRecords: adherenceList,
        priorAuthorizations: priorAuthsList,
        clinicalAlerts: alertsList,
        refillRequests: refillsList,
        auditLogs: logsList,
        addPatient, updatePatient, deletePatient,
        addProvider, updateProvider, deleteProvider,
        addPharmacy, updatePharmacy, deletePharmacy,
        addPrescription, updatePrescription, deletePrescription,
        addMedication, updateMedication, deleteMedication,
        addDrugInteraction, updateDrugInteraction, deleteDrugInteraction,
        addUser, updateUser, deleteUser,
        addInsurancePlan, updateInsurancePlan, deleteInsurancePlan,
        addAdherenceRecord, toggleAdherence,
        addPriorAuth, updatePriorAuth,
        addClinicalAlert, acknowledgeClinicalAlert, dismissClinicalAlert,
        addRefillRequest, updateRefillRequest,
        addAuditLog,
        generateId,
        getPatientInsurancePlan,
        getPatientAdherenceRate,
        checkFormulary,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  return ctx || defaultContext;
}