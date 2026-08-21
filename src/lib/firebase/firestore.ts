import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  where 
} from "firebase/firestore";
import { db } from "./config";

export interface Scheme {
  id: string;
  title: string;
  category: string;
  description: string;
  benefit: string;
  eligibility: string;
  deadline: string;
  docsReady: number;
  totalDocs: number;
}

export interface SchemeApplication {
  id: string;
  userId: string;
  schemeId: string;
  appliedAt: string;
  status: string;
}

export interface UserProfile {
  state: string;
  income: string;
  category: string;
}

const DEFAULT_SCHEMES: Scheme[] = [
  {
    id: "SSP-2026",
    title: "State Scholarship Portal (SSP) Post-Matric",
    category: "Education",
    description: "Financial assistance for post-secondary education for eligible SC/ST/OBC/General students.",
    benefit: "₹10,000 / year",
    eligibility: "Annual Income < ₹2.5 Lakhs",
    deadline: "31 Aug 2026",
    docsReady: 2,
    totalDocs: 3,
  },
  {
    id: "PM-KISAN",
    title: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    description: "Direct income support of ₹6,000 per year to small and marginal farmer families.",
    benefit: "₹6,000 / year",
    eligibility: "Landholding Farmers",
    deadline: "15 Sep 2026",
    docsReady: 1,
    totalDocs: 2,
  },
  {
    id: "PMAY-U",
    title: "Pradhan Mantri Awas Yojana (Urban)",
    category: "Housing",
    description: "Credit linked subsidy scheme for home construction and renovation for EWS/LIG families.",
    benefit: "Up to ₹2.67 Lakhs",
    eligibility: "Annual Income < ₹3 Lakhs",
    deadline: "31 Dec 2026",
    docsReady: 3,
    totalDocs: 4,
  }
];

export async function getSchemes(): Promise<Scheme[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "schemes"));
    if (querySnapshot.empty) {
      return DEFAULT_SCHEMES;
    }
    const schemes: Scheme[] = [];
    querySnapshot.forEach((docSnap) => {
      schemes.push({ id: docSnap.id, ...docSnap.data() } as Scheme);
    });
    return schemes;
  } catch (error) {
    console.warn("Firestore getSchemes failed, returning default schemes:", error);
    return DEFAULT_SCHEMES;
  }
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const docRef = doc(db, "users", userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.warn("Firestore getUserProfile failed:", error);
    return null;
  }
}

export async function saveUserProfile(userId: string, profile: UserProfile): Promise<void> {
  try {
    const docRef = doc(db, "users", userId);
    await setDoc(docRef, profile, { merge: true });
  } catch (error) {
    console.warn("Firestore saveUserProfile failed:", error);
    throw error;
  }
}

export async function applyForScheme(userId: string, schemeId: string): Promise<void> {
  try {
    await addDoc(collection(db, "applications"), {
      userId,
      schemeId,
      appliedAt: new Date().toISOString(),
      status: "Submitted"
    });
  } catch (error) {
    console.warn("Firestore applyForScheme failed:", error);
    throw error;
  }
}

export async function getUserApplications(userId: string): Promise<SchemeApplication[]> {
  try {
    const q = query(collection(db, "applications"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    const apps: SchemeApplication[] = [];
    querySnapshot.forEach((docSnap) => {
      apps.push({ id: docSnap.id, ...docSnap.data() } as SchemeApplication);
    });
    return apps;
  } catch (error) {
    console.warn("Firestore getUserApplications failed:", error);
    return [];
  }
}
