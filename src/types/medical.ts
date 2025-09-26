export interface MedicalRecord {
  id: string;
  patientId: string;
  type: 'lab_result' | 'prescription' | 'diagnosis' | 'imaging' | 'vital_signs' | 'notes';
  title: string;
  description: string;
  data: Record<string, any>;
  encryptedData?: string;
  hash: string;
  timestamp: number;
  providerId?: string;
  providerName?: string;
  tags: string[];
  isEncrypted: boolean;
  accessLevel: 'private' | 'shared' | 'emergency';
}

export interface HealthData {
  vitals: {
    bloodPressure?: { systolic: number; diastolic: number };
    heartRate?: number;
    temperature?: number;
    weight?: number;
    height?: number;
    bloodSugar?: number;
  };
  symptoms: string[];
  medications: Medication[];
  allergies: string[];
  chronicConditions: string[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  prescribedBy: string;
}

export interface AccessPermission {
  id: string;
  grantedTo: string; // wallet address or doctor ID
  grantedBy: string; // patient wallet address
  recordIds: string[];
  accessLevel: 'read' | 'write' | 'emergency';
  expiresAt?: number;
  purpose: string;
  isActive: boolean;
  timestamp: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  walletAddress?: string;
  canAccessRecords: boolean;
}
