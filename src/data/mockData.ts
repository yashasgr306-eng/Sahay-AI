import { Scheme, UserProfile, CitizenDocument, SchemeApplication, NotificationItem } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  userId: '',
  fullName: '',
  age: 0,
  gender: 'Male',
  state: '',
  district: '',
  occupation: '',
  education: '',
  familyIncome: 0,
  category: 'General',
  disability: false,
  preferredLanguage: 'English',
  phone: '',
  email: ''
};

export const SCHEMES_DATABASE: Scheme[] = [
  {
    schemeId: 'SCH001',
    schemeName: 'SSP Scholarship (State Scholarship Portal)',
    category: 'Education',
    state: 'Karnataka',
    incomeLimit: '₹2.5 Lakh',
    incomeLimitValue: 250000,
    educationLevel: 'Post-Matric / Undergraduate',
    benefitAmount: '₹15,000 - ₹35,000 / year',
    deadline: '30 September 2026',
    description: 'Single unified state scholarship for post-matric Karnataka students belonging to SC/ST/OBC/Minority categories.',
    eligibilitySummary: 'Resident of Karnataka, studying in post-matric courses, annual family income <= ₹2.5 Lakh.',
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'College ID Card', 'Caste Certificate', 'Bank Passbook'],
    applicationSteps: [
      'Get E-Attestation of documents on SSP portal.',
      'Authenticate Aadhaar and link student SATS ID.',
      'Submit college admission slip and bank details.',
      'Receive direct benefit transfer (DBT) into bank account.'
    ],
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in',
    popular: true
  },
  {
    schemeId: 'SCH002',
    schemeName: 'NSP Scholarship (National Scholarship Portal)',
    category: 'Education',
    state: 'India',
    incomeLimit: '₹3 Lakh',
    incomeLimitValue: 300000,
    educationLevel: 'Higher Education / College',
    benefitAmount: '₹12,000 - ₹20,000 / year',
    deadline: '15 October 2026',
    description: 'Central Government financial assistance for merit-cum-means students across India pursuing graduate and post-graduate studies.',
    eligibilitySummary: 'Indian citizen, 50%+ marks in Class 12, annual family income <= ₹3 Lakh.',
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Marks Card (Class 12)', 'Bank Passbook', 'College ID'],
    applicationSteps: [
      'Register on NSP Portal using Aadhaar.',
      'Upload academic records and Income Certificate.',
      'Institute level electronic verification.',
      'State/Central nodal approval and scholarship disbursal.'
    ],
    officialUrl: 'https://scholarships.gov.in',
    popular: true
  },
  {
    schemeId: 'SCH003',
    schemeName: 'Vidyasiri Hostel & Maintenance Assistance',
    category: 'Education',
    state: 'Karnataka',
    incomeLimit: '₹2.5 Lakh',
    incomeLimitValue: 250000,
    educationLevel: 'Post-Matric Students',
    benefitAmount: '₹1,500 / month (₹15,000/year)',
    deadline: '20 September 2026',
    description: 'Monthly stipend for post-matric Karnataka students who do not secure government hostel seats.',
    eligibilitySummary: 'Karnataka domicile, student staying in rented room/private hostel, family income <= ₹2.5 Lakh.',
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'College ID', 'Rental Agreement / Hostel Certificate', 'Bank Passbook'],
    applicationSteps: [
      'Apply online on Karnataka e-Pass portal.',
      'Submit hostel stay declaration.',
      'Verification by District Officer.',
      'Monthly direct credit into Aadhaar-linked bank account.'
    ],
    officialUrl: 'https://bcwd.karnataka.gov.in',
    popular: false
  },
  {
    schemeId: 'SCH004',
    schemeName: 'PM-Kisan Samman Nidhi',
    category: 'Agriculture',
    state: 'India',
    incomeLimit: 'No Income Limit',
    incomeLimitValue: 9999999,
    occupation: 'Farmer',
    benefitAmount: '₹6,000 / year (3 installments)',
    deadline: 'Open Year-Round',
    description: 'Direct income support of ₹6,000 per year in three equal installments to small and landholding farmer families across India.',
    eligibilitySummary: 'All landholding farmer families with cultivable landholding in their names.',
    requiredDocuments: ['Aadhaar Card', 'Land Record (Khata/Khasra)', 'Bank Passbook', 'e-KYC Verification'],
    applicationSteps: [
      'Self-register on PM Kisan Portal or CSC center.',
      'Upload land ownership records (Pahani/Khata).',
      'Complete Aadhaar e-KYC via facial or OTP authentication.',
      'Receive ₹2,000 every 4 months directly via DBT.'
    ],
    officialUrl: 'https://pmkisan.gov.in',
    popular: true
  },
  {
    schemeId: 'SCH005',
    schemeName: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    category: 'Health',
    state: 'India',
    incomeLimit: 'Eligible Families (SECC Database / Low Income)',
    incomeLimitValue: 300000,
    benefitAmount: '₹5.0 Lakh health cover / family / year',
    deadline: 'Open Year-Round',
    description: 'World’s largest health insurance scheme providing cashless secondary and tertiary hospitalization cover up to ₹5 Lakh per family per year.',
    eligibilitySummary: 'Low-income families listed in SECC 2011 or holding Ration Card (BPL/Antyodaya).',
    requiredDocuments: ['Aadhaar Card', 'Ration Card / Income Certificate', 'Family ID'],
    applicationSteps: [
      'Check eligibility on PMJAY portal or at nearest empanelled hospital.',
      'Visit Ayushman Mitra kiosk with Aadhaar & Ration Card.',
      'Get instant e-Card (Ayushman Card) generated.',
      'Avail 100% cashless treatment across 28,000+ empanelled hospitals.'
    ],
    officialUrl: 'https://pmjay.gov.in',
    popular: true
  },
  {
    schemeId: 'SCH006',
    schemeName: 'Pradhan Mantri Awas Yojana (PMAY Urban/Rural)',
    category: 'Housing',
    state: 'India',
    incomeLimit: '₹3 Lakh - ₹6 Lakh (EWS/LIG)',
    incomeLimitValue: 600000,
    benefitAmount: 'Subsidy up to ₹2.67 Lakh for house construction',
    deadline: '31 December 2026',
    description: 'Financial assistance and interest subsidy for constructing or purchasing a first pacca house for low and middle-income families.',
    eligibilitySummary: 'Family should not own a pucca house anywhere in India. Income under EWS/LIG slab.',
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Land Ownership Proof / Site Allotment', 'Bank Passbook'],
    applicationSteps: [
      'Apply online on PMAY urban or gramin portal.',
      'Submit site geotagging and structural plan.',
      'Verification by Gram Panchayat or Municipal Urban Body.',
      'Direct subsidy release in 3 construction milestone phases.'
    ],
    officialUrl: 'https://pmaymis.gov.in',
    popular: false
  },
  {
    schemeId: 'SCH007',
    schemeName: 'PM Mudra Loan (Micro Units Development & Refinance Agency)',
    category: 'Employment',
    state: 'India',
    incomeLimit: 'No Income Limit',
    incomeLimitValue: 9999999,
    occupation: 'Self-Employed / Business',
    benefitAmount: 'Loans up to ₹10 Lakh (Shishu, Kishore, Tarun)',
    deadline: 'Open Year-Round',
    description: 'Collateral-free business loans up to ₹10 Lakh for non-corporate, non-farm small/micro enterprises for setup or expansion.',
    eligibilitySummary: 'Indian citizen with a viable business idea or running micro-enterprise.',
    requiredDocuments: ['Aadhaar Card', 'PAN Card', 'Business Plan / Quotation', 'Bank Account Statement (6 months)'],
    applicationSteps: [
      'Apply via JanSamarth portal or at any commercial bank branch.',
      'Select loan category: Shishu (up to ₹50k), Kishore (up to ₹5L), Tarun (up to ₹10L).',
      'Submit business project report.',
      'Sanction without requiring third-party collateral.'
    ],
    officialUrl: 'https://www.mudra.org.in',
    popular: true
  },
  {
    schemeId: 'SCH008',
    schemeName: 'Pradhan Mantri National Apprenticeship & Skill India',
    category: 'Employment',
    state: 'India',
    incomeLimit: 'No Income Limit',
    incomeLimitValue: 9999999,
    ageLimit: '18 - 35 years',
    educationLevel: 'Class 10 / ITI / Graduate',
    benefitAmount: 'Monthly stipend ₹8,000 - ₹15,000 + Industry Certification',
    deadline: 'Open Year-Round',
    description: 'Skill development training and paid industry apprenticeship for job seekers with guaranteed certification.',
    eligibilitySummary: 'Youth aged 18-35 seeking vocational training and job placement.',
    requiredDocuments: ['Aadhaar Card', 'Education Qualification Certificates', 'Bank Passbook', 'Passport Photo'],
    applicationSteps: [
      'Create candidate profile on Skill India Digital portal.',
      'Select skill domain (IT, Healthcare, Solar Energy, Retail, Manufacturing).',
      'Get matched with industry training partners.',
      'Receive paid apprenticeship stipend and NCVT certificate.'
    ],
    officialUrl: 'https://www.skillindiadigital.gov.in',
    popular: false
  },
  {
    schemeId: 'SCH009',
    schemeName: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    category: 'Senior Citizens',
    state: 'India',
    incomeLimit: 'BPL (Below Poverty Line)',
    incomeLimitValue: 150000,
    ageLimit: '60+ years',
    benefitAmount: '₹1,000 - ₹2,500 / month pension',
    deadline: 'Open Year-Round',
    description: 'Monthly cash pension support for senior citizens aged 60 and above belonging to BPL households.',
    eligibilitySummary: 'Aged 60 years or above, verified BPL card holder.',
    requiredDocuments: ['Aadhaar Card', 'Age Proof (Voter ID/Birth Certificate)', 'BPL Ration Card', 'Bank Passbook'],
    applicationSteps: [
      'Apply through Gram Panchayat or District Social Welfare Office.',
      'Submit age proof and BPL card verification.',
      'Sanction order issued by Social Security Officer.',
      'Monthly direct credit into senior citizen bank account.'
    ],
    officialUrl: 'https://nsap.nic.in',
    popular: false
  }
];

export const INITIAL_DOCUMENTS: CitizenDocument[] = [];

export const INITIAL_APPLICATIONS: SchemeApplication[] = [];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export const LANGUAGES_LIST = [
  { code: 'English', label: 'English' },
  { code: 'हिंदी', label: 'हिंदी (Hindi)' },
  { code: 'ಕನ್ನಡ', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'தமிழ்', label: 'தமிழ் (Tamil)' },
  { code: 'తెలుగు', label: 'తెలుగు (Telugu)' },
  { code: 'मराठी', label: 'मराठी (Marathi)' }
];
