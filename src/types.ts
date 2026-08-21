export type SchemeCategory = 
  | 'Education'
  | 'Agriculture'
  | 'Health'
  | 'Housing'
  | 'Employment'
  | 'Senior Citizens'
  | 'Women Welfare'
  | 'Disability Benefits'
  | 'Low Income Subsidies';

export interface Scheme {
  schemeId: string;
  schemeName: string;
  category: SchemeCategory;
  state: string; // e.g. "Karnataka", "India", "Maharashtra"
  incomeLimit: string; // e.g. "₹2.5 Lakh", "No Income Limit", "₹3 Lakh"
  incomeLimitValue?: number; // max income in INR
  ageLimit?: string;
  gender?: 'All' | 'Female' | 'Male' | 'Transgender';
  occupation?: string;
  educationLevel?: string;
  disabilityEligible?: boolean;
  benefitAmount: string; // e.g. "₹25,000 / year", "₹6,000 / year", "Up to ₹5 Lakh cover"
  deadline: string;
  description: string;
  eligibilitySummary: string;
  requiredDocuments: string[];
  applicationSteps: string[];
  officialUrl?: string;
  popular?: boolean;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Transgender' | 'Other';
  state: string;
  district: string;
  occupation: string;
  education: string;
  familyIncome: number; // e.g. 200000
  category: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';
  disability: boolean;
  preferredLanguage: 'English' | 'हिंदी' | 'ಕನ್ನಡ' | 'தமிழ்' | 'తెలుగు' | 'मराठी';
  phone: string;
  email: string;
}

export interface CitizenDocument {
  documentId: string;
  userId: string;
  documentType: 'Aadhaar' | 'Income Certificate' | 'College ID' | 'Bank Passbook' | 'Caste Certificate' | 'Land Record' | 'Disability Card' | 'Passport Photo';
  documentName: string;
  uploadDate: string;
  verificationStatus: 'Verified' | 'Pending' | 'Action Needed';
  ocrStatus: 'Completed' | 'Processing' | 'Failed';
  expiryDate: string;
  aiConfidence: number;
  extractedDetails?: {
    fullName?: string;
    incomeAmount?: string;
    certificateNumber?: string;
    issueDate?: string;
    expiryDate?: string;
    authorityName?: string;
  };
  previewUrl?: string;
}

export interface SchemeApplication {
  applicationId: string;
  userId: string;
  schemeId: string;
  schemeName: string;
  category: SchemeCategory;
  submissionDate: string;
  currentStatus: 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Disbursed' | 'Action Required';
  deadline: string;
  trackingLink: string;
  amountSanctioned?: string;
  stages: {
    title: string;
    date: string;
    completed: boolean;
    active: boolean;
    note?: string;
  }[];
}

export interface NotificationItem {
  notificationId: string;
  userId: string;
  type: 'deadline' | 'upload' | 'approval' | 'disbursal' | 'warning' | 'info';
  message: string;
  createdDate: string;
  readStatus: boolean;
  actionView?: string;
}

export interface EligibilityQuery {
  state: string;
  age: number;
  occupation: string;
  education: string;
  income: number;
  category: string;
  gender: string;
  disability: boolean;
  language: string;
}

export type ActiveTab = 
  | 'home'
  | 'schemes'
  | 'eligibility'
  | 'ai-chat'
  | 'upload-docs'
  | 'smart-checklist'
  | 'my-applications'
  | 'track-application'
  | 'notifications'
  | 'profile'
  | 'about'
  | 'contact';
