'use client';

import React, { useState, useEffect } from 'react';
import TopNavBar from '../components/TopNavBar';
import HeroSidebar from '../components/HeroSidebar';
import ChatModal from '../components/ChatModal';
import { getSchemes, Scheme, applyForScheme, getUserApplications, SchemeApplication } from '../lib/firebase/firestore';
import { useAuth } from '../lib/firebase/auth';

export default function Home() {
    const { user } = useAuth();
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [schemes, setSchemes] = useState<Scheme[]>([]);
    const [isLoadingSchemes, setIsLoadingSchemes] = useState(true);
    const [applications, setApplications] = useState<SchemeApplication[]>([]);
    const [applyingTo, setApplyingTo] = useState<string | null>(null);

    useEffect(() => {
        async function loadSchemes() {
            const data = await getSchemes();
            setSchemes(data);
            setIsLoadingSchemes(false);
        }
        loadSchemes();
    }, []);

    useEffect(() => {
        async function loadApps() {
            if (user) {
                const apps = await getUserApplications(user.uid);
                setApplications(apps);
            } else {
                setApplications([]);
            }
        }
        loadApps();
    }, [user]);

    const handleApply = async (schemeId: string) => {
        if (!user) {
            alert("Please sign in first to apply for schemes.");
            return;
        }

        setApplyingTo(schemeId);
        try {
            await applyForScheme(user.uid, schemeId);
            // Refresh applications
            const apps = await getUserApplications(user.uid);
            setApplications(apps);

            // Also dispatch an event so HeroSidebar knows to refresh (quick hack since no global state)
            window.dispatchEvent(new Event('app_applied'));
        } catch (error) {
            alert("Failed to apply. Please try again.");
        } finally {
            setApplyingTo(null);
        }
    };



    return (
        <main className="w-full">
            {/* Official Banner */}
            <div className="bg-gradient-to-r from-primary to-info-sky text-on-primary py-1.5 px-margin-desktop text-center shadow-md">
                <p className="font-label-sm text-label-sm uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    Official Citizen Portal: Empowering Indian Citizens with AI Assistance
                </p>
            </div>

            <TopNavBar />

            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden bg-background">
                {/* Animated Background Elements */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow -z-10"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-info-sky/20 rounded-full blur-[100px] animate-pulse-glow -z-10" style={{ animationDelay: "1.5s" }}></div>

                <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full border border-primary/20 shadow-sm backdrop-blur-md">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                            <span className="text-primary font-label-md text-label-md">GOVERNMENT SERVICES SIMPLIFIED WITH AI</span>
                        </div>
                        <h1 className="font-display-lg text-display-lg text-on-background leading-tight">
                            Government Schemes Made Simple with <span className="bg-gradient-to-r from-primary to-info-sky text-gradient font-extrabold">AI</span>
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                            Discover government schemes, verify your documents with instant OCR, and apply confidently with multilingual AI guidance designed for every Indian citizen.
                        </p>
                        {/* Search Bar */}
                        <div className="relative group max-w-xl">
                            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input className="w-full pl-12 pr-32 py-5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm transition-all text-body-md font-body-md" placeholder="Search schemes e.g. SSP Scholarship, PM Kisan..." type="text" />
                            <button className="absolute right-3 inset-y-3 bg-primary text-on-primary px-6 rounded-lg font-label-md text-label-md transition-all active:scale-95">Search</button>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-8">
                            <button className="flex items-center gap-2 bg-gradient-to-r from-primary to-info-sky text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all active:scale-95">
                                <span className="material-symbols-outlined">verified_user</span> Check Eligibility
                            </button>
                            <button
                                onClick={() => setIsChatOpen(true)}
                                className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-outline-variant/50 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md shadow-sm hover:bg-surface-container-low transition-all active:scale-95"
                            >
                                <span className="material-symbols-outlined text-primary">chat</span> Ask SAHAY AI
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-5 relative animate-float">
                        <HeroSidebar onOpenChat={() => setIsChatOpen(true)} />
                        {/* Decorative Element */}
                        <div className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-info-sky/20 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="bg-on-background py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
                <div className="max-w-container-max mx-auto px-margin-desktop relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="lg:max-w-md animate-fade-in-up">
                            <span className="text-info-sky font-label-md text-label-md uppercase tracking-widest block mb-2">SOCIAL CITIZEN PLATFORM IMPACT</span>
                            <h2 className="text-on-primary font-headline-lg text-headline-lg leading-tight">Empowering Millions of Indian Citizens with AI Accessibility</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 w-full text-on-primary">
                            <div className="space-y-1">
                                <p className="text-primary font-display-lg text-headline-lg">120+</p>
                                <p className="font-label-sm text-label-sm uppercase opacity-60">Schemes Supported</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-primary font-display-lg text-headline-lg">15,000+</p>
                                <p className="font-label-sm text-label-sm uppercase opacity-60">Citizens Assisted</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-primary font-display-lg text-headline-lg">50,000+</p>
                                <p className="font-label-sm text-label-sm uppercase opacity-60">Documents Verified</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-primary font-display-lg text-headline-lg">06</p>
                                <p className="font-label-sm text-label-sm uppercase opacity-60">Languages Available</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-primary font-display-lg text-headline-lg">94%</p>
                                <p className="font-label-sm text-label-sm uppercase opacity-60">Approval Rate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-24 bg-surface">
                <div className="max-w-container-max mx-auto px-margin-desktop">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-primary font-label-md text-label-md uppercase tracking-widest block mb-2">SUPPORTED CATEGORIES</span>
                            <h2 className="text-on-background font-headline-lg text-headline-lg">Browse Government Schemes by Sector</h2>
                            <p className="text-on-surface-variant font-body-md text-body-md mt-2">Select a domain to see eligible welfare programs, eligibility limits, and direct application routes.</p>
                        </div>
                        <a className="text-primary font-label-md text-label-md flex items-center gap-2 hover:underline" href="#">View All 120+ Schemes <span className="material-symbols-outlined">arrow_forward</span></a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
                        {/* Category Card 1 */}
                        <div className="bento-card bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative overflow-hidden group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-info-sky/10 rounded-xl flex items-center justify-center text-info-sky">
                                    <span className="material-symbols-outlined">school</span>
                                </div>
                                <span className="bg-surface-container px-3 py-1 rounded-full text-on-surface-variant font-label-sm text-label-sm">35+ Schemes</span>
                            </div>
                            <h3 className="font-title-lg text-title-lg mb-4">Education &amp; Student Welfare</h3>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-info-sky"></span> Scholarships (SSP/NSP)</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-info-sky"></span> Education Loans</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-info-sky"></span> Hostel Stipends</li>
                            </ul>
                            <button className="w-full flex items-center justify-between text-primary font-label-md text-label-md group-hover:underline">
                                Explore Category <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                        {/* Category Card 2 */}
                        <div className="bento-card bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative overflow-hidden group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-success-green/10 rounded-xl flex items-center justify-center text-success-green">
                                    <span className="material-symbols-outlined">agriculture</span>
                                </div>
                                <span className="bg-surface-container px-3 py-1 rounded-full text-on-surface-variant font-label-sm text-label-sm">20+ Schemes</span>
                            </div>
                            <h3 className="font-title-lg text-title-lg mb-4">Agriculture &amp; Farming</h3>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-success-green"></span> PM Kisan ₹6,000 Support</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-success-green"></span> Fasal Bima Crop Insurance</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-success-green"></span> Fertilizer Subsidies</li>
                            </ul>
                            <button className="w-full flex items-center justify-between text-primary font-label-md text-label-md group-hover:underline">
                                Explore Category <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                        {/* Category Card 3 */}
                        <div className="bento-card bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative overflow-hidden group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-error-red/10 rounded-xl flex items-center justify-center text-error-red">
                                    <span className="material-symbols-outlined">health_and_safety</span>
                                </div>
                                <span className="bg-surface-container px-3 py-1 rounded-full text-on-surface-variant font-label-sm text-label-sm">15+ Schemes</span>
                            </div>
                            <h3 className="font-title-lg text-title-lg mb-4">Health &amp; Medical Cover</h3>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-error-red"></span> Ayushman Bharat PM-JAY</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-error-red"></span> Comprehensive Health Insurance</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-error-red"></span> Critical Illness Cover</li>
                            </ul>
                            <button className="w-full flex items-center justify-between text-primary font-label-md text-label-md group-hover:underline">
                                Explore Category <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                        {/* Category Card 4 */}
                        <div className="bento-card bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative overflow-hidden group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-warning-amber/10 rounded-xl flex items-center justify-center text-warning-amber">
                                    <span className="material-symbols-outlined">home</span>
                                </div>
                                <span className="bg-surface-container px-3 py-1 rounded-full text-on-surface-variant font-label-sm text-label-sm">12+ Schemes</span>
                            </div>
                            <h3 className="font-title-lg text-title-lg mb-4">Housing &amp; Urban Shelter</h3>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-warning-amber"></span> PMAY (Urban/Rural)</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-warning-amber"></span> Housing Loan Interest Subsidies</li>
                                <li className="flex items-center gap-2 text-on-surface-variant text-body-sm"><span className="w-1.5 h-1.5 rounded-full bg-warning-amber"></span> Site Allotment</li>
                            </ul>
                            <button className="w-full flex items-center justify-between text-primary font-label-md text-label-md group-hover:underline">
                                Explore Category <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Schemes Section */}
            <section className="py-24">
                <div className="max-w-container-max mx-auto px-margin-desktop">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-primary font-label-md text-label-md uppercase tracking-widest block mb-2">FEATURED SCHEMES</span>
                            <h2 className="text-on-background font-headline-lg text-headline-lg">Top Trending Welfare Programs</h2>
                        </div>
                        <a className="text-primary font-label-md text-label-md flex items-center gap-2 hover:underline" href="#">Browse All 120+ Schemes <span className="material-symbols-outlined">arrow_forward</span></a>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-desktop">
                        {isLoadingSchemes ? (
                            <div className="col-span-full py-12 flex justify-center text-outline">
                                <p>Loading schemes from database...</p>
                            </div>
                        ) : schemes.map((scheme) => (
                            <div key={scheme.id} className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
                                <div className="p-6 border-b border-outline-variant bg-surface-container-low">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="px-3 py-1 bg-info-sky/10 text-info-sky rounded-full font-label-sm text-label-sm">{scheme.category}</span>
                                        <span className="text-outline font-label-sm text-label-sm">ID: {scheme.id}</span>
                                    </div>
                                    <h3 className="font-title-lg text-title-lg text-on-surface mb-2">{scheme.title}</h3>
                                    <p className="font-body-sm text-body-sm text-on-surface-variant">{scheme.description}</p>
                                </div>
                                <div className="p-6 flex-grow space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="font-label-sm text-label-sm text-outline uppercase">Financial Benefit</p>
                                            <p className="font-label-md text-label-md text-success-green">{scheme.benefit}</p>
                                        </div>
                                        <div>
                                            <p className="font-label-sm text-label-sm text-outline uppercase">Income Eligibility</p>
                                            <p className="font-label-md text-label-md">{scheme.eligibility}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 py-3 border-y border-outline-variant/30">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-outline text-[20px]">calendar_today</span>
                                            <span className="font-label-sm text-label-sm">Deadline: {scheme.deadline}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-warning-amber">
                                            <span className="material-symbols-outlined text-[20px]">hourglass_empty</span>
                                            <span className="font-label-sm text-label-sm">{scheme.docsReady}/{scheme.totalDocs} Docs Ready</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 pt-0 mt-auto flex gap-3">
                                    <button
                                        onClick={() => setIsChatOpen(true)}
                                        className="flex-1 border border-outline-variant text-on-surface py-2.5 rounded-xl font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-surface-container"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">smart_toy</span> Ask AI
                                    </button>
                                    {applications.some(app => app.schemeId === scheme.id) ? (
                                        <button disabled className="flex-[1.5] bg-success-green/20 text-success-green py-2.5 rounded-xl font-label-md text-label-md font-bold flex items-center justify-center gap-2">
                                            <span className="material-symbols-outlined text-[20px]">check_circle</span> Applied
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleApply(scheme.id)}
                                            disabled={applyingTo === scheme.id}
                                            className="flex-[1.5] bg-primary text-on-primary py-2.5 rounded-xl font-label-md text-label-md font-bold hover:opacity-90 disabled:opacity-70 transition-all flex justify-center items-center gap-2"
                                        >
                                            {applyingTo === scheme.id ? "Applying..." : "Apply Now"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works Section */}
            <section className="py-24 bg-on-background text-on-primary">
                <div className="max-w-container-max mx-auto px-margin-desktop text-center">
                    <span className="text-primary font-label-md text-label-md uppercase tracking-widest block mb-4">SIMPLIFIED CITIZEN WORKFLOW</span>
                    <h2 className="font-headline-lg text-headline-lg mb-16">How SAHAY AI Helps You Apply in 3 Easy Steps</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Step 1 */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 bg-primary text-on-primary font-display-lg text-headline-lg rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/20">1</div>
                            <h3 className="font-title-lg text-title-lg mb-4">Discover &amp; Check Eligibility</h3>
                            <p className="font-body-md text-body-md opacity-70">Enter your domicile state, income, and background. SAHAY AI instantly calculates matching schemes from our 120+ database.</p>
                        </div>
                        {/* Step 2 */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 bg-primary text-on-primary font-display-lg text-headline-lg rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/20">2</div>
                            <h3 className="font-title-lg text-title-lg mb-4">Upload &amp; OCR Verify Documents</h3>
                            <p className="font-body-md text-body-md opacity-70">Upload your Aadhaar or Income Certificate. Gemini AI OCR verifies details and checks smart document completeness.</p>
                        </div>
                        {/* Step 3 */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 bg-primary text-on-primary font-display-lg text-headline-lg rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/20">3</div>
                            <h3 className="font-title-lg text-title-lg mb-4">AI Guided Application</h3>
                            <p className="font-body-md text-body-md opacity-70">Apply with confidence. Track real-time nodal officer scrutiny and DBT treasury fund disbursal right from your dashboard.</p>
                        </div>
                        {/* Decorative Connectors (Desktop Only) */}
                        <div className="hidden md:block absolute top-8 left-[25%] right-[25%] h-0.5 border-t-2 border-dashed border-primary/30 -z-0"></div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-surface">
                <div className="max-w-container-max mx-auto px-margin-desktop">
                    <div className="bg-gradient-to-br from-primary via-primary to-info-sky rounded-[2.5rem] p-16 text-on-primary relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-primary/20">
                        <div className="relative z-10 max-w-xl animate-fade-in-up">
                            <h2 className="font-headline-lg text-headline-lg mb-6 leading-tight">Ready to find your eligible government benefits?</h2>
                            <p className="font-body-lg text-body-lg opacity-90 mb-10 leading-relaxed">Join over 15,000 citizens who have successfully navigated Indian government schemes with SAHAY AI assistant.</p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-white text-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold shadow-lg shadow-black/10 transition-all hover:scale-105 active:scale-95">Start Application Now</button>
                                <button className="glass-panel text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold hover:bg-white/10 transition-all">Watch Demo Video</button>
                            </div>
                        </div>
                        {/* Decorative Background for CTA */}
                        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 pointer-events-none mix-blend-overlay">
                            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-surface-container-low dark:bg-on-secondary-fixed border-t border-outline-variant dark:border-outline">
                <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-desktop py-gutter-desktop max-w-container-max mx-auto">
                    <div className="flex flex-col items-center md:items-start gap-4 mb-8 md:mb-0">
                        <div className="font-title-lg text-title-lg font-bold text-on-surface dark:text-surface-bright">SAHAY AI</div>
                        <p className="font-body-sm text-body-sm text-on-secondary-container dark:text-secondary-fixed-dim max-w-xs text-center md:text-left">Empowering Indian citizens with AI-guided assistance to discover and apply for government schemes seamlessly.</p>
                        <p className="font-body-sm text-body-sm text-on-secondary-container dark:text-secondary-fixed-dim">©️ 2024 SAHAY AI. All rights reserved. Government of India Initiative.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                        <div>
                            <h4 className="font-label-md text-label-md mb-4 text-on-surface uppercase tracking-wider">Services</h4>
                            <ul className="space-y-2">
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Schemes Database</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Eligibility Checker</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">OCR Verification</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label-md text-label-md mb-4 text-on-surface uppercase tracking-wider">Help Desk</h4>
                            <ul className="space-y-2">
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Contact Us</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Terms of Service</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label-md text-label-md mb-4 text-on-surface uppercase tracking-wider">Social</h4>
                            <ul className="space-y-2">
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Twitter</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Facebook</a></li>
                                <li><a className="font-label-sm text-label-sm text-on-secondary-container dark:text-secondary-fixed-dim hover:underline hover:text-primary transition-colors" href="#">Instagram</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="w-full text-center py-4 bg-surface-container-high border-t border-outline-variant">
                    <p className="font-label-sm text-label-sm text-on-surface-variant flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[16px] text-success-green" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                        Encrypted • UIDAI &amp; MeitY Guidelines
                    </p>
                </div>
            </footer>

            <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </main>
    );
}