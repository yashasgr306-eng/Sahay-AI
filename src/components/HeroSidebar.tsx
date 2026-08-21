'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useAuth } from '../lib/firebase/auth';
import { visionModel, fileToGenerativePart } from '../lib/firebase/ai';
import { getUserProfile, UserProfile, getUserApplications, SchemeApplication } from '../lib/firebase/firestore';
import ProfileSetupModal from './ProfileSetupModal';

export default function HeroSidebar({ onOpenChat }: { onOpenChat?: () => void }) {
    const { user, loading } = useAuth();
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [applications, setApplications] = useState<SchemeApplication[]>([]);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isLoadingProfile, setIsLoadingProfile] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [ocrResult, setOcrResult] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const fetchProfileAndApps = async () => {
        if (user) {
            setIsLoadingProfile(true);
            const [profile, apps] = await Promise.all([
                getUserProfile(user.uid),
                getUserApplications(user.uid)
            ]);
            setUserProfile(profile);
            setApplications(apps);
            setIsLoadingProfile(false);
        } else {
            setUserProfile(null);
            setApplications([]);
        }
    };

    useEffect(() => {
        fetchProfileAndApps();

        // Listen for custom event from page.tsx to refresh when an application is submitted
        const handleAppApplied = () => fetchProfileAndApps();
        window.addEventListener('app_applied', handleAppApplied);

        return () => window.removeEventListener('app_applied', handleAppApplied);
    }, [user]);

    // This will be wired up to AI Logic later
    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        setOcrResult(null);

        try {
            const prompt = `You are a strict Indian Government Document Verification Bot. Extract the total annual income from this income certificate. Format your output strictly as: "Verified Income: ₹[Amount]". If you cannot find an income amount or this is not an income certificate, output: "Verification Failed: Invalid Document".`;
            const imagePart = await fileToGenerativePart(file);
            const result = await visionModel.generateContent([prompt, imagePart]);
            setOcrResult(result.response.text());
        } catch (error) {
            console.error("AI OCR Error:", error);
            setOcrResult("Verification Error: Could not process document with AI.");
        } finally {
            setIsUploading(false);
        }
    };

    const triggerUpload = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="glass-panel p-8 rounded-3xl shadow-2xl shadow-primary/10 relative z-10 transition-transform duration-500 hover:shadow-primary/20">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold overflow-hidden">
                        {user?.photoURL ? (
                            <img src={user.photoURL} alt="User avatar" className="w-full h-full object-cover" />
                        ) : (
                            "GP"
                        )}
                    </div>
                    <div>
                        <h3 className="font-title-lg text-title-lg">
                            {loading ? "Loading..." : (user ? user.displayName : "Guest Citizen")}
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                            {userProfile ? (
                                <><span className="material-symbols-outlined text-[16px] text-success-green">check_circle</span> {userProfile.state} • {userProfile.category}</>
                            ) : (
                                user ? "Profile Not Set Yet" : "Sign in to apply"
                            )}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => { if (user) setIsProfileModalOpen(true); else alert("Please sign in first!") }}
                    className="text-primary font-label-md text-label-md border border-primary/20 px-4 py-1.5 rounded-full hover:bg-primary/5"
                >
                    {userProfile ? "EDIT DETAILS" : "+ ENTER DETAILS"}
                </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-white/50 backdrop-blur-md rounded-2xl border border-white border-opacity-40 shadow-sm hover:-translate-y-1 transition-transform">
                    <p className="text-primary font-display-lg text-headline-md">{user ? "12" : "0"}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">Available</p>
                </div>
                <div className="text-center p-4 bg-white/50 backdrop-blur-md rounded-2xl border border-white border-opacity-40 shadow-sm hover:-translate-y-1 transition-transform">
                    <p className="text-info-sky font-display-lg text-headline-md">{ocrResult ? "1" : "0"}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">Uploaded</p>
                </div>
                <div className="text-center p-4 bg-white/50 backdrop-blur-md rounded-2xl border border-white border-opacity-40 shadow-sm hover:-translate-y-1 transition-transform">
                    <p className="text-success-green font-display-lg text-headline-md">{applications.length}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">Applied</p>
                </div>
            </div>

            {user && !userProfile && !isLoadingProfile && (
                <div className="bg-warning-amber/10 border border-warning-amber/30 p-4 rounded-2xl mb-6 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-warning-amber">info</span>
                        <p className="font-body-sm text-body-sm text-on-surface">Enter your state, income, and category so SAHAY AI can recommend exact government schemes you qualify for.</p>
                    </div>
                    <button
                        onClick={() => setIsProfileModalOpen(true)}
                        className="w-full mt-4 bg-warning-amber text-white py-3 rounded-xl font-label-md text-label-md font-bold shadow-lg shadow-warning-amber/20 hover:opacity-90 active:scale-95 transition-all"
                    >
                        Set Up Profile Now
                    </button>
                </div>
            )}

            {user && (
                <div className="mb-6 p-4 rounded-2xl border border-outline-variant bg-surface">
                    <h4 className="font-title-sm mb-2 text-on-surface">Document Verification</h4>
                    {ocrResult ? (
                        <div className="bg-success-green/10 text-success-green p-3 rounded-lg text-sm flex items-center gap-2">
                            <span className="material-symbols-outlined">check_circle</span>
                            {ocrResult}
                        </div>
                    ) : (
                        <div className="text-center">
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileUpload}
                                className="hidden"
                                accept="image/*,application/pdf"
                            />
                            <button
                                onClick={triggerUpload}
                                disabled={isUploading}
                                className="w-full flex items-center justify-center gap-2 border border-dashed border-primary text-primary py-3 rounded-xl font-label-md hover:bg-primary/5 transition-all"
                            >
                                <span className="material-symbols-outlined">upload_file</span>
                                {isUploading ? "Processing with AI..." : "Upload Aadhaar / Income Cert"}
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div className="p-6 bg-gradient-to-br from-primary to-info-sky rounded-2xl text-on-primary shadow-lg relative overflow-hidden">
                {/* Glow effect inside AI card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                    <span className="font-label-md text-label-md uppercase tracking-wider">AI Recommendation</span>
                </div>
                <p className="font-body-sm text-body-sm italic opacity-90 mb-4">
                    {user
                        ? `"Welcome back, ${user.displayName?.split(' ')[0]}! Based on your profile, you are eligible for the SSP Scholarship. Upload your income certificate to proceed."`
                        : `"Welcome Citizen! Please sign in and enter your details... I can recommend exact government schemes you qualify for."`
                    }
                </p>
                <div className="flex gap-2">
                    {!user && (
                        <button className="flex-1 bg-on-primary text-primary py-2 rounded-lg font-label-md text-label-md">Sign In</button>
                    )}
                    <button
                        onClick={onOpenChat}
                        className="flex-1 border border-on-primary text-on-primary py-2 rounded-lg font-label-md text-label-md"
                    >
                        Ask SAHAY AI
                    </button>
                </div>
            </div>

            <ProfileSetupModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
                onSaved={fetchProfileAndApps}
            />
        </div>
    );
}