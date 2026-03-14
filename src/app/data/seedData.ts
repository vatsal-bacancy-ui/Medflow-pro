// =============================================
// MEDFLOW PRO - SEED DATA
// 10 Patients, 5 Providers, 5 Pharmacies,
// 50 Medications, 20 Drug Interaction Rules,
// 50 Prescriptions
// =============================================

export type UserRole = "provider" | "patient" | "pharmacy" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Provider {
  id: string;
  userId: string;
  name: string;
  specialty: string;
  licenseNumber: string;
  phone: string;
  department: string;
  avatar: string;
}

export interface Patient {
  id: string;
  userId: string;
  name: string;
  dob: string;
  gender: string;
  phone: string;
  email: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  emergencyContact: string;
  insuranceId: string;
  avatar: string;
  status: "active" | "inactive";
}

export interface Pharmacy {
  id: string;
  userId: string;
  name: string;
  address: string;
  phone: string;
  fax: string;
  hours: string;
  type: "retail" | "hospital" | "mail-order";
  status: "active" | "inactive";
}

export interface Medication {
  id: string;
  name: string;
  genericName: string;
  category: string;
  form: string;
  strengths: string[];
  manufacturer: string;
  controlled: boolean;
  schedule?: string;
}

export interface DrugInteraction {
  id: string;
  drug1: string;
  drug2: string;
  severity: "mild" | "moderate" | "severe";
  description: string;
  recommendation: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  providerId: string;
  pharmacyId: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  status: "pending" | "sent" | "filled" | "cancelled" | "expired";
  createdAt: string;
  refills: number;
  refillsUsed: number;
}

export interface AdherenceRecord {
  id: string;
  patientId: string;
  prescriptionId: string;
  date: string;
  taken: boolean;
}

// NEW ENTITIES
export interface InsurancePlan {
  id: string;
  name: string;
  provider: string;
  type: "HMO" | "PPO" | "EPO" | "POS";
  formularyTier: Record<string, number>; // medication name -> tier (1-4)
  copay: Record<string, number>; // tier -> copay amount
  priorAuthRequired: string[]; // medication names requiring PA
  status: "active" | "inactive";
}

export interface PriorAuthorization {
  id: string;
  prescriptionId: string;
  patientId: string;
  providerId: string;
  medication: string;
  insurancePlanId: string;
  status: "submitted" | "pending_review" | "approved" | "denied";
  reason: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewNotes?: string;
  expiresAt?: string;
}

export interface ClinicalAlert {
  id: string;
  type: "interaction" | "allergy" | "duplicate" | "contraindication" | "adherence" | "lab_result";
  severity: "info" | "warning" | "critical";
  patientId: string;
  providerId?: string;
  prescriptionId?: string;
  title: string;
  message: string;
  createdAt: string;
  acknowledgedAt?: string;
  acknowledgedBy?: string;
  status: "active" | "acknowledged" | "dismissed";
}

export interface RefillRequest {
  id: string;
  prescriptionId: string;
  patientId: string;
  pharmacyId: string;
  medication: string;
  status: "requested" | "approved" | "denied" | "processing" | "completed";
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  userId: string;
  userName: string;
  entityType: string;
  entityId: string;
  target: string;
  timestamp: string;
  type: string;
  details?: string;
}

// =============================================
// PROVIDERS (5)
// =============================================
export const providers: Provider[] = [
  {
    id: "prov-001",
    userId: "user-prov-001",
    name: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    licenseNumber: "MD-2847-CA",
    phone: "(415) 555-0101",
    department: "Cardiology",
    avatar: "",
  },
  {
    id: "prov-002",
    userId: "user-prov-002",
    name: "Dr. James Mitchell",
    specialty: "Cardiology",
    licenseNumber: "MD-1923-CA",
    phone: "(415) 555-0102",
    department: "Cardiology",
    avatar: "",
  },
  {
    id: "prov-003",
    userId: "user-prov-003",
    name: "Dr. Maria Rodriguez",
    specialty: "Pediatrics",
    licenseNumber: "MD-3461-CA",
    phone: "(415) 555-0103",
    department: "Pediatrics",
    avatar: "",
  },
  {
    id: "prov-004",
    userId: "user-prov-004",
    name: "Dr. Robert Kim",
    specialty: "Neurology",
    licenseNumber: "MD-5782-CA",
    phone: "(415) 555-0104",
    department: "Neurology",
    avatar: "",
  },
  {
    id: "prov-005",
    userId: "user-prov-005",
    name: "Dr. Angela Thompson",
    specialty: "Oncology",
    licenseNumber: "MD-6194-CA",
    phone: "(415) 555-0105",
    department: "Oncology",
    avatar: "",
  },
];

// =============================================
// PATIENTS (10)
// =============================================
export const patients: Patient[] = [
  {
    id: "pat-001",
    userId: "user-pat-001",
    name: "John Williams",
    dob: "1985-03-15",
    gender: "Male",
    phone: "(415) 555-1001",
    email: "john.williams@email.com",
    bloodType: "A+",
    allergies: ["Penicillin", "Sulfa drugs"],
    conditions: ["Hypertension", "Type 2 Diabetes"],
    emergencyContact: "Mary Williams - (415) 555-1002",
    insuranceId: "INS-78432",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-002",
    userId: "user-pat-002",
    name: "Emily Davis",
    dob: "1992-07-22",
    gender: "Female",
    phone: "(415) 555-1003",
    email: "emily.davis@email.com",
    bloodType: "O-",
    allergies: ["Latex"],
    conditions: ["Asthma", "Seasonal Allergies"],
    emergencyContact: "Robert Davis - (415) 555-1004",
    insuranceId: "INS-23891",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-003",
    userId: "user-pat-003",
    name: "Michael Johnson",
    dob: "1978-11-08",
    gender: "Male",
    phone: "(415) 555-1005",
    email: "michael.johnson@email.com",
    bloodType: "B+",
    allergies: ["Aspirin", "Ibuprofen"],
    conditions: ["Coronary Artery Disease", "Hyperlipidemia"],
    emergencyContact: "Linda Johnson - (415) 555-1006",
    insuranceId: "INS-45672",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-004",
    userId: "user-pat-004",
    name: "Sarah Martinez",
    dob: "1990-01-30",
    gender: "Female",
    phone: "(415) 555-1007",
    email: "sarah.martinez@email.com",
    bloodType: "AB+",
    allergies: [],
    conditions: ["Migraine", "Anxiety Disorder"],
    emergencyContact: "Carlos Martinez - (415) 555-1008",
    insuranceId: "INS-67823",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-005",
    userId: "user-pat-005",
    name: "David Lee",
    dob: "1965-06-12",
    gender: "Male",
    phone: "(415) 555-1009",
    email: "david.lee@email.com",
    bloodType: "A-",
    allergies: ["Codeine", "Morphine"],
    conditions: ["COPD", "Osteoarthritis", "Hypertension"],
    emergencyContact: "Susan Lee - (415) 555-1010",
    insuranceId: "INS-89234",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-006",
    userId: "user-pat-006",
    name: "Jessica Brown",
    dob: "1988-09-25",
    gender: "Female",
    phone: "(415) 555-1011",
    email: "jessica.brown@email.com",
    bloodType: "O+",
    allergies: ["Amoxicillin"],
    conditions: ["Hypothyroidism"],
    emergencyContact: "Mark Brown - (415) 555-1012",
    insuranceId: "INS-34521",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-007",
    userId: "user-pat-007",
    name: "Robert Taylor",
    dob: "1972-04-17",
    gender: "Male",
    phone: "(415) 555-1013",
    email: "robert.taylor@email.com",
    bloodType: "B-",
    allergies: ["Erythromycin"],
    conditions: ["Atrial Fibrillation", "Heart Failure"],
    emergencyContact: "Patricia Taylor - (415) 555-1014",
    insuranceId: "INS-56789",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-008",
    userId: "user-pat-008",
    name: "Amanda Wilson",
    dob: "1995-12-03",
    gender: "Female",
    phone: "(415) 555-1015",
    email: "amanda.wilson@email.com",
    bloodType: "AB-",
    allergies: [],
    conditions: ["Depression", "Insomnia"],
    emergencyContact: "Thomas Wilson - (415) 555-1016",
    insuranceId: "INS-12345",
    avatar: "",
    status: "active",
  },
  {
    id: "pat-009",
    userId: "user-pat-009",
    name: "Christopher Garcia",
    dob: "1982-08-20",
    gender: "Male",
    phone: "(415) 555-1017",
    email: "chris.garcia@email.com",
    bloodType: "A+",
    allergies: ["Tetracycline"],
    conditions: ["Gout", "Kidney Stones"],
    emergencyContact: "Maria Garcia - (415) 555-1018",
    insuranceId: "INS-98765",
    avatar: "",
    status: "inactive",
  },
  {
    id: "pat-010",
    userId: "user-pat-010",
    name: "Stephanie Anderson",
    dob: "1999-02-14",
    gender: "Female",
    phone: "(415) 555-1019",
    email: "steph.anderson@email.com",
    bloodType: "O+",
    allergies: ["Penicillin", "Cephalosporins"],
    conditions: ["Epilepsy"],
    emergencyContact: "James Anderson - (415) 555-1020",
    insuranceId: "INS-11223",
    avatar: "",
    status: "active",
  },
];

// =============================================
// PHARMACIES (5)
// =============================================
export const pharmacies: Pharmacy[] = [
  {
    id: "pharm-001",
    userId: "user-pharm-001",
    name: "Bay Area Medical Pharmacy",
    address: "456 Market St, San Francisco, CA 94105",
    phone: "(415) 555-2001",
    fax: "(415) 555-2002",
    hours: "Mon-Fri 8AM-9PM, Sat-Sun 9AM-6PM",
    type: "retail",
    status: "active",
  },
  {
    id: "pharm-002",
    userId: "user-pharm-002",
    name: "SF General Hospital Pharmacy",
    address: "1001 Potrero Ave, San Francisco, CA 94110",
    phone: "(415) 555-2003",
    fax: "(415) 555-2004",
    hours: "24/7",
    type: "hospital",
    status: "active",
  },
  {
    id: "pharm-003",
    userId: "user-pharm-003",
    name: "Pacific Heights Drugstore",
    address: "2100 Fillmore St, San Francisco, CA 94115",
    phone: "(415) 555-2005",
    fax: "(415) 555-2006",
    hours: "Mon-Sat 8AM-8PM, Sun 10AM-5PM",
    type: "retail",
    status: "active",
  },
  {
    id: "pharm-004",
    userId: "user-pharm-004",
    name: "MedDirect Mail Pharmacy",
    address: "789 Industrial Blvd, Oakland, CA 94607",
    phone: "(510) 555-3001",
    fax: "(510) 555-3002",
    hours: "Mon-Fri 8AM-5PM",
    type: "mail-order",
    status: "active",
  },
  {
    id: "pharm-005",
    userId: "user-pharm-005",
    name: "Mission District Pharmacy",
    address: "3200 24th St, San Francisco, CA 94110",
    phone: "(415) 555-2007",
    fax: "(415) 555-2008",
    hours: "Mon-Fri 9AM-7PM, Sat 9AM-5PM",
    type: "retail",
    status: "inactive",
  },
];

// =============================================
// MEDICATIONS (50)
// =============================================
export const medications: Medication[] = [
  { id: "med-001", name: "Lisinopril", genericName: "Lisinopril", category: "ACE Inhibitor", form: "Tablet", strengths: ["5mg", "10mg", "20mg", "40mg"], manufacturer: "Merck", controlled: false },
  { id: "med-002", name: "Metformin", genericName: "Metformin HCl", category: "Biguanide", form: "Tablet", strengths: ["500mg", "850mg", "1000mg"], manufacturer: "Bristol-Myers Squibb", controlled: false },
  { id: "med-003", name: "Atorvastatin", genericName: "Atorvastatin Calcium", category: "Statin", form: "Tablet", strengths: ["10mg", "20mg", "40mg", "80mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-004", name: "Amlodipine", genericName: "Amlodipine Besylate", category: "Calcium Channel Blocker", form: "Tablet", strengths: ["2.5mg", "5mg", "10mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-005", name: "Metoprolol", genericName: "Metoprolol Tartrate", category: "Beta Blocker", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "AstraZeneca", controlled: false },
  { id: "med-006", name: "Omeprazole", genericName: "Omeprazole", category: "PPI", form: "Capsule", strengths: ["10mg", "20mg", "40mg"], manufacturer: "AstraZeneca", controlled: false },
  { id: "med-007", name: "Losartan", genericName: "Losartan Potassium", category: "ARB", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "Merck", controlled: false },
  { id: "med-008", name: "Albuterol", genericName: "Albuterol Sulfate", category: "Bronchodilator", form: "Inhaler", strengths: ["90mcg/actuation"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-009", name: "Gabapentin", genericName: "Gabapentin", category: "Anticonvulsant", form: "Capsule", strengths: ["100mg", "300mg", "400mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-010", name: "Hydrochlorothiazide", genericName: "Hydrochlorothiazide", category: "Thiazide Diuretic", form: "Tablet", strengths: ["12.5mg", "25mg", "50mg"], manufacturer: "Novartis", controlled: false },
  { id: "med-011", name: "Sertraline", genericName: "Sertraline HCl", category: "SSRI", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-012", name: "Fluoxetine", genericName: "Fluoxetine HCl", category: "SSRI", form: "Capsule", strengths: ["10mg", "20mg", "40mg"], manufacturer: "Eli Lilly", controlled: false },
  { id: "med-013", name: "Amoxicillin", genericName: "Amoxicillin", category: "Penicillin Antibiotic", form: "Capsule", strengths: ["250mg", "500mg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-014", name: "Azithromycin", genericName: "Azithromycin", category: "Macrolide Antibiotic", form: "Tablet", strengths: ["250mg", "500mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-015", name: "Prednisone", genericName: "Prednisone", category: "Corticosteroid", form: "Tablet", strengths: ["1mg", "5mg", "10mg", "20mg", "50mg"], manufacturer: "Pharmacia", controlled: false },
  { id: "med-016", name: "Levothyroxine", genericName: "Levothyroxine Sodium", category: "Thyroid Hormone", form: "Tablet", strengths: ["25mcg", "50mcg", "75mcg", "100mcg", "125mcg"], manufacturer: "AbbVie", controlled: false },
  { id: "med-017", name: "Ibuprofen", genericName: "Ibuprofen", category: "NSAID", form: "Tablet", strengths: ["200mg", "400mg", "600mg", "800mg"], manufacturer: "Advil", controlled: false },
  { id: "med-018", name: "Acetaminophen", genericName: "Acetaminophen", category: "Analgesic", form: "Tablet", strengths: ["325mg", "500mg"], manufacturer: "Johnson & Johnson", controlled: false },
  { id: "med-019", name: "Warfarin", genericName: "Warfarin Sodium", category: "Anticoagulant", form: "Tablet", strengths: ["1mg", "2mg", "2.5mg", "5mg", "7.5mg", "10mg"], manufacturer: "Bristol-Myers Squibb", controlled: false },
  { id: "med-020", name: "Clopidogrel", genericName: "Clopidogrel Bisulfate", category: "Antiplatelet", form: "Tablet", strengths: ["75mg"], manufacturer: "Sanofi", controlled: false },
  { id: "med-021", name: "Furosemide", genericName: "Furosemide", category: "Loop Diuretic", form: "Tablet", strengths: ["20mg", "40mg", "80mg"], manufacturer: "Sanofi", controlled: false },
  { id: "med-022", name: "Pantoprazole", genericName: "Pantoprazole Sodium", category: "PPI", form: "Tablet", strengths: ["20mg", "40mg"], manufacturer: "Wyeth", controlled: false },
  { id: "med-023", name: "Escitalopram", genericName: "Escitalopram Oxalate", category: "SSRI", form: "Tablet", strengths: ["5mg", "10mg", "20mg"], manufacturer: "Forest Labs", controlled: false },
  { id: "med-024", name: "Duloxetine", genericName: "Duloxetine HCl", category: "SNRI", form: "Capsule", strengths: ["20mg", "30mg", "60mg"], manufacturer: "Eli Lilly", controlled: false },
  { id: "med-025", name: "Tramadol", genericName: "Tramadol HCl", category: "Opioid Analgesic", form: "Tablet", strengths: ["50mg", "100mg"], manufacturer: "Janssen", controlled: true, schedule: "Schedule IV" },
  { id: "med-026", name: "Oxycodone", genericName: "Oxycodone HCl", category: "Opioid Analgesic", form: "Tablet", strengths: ["5mg", "10mg", "15mg", "20mg", "30mg"], manufacturer: "Purdue", controlled: true, schedule: "Schedule II" },
  { id: "med-027", name: "Alprazolam", genericName: "Alprazolam", category: "Benzodiazepine", form: "Tablet", strengths: ["0.25mg", "0.5mg", "1mg", "2mg"], manufacturer: "Pfizer", controlled: true, schedule: "Schedule IV" },
  { id: "med-028", name: "Diazepam", genericName: "Diazepam", category: "Benzodiazepine", form: "Tablet", strengths: ["2mg", "5mg", "10mg"], manufacturer: "Roche", controlled: true, schedule: "Schedule IV" },
  { id: "med-029", name: "Zolpidem", genericName: "Zolpidem Tartrate", category: "Sedative-Hypnotic", form: "Tablet", strengths: ["5mg", "10mg"], manufacturer: "Sanofi", controlled: true, schedule: "Schedule IV" },
  { id: "med-030", name: "Insulin Glargine", genericName: "Insulin Glargine", category: "Long-Acting Insulin", form: "Injection", strengths: ["100units/mL"], manufacturer: "Sanofi", controlled: false },
  { id: "med-031", name: "Sitagliptin", genericName: "Sitagliptin Phosphate", category: "DPP-4 Inhibitor", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "Merck", controlled: false },
  { id: "med-032", name: "Empagliflozin", genericName: "Empagliflozin", category: "SGLT2 Inhibitor", form: "Tablet", strengths: ["10mg", "25mg"], manufacturer: "Boehringer", controlled: false },
  { id: "med-033", name: "Rosuvastatin", genericName: "Rosuvastatin Calcium", category: "Statin", form: "Tablet", strengths: ["5mg", "10mg", "20mg", "40mg"], manufacturer: "AstraZeneca", controlled: false },
  { id: "med-034", name: "Carvedilol", genericName: "Carvedilol", category: "Beta Blocker", form: "Tablet", strengths: ["3.125mg", "6.25mg", "12.5mg", "25mg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-035", name: "Spironolactone", genericName: "Spironolactone", category: "Potassium-Sparing Diuretic", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-036", name: "Digoxin", genericName: "Digoxin", category: "Cardiac Glycoside", form: "Tablet", strengths: ["0.125mg", "0.25mg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-037", name: "Amiodarone", genericName: "Amiodarone HCl", category: "Antiarrhythmic", form: "Tablet", strengths: ["200mg", "400mg"], manufacturer: "Wyeth", controlled: false },
  { id: "med-038", name: "Montelukast", genericName: "Montelukast Sodium", category: "Leukotriene Inhibitor", form: "Tablet", strengths: ["4mg", "5mg", "10mg"], manufacturer: "Merck", controlled: false },
  { id: "med-039", name: "Fluticasone", genericName: "Fluticasone Propionate", category: "Corticosteroid", form: "Inhaler", strengths: ["44mcg", "110mcg", "220mcg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-040", name: "Cetirizine", genericName: "Cetirizine HCl", category: "Antihistamine", form: "Tablet", strengths: ["5mg", "10mg"], manufacturer: "Pfizer", controlled: false },
  { id: "med-041", name: "Topiramate", genericName: "Topiramate", category: "Anticonvulsant", form: "Tablet", strengths: ["25mg", "50mg", "100mg", "200mg"], manufacturer: "Janssen", controlled: false },
  { id: "med-042", name: "Lamotrigine", genericName: "Lamotrigine", category: "Anticonvulsant", form: "Tablet", strengths: ["25mg", "100mg", "150mg", "200mg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-043", name: "Levetiracetam", genericName: "Levetiracetam", category: "Anticonvulsant", form: "Tablet", strengths: ["250mg", "500mg", "750mg", "1000mg"], manufacturer: "UCB", controlled: false },
  { id: "med-044", name: "Sumatriptan", genericName: "Sumatriptan Succinate", category: "Triptan", form: "Tablet", strengths: ["25mg", "50mg", "100mg"], manufacturer: "GlaxoSmithKline", controlled: false },
  { id: "med-045", name: "Allopurinol", genericName: "Allopurinol", category: "Xanthine Oxidase Inhibitor", form: "Tablet", strengths: ["100mg", "300mg"], manufacturer: "Prometheus", controlled: false },
  { id: "med-046", name: "Colchicine", genericName: "Colchicine", category: "Anti-Gout", form: "Tablet", strengths: ["0.6mg"], manufacturer: "Takeda", controlled: false },
  { id: "med-047", name: "Tamsulosin", genericName: "Tamsulosin HCl", category: "Alpha Blocker", form: "Capsule", strengths: ["0.4mg"], manufacturer: "Boehringer", controlled: false },
  { id: "med-048", name: "Finasteride", genericName: "Finasteride", category: "5-Alpha Reductase Inhibitor", form: "Tablet", strengths: ["1mg", "5mg"], manufacturer: "Merck", controlled: false },
  { id: "med-049", name: "Ciprofloxacin", genericName: "Ciprofloxacin HCl", category: "Fluoroquinolone", form: "Tablet", strengths: ["250mg", "500mg", "750mg"], manufacturer: "Bayer", controlled: false },
  { id: "med-050", name: "Doxycycline", genericName: "Doxycycline Hyclate", category: "Tetracycline Antibiotic", form: "Capsule", strengths: ["50mg", "100mg"], manufacturer: "Pfizer", controlled: false },
];

// =============================================
// DRUG INTERACTIONS (20)
// =============================================
export const drugInteractions: DrugInteraction[] = [
  { id: "di-001", drug1: "Warfarin", drug2: "Ibuprofen", severity: "severe", description: "Increased risk of bleeding when NSAIDs are combined with anticoagulants.", recommendation: "Avoid combination. Use acetaminophen for pain." },
  { id: "di-002", drug1: "Lisinopril", drug2: "Spironolactone", severity: "moderate", description: "Risk of hyperkalemia due to potassium retention.", recommendation: "Monitor potassium levels closely." },
  { id: "di-003", drug1: "Metformin", drug2: "Furosemide", severity: "mild", description: "Furosemide may increase metformin plasma levels.", recommendation: "Monitor blood glucose levels." },
  { id: "di-004", drug1: "Sertraline", drug2: "Tramadol", severity: "severe", description: "Risk of serotonin syndrome.", recommendation: "Avoid combination. Consider alternative analgesic." },
  { id: "di-005", drug1: "Warfarin", drug2: "Amiodarone", severity: "severe", description: "Amiodarone inhibits warfarin metabolism, increasing INR.", recommendation: "Reduce warfarin dose by 33-50%. Monitor INR frequently." },
  { id: "di-006", drug1: "Digoxin", drug2: "Amiodarone", severity: "severe", description: "Amiodarone increases digoxin levels.", recommendation: "Reduce digoxin dose by 50%. Monitor levels." },
  { id: "di-007", drug1: "Metoprolol", drug2: "Amlodipine", severity: "moderate", description: "Enhanced hypotensive and bradycardic effects.", recommendation: "Monitor heart rate and blood pressure." },
  { id: "di-008", drug1: "Alprazolam", drug2: "Oxycodone", severity: "severe", description: "Combined CNS depression risk. Respiratory depression possible.", recommendation: "Avoid concomitant use if possible." },
  { id: "di-009", drug1: "Fluoxetine", drug2: "Tramadol", severity: "severe", description: "Risk of serotonin syndrome and seizures.", recommendation: "Avoid combination." },
  { id: "di-010", drug1: "Ciprofloxacin", drug2: "Warfarin", severity: "moderate", description: "Ciprofloxacin may increase warfarin effect.", recommendation: "Monitor INR more frequently." },
  { id: "di-011", drug1: "Atorvastatin", drug2: "Amiodarone", severity: "moderate", description: "Increased risk of myopathy/rhabdomyolysis.", recommendation: "Do not exceed atorvastatin 40mg daily." },
  { id: "di-012", drug1: "Lisinopril", drug2: "Losartan", severity: "severe", description: "Dual RAAS blockade increases risk of renal failure.", recommendation: "Avoid combination." },
  { id: "di-013", drug1: "Escitalopram", drug2: "Sumatriptan", severity: "moderate", description: "Potential serotonin syndrome risk.", recommendation: "Use with caution. Monitor for symptoms." },
  { id: "di-014", drug1: "Gabapentin", drug2: "Oxycodone", severity: "severe", description: "Enhanced CNS depression. Respiratory depression risk.", recommendation: "Use lowest effective doses. Monitor closely." },
  { id: "di-015", drug1: "Carvedilol", drug2: "Digoxin", severity: "moderate", description: "Carvedilol may increase digoxin exposure.", recommendation: "Monitor digoxin levels." },
  { id: "di-016", drug1: "Omeprazole", drug2: "Clopidogrel", severity: "severe", description: "Omeprazole reduces clopidogrel activation.", recommendation: "Use pantoprazole instead." },
  { id: "di-017", drug1: "Duloxetine", drug2: "Tramadol", severity: "severe", description: "Risk of serotonin syndrome.", recommendation: "Avoid combination." },
  { id: "di-018", drug1: "Allopurinol", drug2: "Warfarin", severity: "mild", description: "Allopurinol may increase warfarin effect.", recommendation: "Monitor INR." },
  { id: "di-019", drug1: "Metformin", drug2: "Empagliflozin", severity: "mild", description: "Additive hypoglycemic effect.", recommendation: "Monitor blood glucose." },
  { id: "di-020", drug1: "Zolpidem", drug2: "Alprazolam", severity: "severe", description: "Enhanced CNS depression. Excessive sedation risk.", recommendation: "Avoid combination." },
];

// =============================================
// PRESCRIPTIONS (50)
// =============================================
export const prescriptions: Prescription[] = [
  { id: "rx-001", patientId: "pat-001", providerId: "prov-001", pharmacyId: "pharm-001", medication: "Lisinopril", dosage: "10mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning with water", status: "filled", createdAt: "2026-02-15", refills: 3, refillsUsed: 1 },
  { id: "rx-002", patientId: "pat-001", providerId: "prov-001", pharmacyId: "pharm-001", medication: "Metformin", dosage: "500mg", frequency: "Twice daily", duration: "90 days", instructions: "Take with meals", status: "filled", createdAt: "2026-02-15", refills: 3, refillsUsed: 1 },
  { id: "rx-003", patientId: "pat-001", providerId: "prov-002", pharmacyId: "pharm-001", medication: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", duration: "90 days", instructions: "Take at bedtime", status: "sent", createdAt: "2026-03-01", refills: 3, refillsUsed: 0 },
  { id: "rx-004", patientId: "pat-002", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Albuterol", dosage: "90mcg", frequency: "As needed", duration: "30 days", instructions: "2 puffs every 4-6 hours as needed for wheezing", status: "filled", createdAt: "2026-01-20", refills: 2, refillsUsed: 1 },
  { id: "rx-005", patientId: "pat-002", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Montelukast", dosage: "10mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the evening", status: "filled", createdAt: "2026-01-20", refills: 3, refillsUsed: 1 },
  { id: "rx-006", patientId: "pat-002", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Cetirizine", dosage: "10mg", frequency: "Once daily", duration: "30 days", instructions: "Take as needed for allergies", status: "filled", createdAt: "2026-02-10", refills: 5, refillsUsed: 2 },
  { id: "rx-007", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Metoprolol", dosage: "50mg", frequency: "Twice daily", duration: "90 days", instructions: "Take with food", status: "filled", createdAt: "2026-01-05", refills: 3, refillsUsed: 2 },
  { id: "rx-008", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Clopidogrel", dosage: "75mg", frequency: "Once daily", duration: "90 days", instructions: "Take at the same time each day", status: "filled", createdAt: "2026-01-05", refills: 3, refillsUsed: 2 },
  { id: "rx-009", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Rosuvastatin", dosage: "10mg", frequency: "Once daily", duration: "90 days", instructions: "Take at bedtime", status: "pending", createdAt: "2026-03-10", refills: 3, refillsUsed: 0 },
  { id: "rx-010", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Pantoprazole", dosage: "40mg", frequency: "Once daily", duration: "30 days", instructions: "Take 30 min before breakfast", status: "sent", createdAt: "2026-03-10", refills: 1, refillsUsed: 0 },
  { id: "rx-011", patientId: "pat-004", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Sumatriptan", dosage: "50mg", frequency: "As needed", duration: "30 days", instructions: "Take at onset of migraine. Max 200mg/day", status: "filled", createdAt: "2026-02-01", refills: 2, refillsUsed: 1 },
  { id: "rx-012", patientId: "pat-004", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Escitalopram", dosage: "10mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-01-15", refills: 3, refillsUsed: 2 },
  { id: "rx-013", patientId: "pat-004", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Topiramate", dosage: "25mg", frequency: "Twice daily", duration: "90 days", instructions: "Take with or without food", status: "sent", createdAt: "2026-03-05", refills: 3, refillsUsed: 0 },
  { id: "rx-014", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-01-10", refills: 3, refillsUsed: 2 },
  { id: "rx-015", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Lisinopril", dosage: "20mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-01-10", refills: 3, refillsUsed: 2 },
  { id: "rx-016", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours as needed", duration: "30 days", instructions: "Do not exceed 4000mg per day", status: "filled", createdAt: "2026-02-20", refills: 2, refillsUsed: 1 },
  { id: "rx-017", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-002", medication: "Fluticasone", dosage: "110mcg", frequency: "Twice daily", duration: "90 days", instructions: "Rinse mouth after use", status: "sent", createdAt: "2026-03-01", refills: 3, refillsUsed: 0 },
  { id: "rx-018", patientId: "pat-006", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Levothyroxine", dosage: "75mcg", frequency: "Once daily", duration: "90 days", instructions: "Take on empty stomach, 30 min before food", status: "filled", createdAt: "2026-01-25", refills: 3, refillsUsed: 2 },
  { id: "rx-019", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Warfarin", dosage: "5mg", frequency: "Once daily", duration: "90 days", instructions: "Take at the same time each day. Regular INR checks.", status: "filled", createdAt: "2026-01-15", refills: 3, refillsUsed: 2 },
  { id: "rx-020", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Digoxin", dosage: "0.125mg", frequency: "Once daily", duration: "90 days", instructions: "Check pulse before taking", status: "filled", createdAt: "2026-01-15", refills: 3, refillsUsed: 2 },
  { id: "rx-021", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Carvedilol", dosage: "6.25mg", frequency: "Twice daily", duration: "90 days", instructions: "Take with food", status: "filled", createdAt: "2026-01-15", refills: 3, refillsUsed: 2 },
  { id: "rx-022", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Furosemide", dosage: "40mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "pending", createdAt: "2026-03-12", refills: 3, refillsUsed: 0 },
  { id: "rx-023", patientId: "pat-008", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Sertraline", dosage: "50mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning with food", status: "filled", createdAt: "2026-02-01", refills: 3, refillsUsed: 1 },
  { id: "rx-024", patientId: "pat-008", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Zolpidem", dosage: "5mg", frequency: "At bedtime as needed", duration: "30 days", instructions: "Take immediately before bedtime", status: "filled", createdAt: "2026-02-01", refills: 1, refillsUsed: 1 },
  { id: "rx-025", patientId: "pat-009", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Allopurinol", dosage: "300mg", frequency: "Once daily", duration: "90 days", instructions: "Take after meals. Drink plenty of water", status: "filled", createdAt: "2026-01-20", refills: 3, refillsUsed: 2 },
  { id: "rx-026", patientId: "pat-009", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Colchicine", dosage: "0.6mg", frequency: "Once daily", duration: "90 days", instructions: "Take with or without food", status: "filled", createdAt: "2026-01-20", refills: 3, refillsUsed: 2 },
  { id: "rx-027", patientId: "pat-010", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Levetiracetam", dosage: "500mg", frequency: "Twice daily", duration: "90 days", instructions: "Do not stop abruptly", status: "filled", createdAt: "2026-02-10", refills: 3, refillsUsed: 1 },
  { id: "rx-028", patientId: "pat-010", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Lamotrigine", dosage: "100mg", frequency: "Twice daily", duration: "90 days", instructions: "Report any rash immediately", status: "sent", createdAt: "2026-03-08", refills: 3, refillsUsed: 0 },
  { id: "rx-029", patientId: "pat-001", providerId: "prov-001", pharmacyId: "pharm-001", medication: "Metformin", dosage: "1000mg", frequency: "Twice daily", duration: "90 days", instructions: "Take with meals. Increased dosage.", status: "pending", createdAt: "2026-03-14", refills: 3, refillsUsed: 0 },
  { id: "rx-030", patientId: "pat-002", providerId: "prov-003", pharmacyId: "pharm-003", medication: "Fluticasone", dosage: "110mcg", frequency: "Twice daily", duration: "30 days", instructions: "2 puffs twice daily", status: "pending", createdAt: "2026-03-13", refills: 1, refillsUsed: 0 },
  { id: "rx-031", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-02-05", refills: 3, refillsUsed: 1 },
  { id: "rx-032", patientId: "pat-004", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Gabapentin", dosage: "300mg", frequency: "Three times daily", duration: "30 days", instructions: "Titrate slowly", status: "pending", createdAt: "2026-03-12", refills: 1, refillsUsed: 0 },
  { id: "rx-033", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Hydrochlorothiazide", dosage: "25mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-01-10", refills: 3, refillsUsed: 2 },
  { id: "rx-034", patientId: "pat-006", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Omeprazole", dosage: "20mg", frequency: "Once daily", duration: "30 days", instructions: "Take 30 min before breakfast", status: "cancelled", createdAt: "2026-02-28", refills: 0, refillsUsed: 0 },
  { id: "rx-035", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Amiodarone", dosage: "200mg", frequency: "Once daily", duration: "90 days", instructions: "Take with food. Regular thyroid and liver monitoring.", status: "sent", createdAt: "2026-03-10", refills: 3, refillsUsed: 0 },
  { id: "rx-036", patientId: "pat-008", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Duloxetine", dosage: "30mg", frequency: "Once daily", duration: "30 days", instructions: "Swallow whole. Do not crush.", status: "pending", createdAt: "2026-03-13", refills: 1, refillsUsed: 0 },
  { id: "rx-037", patientId: "pat-009", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Tamsulosin", dosage: "0.4mg", frequency: "Once daily", duration: "90 days", instructions: "Take 30 min after same meal each day", status: "filled", createdAt: "2026-02-15", refills: 3, refillsUsed: 1 },
  { id: "rx-038", patientId: "pat-010", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Gabapentin", dosage: "100mg", frequency: "Three times daily", duration: "30 days", instructions: "Previous prescription - completed", status: "expired", createdAt: "2025-11-15", refills: 0, refillsUsed: 0 },
  { id: "rx-039", patientId: "pat-001", providerId: "prov-002", pharmacyId: "pharm-001", medication: "Amlodipine", dosage: "5mg", frequency: "Once daily", duration: "90 days", instructions: "Take in the morning", status: "filled", createdAt: "2026-02-15", refills: 3, refillsUsed: 1 },
  { id: "rx-040", patientId: "pat-002", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Azithromycin", dosage: "250mg", frequency: "Once daily", duration: "5 days", instructions: "Complete full course", status: "expired", createdAt: "2025-12-10", refills: 0, refillsUsed: 0 },
  { id: "rx-041", patientId: "pat-003", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours PRN", duration: "30 days", instructions: "Max 4g per day", status: "filled", createdAt: "2026-02-20", refills: 2, refillsUsed: 1 },
  { id: "rx-042", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Gabapentin", dosage: "300mg", frequency: "Three times daily", duration: "90 days", instructions: "For neuropathic pain", status: "sent", createdAt: "2026-03-05", refills: 3, refillsUsed: 0 },
  { id: "rx-043", patientId: "pat-006", providerId: "prov-005", pharmacyId: "pharm-003", medication: "Prednisone", dosage: "10mg", frequency: "Once daily", duration: "14 days", instructions: "Taper as directed", status: "cancelled", createdAt: "2026-02-25", refills: 0, refillsUsed: 0 },
  { id: "rx-044", patientId: "pat-007", providerId: "prov-002", pharmacyId: "pharm-002", medication: "Spironolactone", dosage: "25mg", frequency: "Once daily", duration: "90 days", instructions: "Monitor potassium levels", status: "filled", createdAt: "2026-01-15", refills: 3, refillsUsed: 2 },
  { id: "rx-045", patientId: "pat-008", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Fluoxetine", dosage: "20mg", frequency: "Once daily", duration: "90 days", instructions: "Previous SSRI - switched to sertraline", status: "cancelled", createdAt: "2025-11-01", refills: 3, refillsUsed: 0 },
  { id: "rx-046", patientId: "pat-009", providerId: "prov-001", pharmacyId: "pharm-003", medication: "Losartan", dosage: "50mg", frequency: "Once daily", duration: "90 days", instructions: "Take at bedtime", status: "pending", createdAt: "2026-03-14", refills: 3, refillsUsed: 0 },
  { id: "rx-047", patientId: "pat-010", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Cetirizine", dosage: "10mg", frequency: "Once daily", duration: "30 days", instructions: "As needed for allergies", status: "filled", createdAt: "2026-02-10", refills: 5, refillsUsed: 1 },
  { id: "rx-048", patientId: "pat-001", providerId: "prov-001", pharmacyId: "pharm-001", medication: "Omeprazole", dosage: "20mg", frequency: "Once daily", duration: "30 days", instructions: "Take before breakfast", status: "expired", createdAt: "2025-10-15", refills: 1, refillsUsed: 1 },
  { id: "rx-049", patientId: "pat-004", providerId: "prov-004", pharmacyId: "pharm-001", medication: "Alprazolam", dosage: "0.25mg", frequency: "As needed", duration: "30 days", instructions: "Max 3 times daily for acute anxiety", status: "filled", createdAt: "2026-02-01", refills: 0, refillsUsed: 0 },
  { id: "rx-050", patientId: "pat-005", providerId: "prov-001", pharmacyId: "pharm-004", medication: "Insulin Glargine", dosage: "100units/mL", frequency: "Once daily at bedtime", duration: "90 days", instructions: "Inject subcutaneously. Rotate injection sites.", status: "sent", createdAt: "2026-03-10", refills: 3, refillsUsed: 0 },
];

// =============================================
// INSURANCE PLANS (5)
// =============================================
export const insurancePlans: InsurancePlan[] = [
  {
    id: "ins-plan-001", name: "Blue Shield Gold PPO", provider: "Blue Shield of California", type: "PPO",
    formularyTier: { Lisinopril: 1, Metformin: 1, Atorvastatin: 1, Amlodipine: 1, Metoprolol: 1, Omeprazole: 1, Losartan: 1, Albuterol: 2, Gabapentin: 2, Sertraline: 1, Levothyroxine: 1, Warfarin: 1, Clopidogrel: 2, Furosemide: 1, Pantoprazole: 2, Escitalopram: 1, Duloxetine: 2, Tramadol: 3, Oxycodone: 4, Alprazolam: 3, Sumatriptan: 2, Rosuvastatin: 2 },
    copay: { 1: 5, 2: 15, 3: 35, 4: 75 },
    priorAuthRequired: ["Oxycodone", "Insulin Glargine", "Duloxetine", "Empagliflozin"],
    status: "active",
  },
  {
    id: "ins-plan-002", name: "Kaiser Permanente HMO", provider: "Kaiser Permanente", type: "HMO",
    formularyTier: { Lisinopril: 1, Metformin: 1, Atorvastatin: 1, Amlodipine: 1, Metoprolol: 1, Omeprazole: 1, Losartan: 2, Albuterol: 1, Gabapentin: 2, Sertraline: 1, Levothyroxine: 1, Warfarin: 1, Clopidogrel: 2, Furosemide: 1, Escitalopram: 2, Tramadol: 3, Alprazolam: 3, Sumatriptan: 3, Rosuvastatin: 2 },
    copay: { 1: 10, 2: 25, 3: 50, 4: 100 },
    priorAuthRequired: ["Oxycodone", "Alprazolam", "Zolpidem", "Amiodarone"],
    status: "active",
  },
  {
    id: "ins-plan-003", name: "Aetna Choice POS", provider: "Aetna", type: "POS",
    formularyTier: { Lisinopril: 1, Metformin: 1, Atorvastatin: 2, Amlodipine: 1, Metoprolol: 1, Omeprazole: 2, Losartan: 1, Albuterol: 1, Gabapentin: 2, Sertraline: 2, Levothyroxine: 1, Warfarin: 1, Furosemide: 1, Pantoprazole: 2, Escitalopram: 2, Duloxetine: 3, Tramadol: 3, Oxycodone: 4, Rosuvastatin: 2 },
    copay: { 1: 10, 2: 30, 3: 50, 4: 80 },
    priorAuthRequired: ["Oxycodone", "Tramadol", "Insulin Glargine"],
    status: "active",
  },
  {
    id: "ins-plan-004", name: "UnitedHealth EPO", provider: "UnitedHealthcare", type: "EPO",
    formularyTier: { Lisinopril: 1, Metformin: 1, Atorvastatin: 1, Amlodipine: 1, Metoprolol: 1, Omeprazole: 1, Losartan: 1, Albuterol: 1, Gabapentin: 1, Sertraline: 1, Levothyroxine: 1, Warfarin: 1, Clopidogrel: 1, Furosemide: 1, Pantoprazole: 1, Escitalopram: 1, Duloxetine: 2, Tramadol: 2, Oxycodone: 3, Alprazolam: 2, Rosuvastatin: 1 },
    copay: { 1: 0, 2: 15, 3: 40, 4: 90 },
    priorAuthRequired: ["Oxycodone", "Diazepam"],
    status: "active",
  },
  {
    id: "ins-plan-005", name: "Cigna Open Access Plus", provider: "Cigna", type: "PPO",
    formularyTier: { Lisinopril: 1, Metformin: 1, Atorvastatin: 1, Amlodipine: 1, Metoprolol: 2, Omeprazole: 1, Losartan: 1, Albuterol: 1, Gabapentin: 2, Sertraline: 1, Levothyroxine: 1, Warfarin: 2, Clopidogrel: 2, Furosemide: 1, Pantoprazole: 2, Escitalopram: 2, Duloxetine: 3, Tramadol: 3, Oxycodone: 4, Rosuvastatin: 2 },
    copay: { 1: 5, 2: 20, 3: 45, 4: 85 },
    priorAuthRequired: ["Oxycodone", "Alprazolam", "Duloxetine", "Insulin Glargine"],
    status: "active",
  },
];

// Map patient insuranceId to insurance plan
export const patientInsuranceMap: Record<string, string> = {
  "INS-78432": "ins-plan-001",
  "INS-23891": "ins-plan-002",
  "INS-45672": "ins-plan-003",
  "INS-67823": "ins-plan-001",
  "INS-89234": "ins-plan-004",
  "INS-34521": "ins-plan-002",
  "INS-56789": "ins-plan-003",
  "INS-12345": "ins-plan-005",
  "INS-98765": "ins-plan-004",
  "INS-11223": "ins-plan-001",
};

// =============================================
// ADHERENCE RECORDS (seed)
// =============================================
function generateAdherenceRecords(): AdherenceRecord[] {
  const records: AdherenceRecord[] = [];
  const filledRxIds = ["rx-001","rx-002","rx-004","rx-005","rx-006","rx-007","rx-008","rx-011","rx-012","rx-014","rx-015","rx-016","rx-018","rx-019","rx-020","rx-021","rx-023","rx-024","rx-025","rx-026","rx-027","rx-031","rx-033","rx-037","rx-039","rx-041","rx-044","rx-047","rx-049"];
  const rxPatientMap: Record<string,string> = { "rx-001":"pat-001","rx-002":"pat-001","rx-004":"pat-002","rx-005":"pat-002","rx-006":"pat-002","rx-007":"pat-003","rx-008":"pat-003","rx-011":"pat-004","rx-012":"pat-004","rx-014":"pat-005","rx-015":"pat-005","rx-016":"pat-005","rx-018":"pat-006","rx-019":"pat-007","rx-020":"pat-007","rx-021":"pat-007","rx-023":"pat-008","rx-024":"pat-008","rx-025":"pat-009","rx-026":"pat-009","rx-027":"pat-010","rx-031":"pat-003","rx-033":"pat-005","rx-037":"pat-009","rx-039":"pat-001","rx-041":"pat-003","rx-044":"pat-007","rx-047":"pat-010","rx-049":"pat-004" };
  let counter = 1;
  const seed = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return Math.abs(h); };
  for (const rxId of filledRxIds) {
    const patId = rxPatientMap[rxId];
    for (let d = 0; d < 14; d++) {
      const date = new Date(2026, 2, 1 + d);
      const adherenceRate = patId === "pat-001" ? 0.93 : patId === "pat-002" ? 0.86 : patId === "pat-003" ? 0.78 : patId === "pat-004" ? 0.71 : patId === "pat-005" ? 0.95 : patId === "pat-006" ? 0.89 : patId === "pat-007" ? 0.82 : patId === "pat-008" ? 0.65 : patId === "pat-009" ? 0.60 : 0.88;
      const hash = seed(`${rxId}-${d}`);
      const taken = (hash % 100) / 100 < adherenceRate;
      records.push({ id: `adh-${String(counter++).padStart(4, "0")}`, patientId: patId, prescriptionId: rxId, date: date.toISOString().split("T")[0], taken });
    }
  }
  return records;
}
export const adherenceRecords: AdherenceRecord[] = generateAdherenceRecords();

// =============================================
// PRIOR AUTHORIZATIONS
// =============================================
export const priorAuthorizations: PriorAuthorization[] = [
  { id: "pa-001", prescriptionId: "rx-050", patientId: "pat-005", providerId: "prov-001", medication: "Insulin Glargine", insurancePlanId: "ins-plan-004", status: "approved", reason: "Patient has Type 2 Diabetes uncontrolled with oral medications alone. HbA1c > 9.0%.", submittedAt: "2026-03-08", reviewedAt: "2026-03-09", reviewNotes: "Approved for 12 months. Step therapy met.", expiresAt: "2027-03-09" },
  { id: "pa-002", prescriptionId: "rx-036", patientId: "pat-008", providerId: "prov-004", medication: "Duloxetine", insurancePlanId: "ins-plan-005", status: "pending_review", reason: "Patient failed SSRI therapy (fluoxetine, sertraline). Switching to SNRI for treatment-resistant depression.", submittedAt: "2026-03-13" },
  { id: "pa-003", prescriptionId: "rx-049", patientId: "pat-004", providerId: "prov-004", medication: "Alprazolam", insurancePlanId: "ins-plan-001", status: "approved", reason: "Acute anxiety disorder with panic attacks. Short-term use only.", submittedAt: "2026-01-28", reviewedAt: "2026-01-30", reviewNotes: "Approved for 30 days. Non-renewable.", expiresAt: "2026-03-01" },
  { id: "pa-004", prescriptionId: "", patientId: "pat-003", providerId: "prov-002", medication: "Oxycodone", insurancePlanId: "ins-plan-003", status: "denied", reason: "Post-surgical pain management for coronary bypass.", submittedAt: "2026-02-20", reviewedAt: "2026-02-22", reviewNotes: "Denied. Acetaminophen + tramadol should be tried first." },
  { id: "pa-005", prescriptionId: "", patientId: "pat-005", providerId: "prov-001", medication: "Empagliflozin", insurancePlanId: "ins-plan-004", status: "submitted", reason: "Adjunct therapy for Type 2 Diabetes. Metformin monotherapy insufficient.", submittedAt: "2026-03-14" },
];

// =============================================
// CLINICAL ALERTS
// =============================================
export const clinicalAlerts: ClinicalAlert[] = [
  { id: "ca-001", type: "interaction", severity: "critical", patientId: "pat-007", providerId: "prov-002", prescriptionId: "rx-035", title: "Severe Drug Interaction: Warfarin + Amiodarone", message: "Patient Robert Taylor is on Warfarin 5mg and has been prescribed Amiodarone 200mg. Amiodarone inhibits warfarin metabolism, significantly increasing INR and bleeding risk.", createdAt: "2026-03-10", status: "active" },
  { id: "ca-002", type: "adherence", severity: "warning", patientId: "pat-009", title: "Low Medication Adherence", message: "Christopher Garcia has an adherence rate of 60% over the past 14 days for Allopurinol and Colchicine. Risk of gout flare-up.", createdAt: "2026-03-12", status: "active" },
  { id: "ca-003", type: "allergy", severity: "critical", patientId: "pat-001", providerId: "prov-001", title: "Allergy Alert: Penicillin Allergy", message: "John Williams has a documented Penicillin allergy. Avoid Amoxicillin, Ampicillin, and related beta-lactam antibiotics.", createdAt: "2026-03-01", acknowledgedAt: "2026-03-01", acknowledgedBy: "Dr. Sarah Chen", status: "acknowledged" },
  { id: "ca-004", type: "duplicate", severity: "warning", patientId: "pat-005", providerId: "prov-001", prescriptionId: "rx-042", title: "Duplicate Therapy Detected", message: "David Lee has been prescribed Gabapentin 300mg TID while already having an existing Gabapentin prescription.", createdAt: "2026-03-05", status: "active" },
  { id: "ca-005", type: "contraindication", severity: "critical", patientId: "pat-003", providerId: "prov-002", title: "Contraindication: NSAID Use with CAD", message: "Michael Johnson has Coronary Artery Disease. NSAIDs are contraindicated in CAD patients.", createdAt: "2026-02-15", acknowledgedAt: "2026-02-15", acknowledgedBy: "Dr. James Mitchell", status: "acknowledged" },
  { id: "ca-006", type: "adherence", severity: "warning", patientId: "pat-008", title: "Low Adherence: Sertraline", message: "Amanda Wilson has adherence rate of 65% for Sertraline 50mg. Depression medication non-adherence increases relapse risk.", createdAt: "2026-03-11", status: "active" },
  { id: "ca-007", type: "lab_result", severity: "info", patientId: "pat-007", providerId: "prov-002", title: "INR Monitoring Due", message: "Robert Taylor is on Warfarin therapy. Next INR check is overdue by 3 days.", createdAt: "2026-03-13", status: "active" },
  { id: "ca-008", type: "interaction", severity: "critical", patientId: "pat-004", providerId: "prov-004", title: "Interaction: Escitalopram + Sumatriptan", message: "Sarah Martinez is on Escitalopram 10mg and Sumatriptan 50mg. Moderate risk of serotonin syndrome.", createdAt: "2026-02-01", acknowledgedAt: "2026-02-02", acknowledgedBy: "Dr. Robert Kim", status: "acknowledged" },
  { id: "ca-009", type: "interaction", severity: "critical", patientId: "pat-007", providerId: "prov-002", title: "Digoxin + Amiodarone Interaction", message: "Robert Taylor is on Digoxin 0.125mg. Adding Amiodarone will increase digoxin levels. Reduce dose by 50%.", createdAt: "2026-03-10", status: "active" },
  { id: "ca-010", type: "contraindication", severity: "warning", patientId: "pat-010", providerId: "prov-004", title: "Epilepsy Medication Change Alert", message: "Stephanie Anderson is being transitioned from Levetiracetam to Lamotrigine. Ensure gradual cross-titration.", createdAt: "2026-03-08", status: "active" },
];

// =============================================
// REFILL REQUESTS
// =============================================
export const refillRequests: RefillRequest[] = [
  { id: "rr-001", prescriptionId: "rx-001", patientId: "pat-001", pharmacyId: "pharm-001", medication: "Lisinopril", status: "completed", requestedAt: "2026-03-01", processedAt: "2026-03-02", processedBy: "Bay Area Medical Pharmacy" },
  { id: "rr-002", prescriptionId: "rx-002", patientId: "pat-001", pharmacyId: "pharm-001", medication: "Metformin", status: "completed", requestedAt: "2026-03-01", processedAt: "2026-03-02", processedBy: "Bay Area Medical Pharmacy" },
  { id: "rr-003", prescriptionId: "rx-004", patientId: "pat-002", pharmacyId: "pharm-003", medication: "Albuterol", status: "requested", requestedAt: "2026-03-13" },
  { id: "rr-004", prescriptionId: "rx-007", patientId: "pat-003", pharmacyId: "pharm-002", medication: "Metoprolol", status: "approved", requestedAt: "2026-03-10", processedAt: "2026-03-11", processedBy: "SF General Hospital Pharmacy" },
  { id: "rr-005", prescriptionId: "rx-012", patientId: "pat-004", pharmacyId: "pharm-001", medication: "Escitalopram", status: "processing", requestedAt: "2026-03-12", processedAt: "2026-03-12", processedBy: "Bay Area Medical Pharmacy" },
  { id: "rr-006", prescriptionId: "rx-019", patientId: "pat-007", pharmacyId: "pharm-002", medication: "Warfarin", status: "completed", requestedAt: "2026-02-28", processedAt: "2026-03-01", processedBy: "SF General Hospital Pharmacy" },
  { id: "rr-007", prescriptionId: "rx-025", patientId: "pat-009", pharmacyId: "pharm-003", medication: "Allopurinol", status: "denied", requestedAt: "2026-03-11", processedAt: "2026-03-12", processedBy: "Pacific Heights Drugstore", notes: "All refills exhausted." },
  { id: "rr-008", prescriptionId: "rx-027", patientId: "pat-010", pharmacyId: "pharm-001", medication: "Levetiracetam", status: "requested", requestedAt: "2026-03-14" },
  { id: "rr-009", prescriptionId: "rx-018", patientId: "pat-006", pharmacyId: "pharm-003", medication: "Levothyroxine", status: "approved", requestedAt: "2026-03-09", processedAt: "2026-03-10", processedBy: "Pacific Heights Drugstore" },
  { id: "rr-010", prescriptionId: "rx-023", patientId: "pat-008", pharmacyId: "pharm-001", medication: "Sertraline", status: "requested", requestedAt: "2026-03-14" },
];

// =============================================
// AUDIT LOGS (seed)
// =============================================
export const auditLogs: AuditLog[] = [
  { id: "log-001", action: "Prescription Created", userId: "user-prov-001", userName: "Dr. Sarah Chen", entityType: "prescription", entityId: "rx-029", target: "Metformin 1000mg for John Williams", timestamp: "2026-03-14 09:23 AM", type: "create" },
  { id: "log-002", action: "Prescription Filled", userId: "user-pharm-001", userName: "Bay Area Medical Pharmacy", entityType: "prescription", entityId: "rx-001", target: "Lisinopril 10mg - Refill #1", timestamp: "2026-03-14 08:45 AM", type: "update" },
  { id: "log-003", action: "Patient Record Updated", userId: "user-prov-002", userName: "Dr. James Mitchell", entityType: "patient", entityId: "pat-003", target: "Michael Johnson - conditions updated", timestamp: "2026-03-13 04:12 PM", type: "update" },
  { id: "log-004", action: "Refill Requested", userId: "user-pat-002", userName: "Emily Davis", entityType: "refill", entityId: "rr-003", target: "Albuterol 90mcg refill", timestamp: "2026-03-13 02:30 PM", type: "create" },
  { id: "log-005", action: "Clinical Alert Generated", userId: "system", userName: "System", entityType: "alert", entityId: "ca-001", target: "Warfarin + Amiodarone interaction", timestamp: "2026-03-13 11:15 AM", type: "alert" },
  { id: "log-006", action: "User Login", userId: "user-prov-004", userName: "Dr. Robert Kim", entityType: "system", entityId: "", target: "Provider Portal", timestamp: "2026-03-13 09:00 AM", type: "auth" },
  { id: "log-007", action: "Prescription Cancelled", userId: "user-prov-005", userName: "Dr. Angela Thompson", entityType: "prescription", entityId: "rx-043", target: "Prednisone 10mg cancelled", timestamp: "2026-03-12 05:45 PM", type: "delete" },
  { id: "log-008", action: "Pharmacy Status Changed", userId: "user-admin-001", userName: "System Admin", entityType: "pharmacy", entityId: "pharm-005", target: "Mission District Pharmacy → inactive", timestamp: "2026-03-12 03:20 PM", type: "update" },
  { id: "log-009", action: "Prior Auth Submitted", userId: "user-prov-001", userName: "Dr. Sarah Chen", entityType: "prior_auth", entityId: "pa-005", target: "Empagliflozin PA for David Lee", timestamp: "2026-03-14 10:05 AM", type: "create" },
  { id: "log-010", action: "Clinical Alert Acknowledged", userId: "user-prov-002", userName: "Dr. James Mitchell", entityType: "alert", entityId: "ca-005", target: "NSAID Contraindication acknowledged", timestamp: "2026-02-15 02:30 PM", type: "update" },
  { id: "log-011", action: "Prior Auth Approved", userId: "system", userName: "Insurance System", entityType: "prior_auth", entityId: "pa-001", target: "Insulin Glargine PA approved", timestamp: "2026-03-09 11:00 AM", type: "update" },
  { id: "log-012", action: "Refill Denied", userId: "user-pharm-003", userName: "Pacific Heights Drugstore", entityType: "refill", entityId: "rr-007", target: "Allopurinol - refills exhausted", timestamp: "2026-03-12 09:30 AM", type: "update" },
  { id: "log-013", action: "New Patient Registered", userId: "user-admin-001", userName: "System Admin", entityType: "patient", entityId: "pat-010", target: "Stephanie Anderson added", timestamp: "2026-02-08 10:00 AM", type: "create" },
  { id: "log-014", action: "Drug Interaction Rule Added", userId: "user-admin-001", userName: "System Admin", entityType: "drug_interaction", entityId: "di-020", target: "Zolpidem + Alprazolam rule", timestamp: "2026-01-15 03:00 PM", type: "create" },
  { id: "log-015", action: "Prior Auth Denied", userId: "system", userName: "Insurance System", entityType: "prior_auth", entityId: "pa-004", target: "Oxycodone PA denied", timestamp: "2026-02-22 04:00 PM", type: "update" },
];

// =============================================
// ALL USERS (login accounts)
// =============================================
export const users: User[] = [
  // Providers
  { id: "user-prov-001", name: "Dr. Sarah Chen", email: "sarah.chen@medflow.com", role: "provider" },
  { id: "user-prov-002", name: "Dr. James Mitchell", email: "james.mitchell@medflow.com", role: "provider" },
  { id: "user-prov-003", name: "Dr. Maria Rodriguez", email: "maria.rodriguez@medflow.com", role: "provider" },
  { id: "user-prov-004", name: "Dr. Robert Kim", email: "robert.kim@medflow.com", role: "provider" },
  { id: "user-prov-005", name: "Dr. Angela Thompson", email: "angela.thompson@medflow.com", role: "provider" },
  // Patients
  { id: "user-pat-001", name: "John Williams", email: "john.williams@email.com", role: "patient" },
  { id: "user-pat-002", name: "Emily Davis", email: "emily.davis@email.com", role: "patient" },
  { id: "user-pat-003", name: "Michael Johnson", email: "michael.johnson@email.com", role: "patient" },
  { id: "user-pat-004", name: "Sarah Martinez", email: "sarah.martinez@email.com", role: "patient" },
  { id: "user-pat-005", name: "David Lee", email: "david.lee@email.com", role: "patient" },
  { id: "user-pat-006", name: "Jessica Brown", email: "jessica.brown@email.com", role: "patient" },
  { id: "user-pat-007", name: "Robert Taylor", email: "robert.taylor@email.com", role: "patient" },
  { id: "user-pat-008", name: "Amanda Wilson", email: "amanda.wilson@email.com", role: "patient" },
  { id: "user-pat-009", name: "Christopher Garcia", email: "chris.garcia@email.com", role: "patient" },
  { id: "user-pat-010", name: "Stephanie Anderson", email: "steph.anderson@email.com", role: "patient" },
  // Pharmacies
  { id: "user-pharm-001", name: "Bay Area Medical Pharmacy", email: "info@bayareamedpharm.com", role: "pharmacy" },
  { id: "user-pharm-002", name: "SF General Hospital Pharmacy", email: "pharmacy@sfgeneral.com", role: "pharmacy" },
  { id: "user-pharm-003", name: "Pacific Heights Drugstore", email: "info@pacificheightsrx.com", role: "pharmacy" },
  { id: "user-pharm-004", name: "MedDirect Mail Pharmacy", email: "orders@meddirect.com", role: "pharmacy" },
  { id: "user-pharm-005", name: "Mission District Pharmacy", email: "info@missiondistrictrx.com", role: "pharmacy" },
  // Admin
  { id: "user-admin-001", name: "System Admin", email: "admin@medflow.com", role: "admin" },
];

// Helper functions
export function getPatientPrescriptions(patientId: string) {
  return prescriptions.filter((p) => p.patientId === patientId);
}

export function getProviderPrescriptions(providerId: string) {
  return prescriptions.filter((p) => p.providerId === providerId);
}

export function getPharmacyPrescriptions(pharmacyId: string) {
  return prescriptions.filter((p) => p.pharmacyId === pharmacyId);
}

export function checkDrugInteractions(drug1: string, drug2: string) {
  return drugInteractions.filter(
    (di) =>
      (di.drug1 === drug1 && di.drug2 === drug2) ||
      (di.drug1 === drug2 && di.drug2 === drug1)
  );
}

export function checkDrugAllergyConflict(drugName: string, allergies: string[]) {
  const allergyDrugMap: Record<string, string[]> = {
    Penicillin: ["Amoxicillin", "Ampicillin"],
    "Sulfa drugs": ["Sulfamethoxazole", "Sulfasalazine"],
    Aspirin: ["Aspirin"],
    Ibuprofen: ["Ibuprofen"],
    Codeine: ["Codeine", "Tramadol"],
    Morphine: ["Morphine", "Oxycodone"],
    Amoxicillin: ["Amoxicillin"],
    Erythromycin: ["Erythromycin", "Azithromycin"],
    Tetracycline: ["Doxycycline", "Tetracycline"],
    Cephalosporins: ["Cephalexin", "Ceftriaxone"],
    Latex: [],
  };

  for (const allergy of allergies) {
    const conflictingDrugs = allergyDrugMap[allergy] || [];
    if (conflictingDrugs.includes(drugName)) {
      return { hasConflict: true, allergy, drug: drugName };
    }
  }
  return { hasConflict: false };
}