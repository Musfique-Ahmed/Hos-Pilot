export interface MedicalRecord {
  id: string;
  date: string;
  hospitalName: string;
  doctorName: string;
  diagnosis: string;
  notes: string;
  vitals?: {
    bpSystolic?: number;
    bpDiastolic?: number;
    glucose?: number;
    weight?: number;
    heartRate?: number;
  };
}

export interface Patient {
  nid: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'M' | 'F' | 'Other';
  phone: string;
  email: string;
  nidVerificationStatus: 'PENDING' | 'VERIFIED' | 'FAILED';
  medicalHistory: MedicalRecord[];
  insuranceStatus: string;
  lastAccessedHospital: string;
  createdAt: string;
  updatedAt: string;
}

export interface MedicationItem {
  medicineName: string;
  genericName?: string;
  dosage: string;
  frequency: string;
  duration: number; // in days
  instructions: string;
}

export interface Prescription {
  prescriptionId: string;
  doctorName: string;
  doctorSpecialization: string;
  patientNID: string;
  patientName: string;
  medications: MedicationItem[];
  pharmacyId?: string;
  status: 'DRAFTED' | 'SENT' | 'FILLED' | 'COMPLETED';
  createdAt: string;
  expiresAt: string;
  notes?: string;
}

export interface BiomarkerDetails {
  value: number;
  unit: string;
  referenceRange: string;
  status: 'LOW' | 'NORMAL' | 'HIGH';
  severity: 'CRITICAL' | 'WARNING' | 'OK';
}

export interface LabReport {
  reportId: string;
  patientNID: string;
  reportDate: string;
  hospitalName: string;
  testType: string;
  ocrConfidence: number;
  extractedBiomarkers: Record<string, BiomarkerDetails>;
  aiExplanation: string;
  suggestedSpecialist?: string;
  createdAt: string;
}

export interface Medicine {
  medicineId: string;
  tradeName: string;
  genericName: string;
  manufacturer: string;
  strength: string;
  packSize: number;
  unitPrice: number;
  wholesalePrice: number;
  retailPrice: number;
  stock: number;
  reorderPoint: number;
  safetyStock: number;
  expiryDate: string;
}

export interface InventoryLog {
  logId: string;
  medicineId: string;
  tradeName: string;
  quantity: number;
  transactionType: 'PURCHASE' | 'SALE' | 'RETURN' | 'DAMAGE' | 'EXPIRY';
  transactionDate: string;
  unitCost: number;
}

export interface BillItem {
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface PatientBill {
  billId: string;
  patientNID: string;
  patientName: string;
  hospitalName: string;
  billDate: string;
  lineItems: BillItem[];
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID';
  paymentMethod?: string;
}

export interface VoiceCall {
  callId: string;
  patientNID: string;
  patientName: string;
  callType: 'APPOINTMENT' | 'REMINDER' | 'HEALTH_CHECK';
  callDate: string;
  durationSeconds: number;
  transcription: string;
  callOutcome: string;
  loggedData?: any;
}

export interface AuditLog {
  logId: string;
  userId: string;
  role: string;
  action: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface SymptomPredictionResult {
  disease: string;
  confidence: number;
  specialist: string;
  tests: string[];
  reasons: string[];
}
