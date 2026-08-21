import React, { useState, useEffect } from 'react';
import { 
  ActiveTab, 
  UserProfile, 
  Scheme, 
  CitizenDocument, 
  SchemeApplication, 
  NotificationItem, 
  SchemeCategory 
} from './types';
import { 
  INITIAL_USER_PROFILE, 
  SCHEMES_DATABASE, 
  INITIAL_DOCUMENTS, 
  INITIAL_APPLICATIONS, 
  INITIAL_NOTIFICATIONS 
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { CategoryGrid } from './components/CategoryGrid';
import { SchemeCard } from './components/SchemeCard';
import { SchemeDetailsModal } from './components/SchemeDetailsModal';
import { EligibilityWizard } from './components/EligibilityWizard';
import { AIChatSection } from './components/AIChatSection';
import { UploadDocumentsSection } from './components/UploadDocumentsSection';
import { SmartChecklistSection } from './components/SmartChecklistSection';
import { MyApplicationsSection } from './components/MyApplicationsSection';
import { TrackApplicationSection } from './components/TrackApplicationSection';
import { NotificationsCenter } from './components/NotificationsCenter';
import { UserProfileModal } from './components/UserProfileModal';
import { AuthModal, AuthUser } from './components/AuthModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

import { 
  Search, 
  Filter, 
  Sparkles, 
  Bot, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  ShieldCheck, 
  HelpCircle,
  FileText
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const [authUser, setAuthUser] = useState<AuthUser>(() => {
    try {
      const saved = localStorage.getItem('sahay_auth_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading sahay_auth_user from localStorage', e);
    }
    return { isLoggedIn: false };
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('sahay_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading sahay_user_profile from localStorage', e);
    }
    return INITIAL_USER_PROFILE;
  });

  const [userDocs, setUserDocs] = useState<CitizenDocument[]>(() => {
    try {
      const saved = localStorage.getItem('sahay_user_docs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading sahay_user_docs from localStorage', e);
    }
    return INITIAL_DOCUMENTS;
  });

  const [applications, setApplications] = useState<SchemeApplication[]>(() => {
    try {
      const saved = localStorage.getItem('sahay_applications');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading sahay_applications from localStorage', e);
    }
    return INITIAL_APPLICATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem('sahay_notifications');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading sahay_notifications from localStorage', e);
    }
    return INITIAL_NOTIFICATIONS;
  });

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // If Firebase says we are signed out, ensure our local state reflects it
        if (authUser.isLoggedIn) {
          setAuthUser({ isLoggedIn: false });
          localStorage.removeItem('sahay_auth_user');
        }
      } else {
        // If Firebase says we are signed in, but local state isn't, we can handle it here if needed
        // For now, AuthModal handles the actual login state update with the completeLogin function.
      }
    });

    return () => unsubscribe();
  }, [authUser.isLoggedIn]);

  useEffect(() => {
    try {
      localStorage.setItem('sahay_user_profile', JSON.stringify(userProfile));
    } catch (e) {}
  }, [userProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('sahay_user_docs', JSON.stringify(userDocs));
    } catch (e) {}
  }, [userDocs]);

  useEffect(() => {
    try {
      localStorage.setItem('sahay_applications', JSON.stringify(applications));
    } catch (e) {}
  }, [applications]);

  useEffect(() => {
    try {
      localStorage.setItem('sahay_notifications', JSON.stringify(notifications));
    } catch (e) {}
  }, [notifications]);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState<Scheme | null>(null);
  const [initialAiPrompt, setInitialAiPrompt] = useState<string>('');
  const [trackingAppId, setTrackingAppId] = useState<string>('APP-2026-8891');

  // Filter schemes
  const filteredSchemes = SCHEMES_DATABASE.filter((s) => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = 
      !q || 
      s.schemeName.toLowerCase().includes(q) || 
      s.description.toLowerCase().includes(q) || 
      s.category.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleAskAIAboutScheme = (scheme: Scheme) => {
    setInitialAiPrompt(`Please explain ${scheme.schemeName} (${scheme.category}). What are the exact eligibility criteria, maximum benefit of ${scheme.benefitAmount}, and documents needed for a citizen from ${userProfile.state}?`);
    setActiveTab('ai-chat');
  };

  const handleApplyNow = (scheme: Scheme) => {
    // Create new application
    const newApp: SchemeApplication = {
      applicationId: `APP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: userProfile.userId,
      schemeId: scheme.schemeId,
      schemeName: scheme.schemeName,
      category: scheme.category,
      submissionDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      currentStatus: 'Submitted',
      deadline: scheme.deadline,
      trackingLink: `${scheme.officialUrl || 'https://sahay.ai'}/track`,
      amountSanctioned: scheme.benefitAmount,
      stages: [
        { title: 'Application Draft Created', date: 'Today', completed: true, active: false },
        { title: 'Documents E-Attested via SAHAY AI OCR', date: 'Today', completed: true, active: false },
        { title: 'Submitted to Nodal Officer', date: 'Today', completed: true, active: true, note: 'Awaiting nodal officer preliminary scrutiny' },
        { title: 'District Approval & Disbursal', date: 'Pending', completed: false, active: false }
      ]
    };

    setApplications(prev => [newApp, ...prev]);

    // Add Notification
    const newNotif: NotificationItem = {
      notificationId: `NOT-${Date.now()}`,
      userId: userProfile.userId,
      type: 'approval',
      message: `Application Submitted Successfully for ${scheme.schemeName} (${newApp.applicationId}).`,
      createdDate: 'Just now',
      readStatus: false,
      actionView: 'my-applications'
    };
    setNotifications(prev => [newNotif, ...prev]);

    setActiveTab('my-applications');
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] font-sans text-slate-800 flex flex-col justify-between selection:bg-emerald-400 selection:text-slate-900">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        notifications={notifications}
        setNotifications={setNotifications}
        openLoginModal={() => setIsAuthModalOpen(true)}
        authUser={authUser}
        setAuthUser={setAuthUser}
      />

      {/* Main Screen Content */}
      <main className="flex-1">
        {!authUser.isLoggedIn ? (
          <div className="bg-slate-900 text-white py-2.5 px-4 sm:px-8 text-xs font-bold flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Welcome to SAHAY AI! Sign in with Google, Apple ID, Email or Mobile OTP to unlock 1-click scheme applications & digital locker.</span>
            </div>
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase transition-colors cursor-pointer shadow-xs"
            >
              Sign In with Google / Apple →
            </button>
          </div>
        ) : (!userProfile.fullName && (
          <div className="bg-blue-900 text-white py-2.5 px-4 sm:px-8 text-xs font-bold flex flex-wrap items-center justify-between gap-2 border-b border-blue-800">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Signed in as <strong>{authUser.email || 'Citizen User'}</strong> ({authUser.authProvider?.toUpperCase()}). Complete your profile details for personalized scheme matching.</span>
            </div>
            <button
              onClick={() => setActiveTab('profile')}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase transition-colors cursor-pointer"
            >
              + Set Profile Details
            </button>
          </div>
        ))}
        
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            
            {/* Hero Section */}
            <HeroSection
              setActiveTab={setActiveTab}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearchSubmit={() => setActiveTab('schemes')}
              userProfile={userProfile}
              userDocs={userDocs}
              applications={applications}
            />

            {/* Prototype & Impact Statistics */}
            <StatsSection />

            {/* Category Grid */}
            <CategoryGrid
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              setActiveTab={setActiveTab}
            />

            {/* Featured Top Schemes */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Featured Schemes
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                    Top Trending Welfare Programs
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab('schemes')}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1"
                >
                  <span>Browse All 120+ Schemes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SCHEMES_DATABASE.slice(0, 3).map((scheme) => (
                  <SchemeCard
                    key={scheme.schemeId}
                    scheme={scheme}
                    userProfile={userProfile}
                    userDocs={userDocs}
                    onOpenDetails={(s) => setSelectedSchemeForModal(s)}
                    onAskAIAboutScheme={handleAskAIAboutScheme}
                    onApplyNow={handleApplyNow}
                  />
                ))}
              </div>
            </section>

            {/* How SAHAY AI Works */}
            <section className="bg-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto text-center space-y-8">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                    Simplified Citizen Workflow
                  </span>
                  <h2 className="text-3xl font-black mt-1">
                    How SAHAY AI Helps You Apply in 3 Easy Steps
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-xs">
                    <span className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-900 font-extrabold text-lg flex items-center justify-center mb-4">
                      1
                    </span>
                    <h3 className="text-lg font-bold">Discover & Check Eligibility</h3>
                    <p className="text-xs text-blue-100/80 mt-2 leading-relaxed">
                      Enter your domicile state, income, and background. SAHAY AI instantly calculates matching schemes from our 120+ database.
                    </p>
                  </div>

                  <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-xs">
                    <span className="w-10 h-10 rounded-2xl bg-blue-500 text-white font-extrabold text-lg flex items-center justify-center mb-4">
                      2
                    </span>
                    <h3 className="text-lg font-bold">Upload & OCR Verify Documents</h3>
                    <p className="text-xs text-blue-100/80 mt-2 leading-relaxed">
                      Upload your Aadhaar or Income Certificate. Gemini AI OCR verifies details and checks smart document completeness.
                    </p>
                  </div>

                  <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-xs">
                    <span className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-900 font-extrabold text-lg flex items-center justify-center mb-4">
                      3
                    </span>
                    <h3 className="text-lg font-bold">AI Guided Application</h3>
                    <p className="text-xs text-blue-100/80 mt-2 leading-relaxed">
                      Apply with confidence. Track real-time nodal officer scrutiny and DBT treasury fund disbursal right from your dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* GOVERNMENT SCHEMES CATALOG TAB */}
        {activeTab === 'schemes' && (
          <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
            
            {/* Header & Filter Controls */}
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Government Welfare Catalog
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Explore All Government Schemes
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Search and filter 120+ central and state schemes by sector, state, and income cap.
              </p>
            </div>

            {/* Filter Toolbar */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search schemes e.g. SSP, PM Kisan, Vidyasiri, Ayushman..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  />
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full sm:w-48 bg-slate-50 border border-slate-300 rounded-2xl p-2.5 text-xs font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  >
                    <option value="All">All Categories</option>
                    <option value="Education">Education</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Health">Health</option>
                    <option value="Housing">Housing</option>
                    <option value="Employment">Employment</option>
                    <option value="Senior Citizens">Senior Citizens</option>
                  </select>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                {['All', 'Education', 'Agriculture', 'Health', 'Housing', 'Employment', 'Senior Citizens'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Schemes Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.schemeId}
                  scheme={scheme}
                  userProfile={userProfile}
                  userDocs={userDocs}
                  onOpenDetails={(s) => setSelectedSchemeForModal(s)}
                  onAskAIAboutScheme={handleAskAIAboutScheme}
                  onApplyNow={handleApplyNow}
                />
              ))}
            </div>

          </div>
        )}

        {/* ELIGIBILITY CHECKER TAB */}
        {activeTab === 'eligibility' && (
          <EligibilityWizard
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            setActiveTab={setActiveTab}
            onOpenSchemeDetails={(s) => setSelectedSchemeForModal(s)}
            onAskAIWithContext={(prompt) => {
              setInitialAiPrompt(prompt);
              setActiveTab('ai-chat');
            }}
          />
        )}

        {/* AI ASSISTANT TAB */}
        {activeTab === 'ai-chat' && (
          <AIChatSection
            userProfile={userProfile}
            initialPrompt={initialAiPrompt}
          />
        )}

        {/* UPLOAD DOCUMENTS TAB */}
        {activeTab === 'upload-docs' && (
          <UploadDocumentsSection
            userProfile={userProfile}
            userDocs={userDocs}
            setUserDocs={setUserDocs}
          />
        )}

        {/* SMART CHECKLIST TAB */}
        {activeTab === 'smart-checklist' && (
          <SmartChecklistSection
            userDocs={userDocs}
            setActiveTab={setActiveTab}
            onOpenSchemeDetails={(s) => setSelectedSchemeForModal(s)}
          />
        )}

        {/* MY APPLICATIONS TAB */}
        {activeTab === 'my-applications' && (
          <MyApplicationsSection
            applications={applications}
            setActiveTab={setActiveTab}
            onSelectApplicationToTrack={(appId) => setTrackingAppId(appId)}
          />
        )}

        {/* TRACK APPLICATION TAB */}
        {activeTab === 'track-application' && (
          <TrackApplicationSection
            applications={applications}
            selectedAppId={trackingAppId}
          />
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === 'notifications' && (
          <NotificationsCenter
            notifications={notifications}
            setNotifications={setNotifications}
            setActiveTab={setActiveTab}
          />
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <UserProfileModal
            userProfile={userProfile}
            setUserProfile={setUserProfile}
          />
        )}

        {/* ABOUT TAB */}
        {activeTab === 'about' && (
          <AboutSection />
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <ContactSection />
        )}

      </main>

      {/* Scheme Detail Modal */}
      <SchemeDetailsModal
        scheme={selectedSchemeForModal}
        onClose={() => setSelectedSchemeForModal(null)}
        userProfile={userProfile}
        userDocs={userDocs}
        onAskAI={handleAskAIAboutScheme}
        onStartApplication={handleApplyNow}
        onUploadMissingDoc={() => {
          setSelectedSchemeForModal(null);
          setActiveTab('upload-docs');
        }}
      />

      {/* Authentication Modal (Google / Apple / Email SSO) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        authUser={authUser}
        setAuthUser={setAuthUser}
        setNotifications={setNotifications}
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
