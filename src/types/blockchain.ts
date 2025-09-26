export interface FlowAccount {
  address: string;
  balance: string;
  keys: any[];
}

export interface SmartContractInteraction {
  transaction: string;
  status: 'pending' | 'sealed' | 'failed';
  events: any[];
  blockId: string;
  timestamp: number;
}

export interface NFTMetadata {
  id: string;
  name: string;
  description: string;
  image?: string;
  attributes: Array<{
    trait_type: string;
    value: string | number;
  }>;
  medicalData?: {
    type: string;
    encrypted: boolean;
    hash: string;
  };
}

export interface PrivacySettings {
  defaultAccessLevel: 'private' | 'shared';
  enableEmergencyAccess: boolean;
  dataRetentionPeriod: number; // in days
  allowResearchSharing: boolean;
  enableAIAnalysis: boolean;
  backupEnabled: boolean;
}
