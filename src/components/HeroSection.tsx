import React from 'react';
import { 
  CheckCircle2, 
  Bot, 
  FileUp, 
  Search, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  GraduationCap,
  Sprout,
  HeartPulse,
  Briefcase,
  UserCircle,
  PlusCircle
} from 'lucide-react';
import { ActiveTab, UserProfile, CitizenDocument, SchemeApplication } from '../types';

interface HeroSectionProps {
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
  userProfile: UserProfile;
  userDocs: CitizenDocument[];
  applications: SchemeApplication[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  userProfile,
  userDocs,
  applications
}) => {
  const hasProfile = Boolean(userProfile.fullName && userProfile.fullName.trim());
  const initials = hasProfile 
    ? userProfile.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() 
    : 'GP';

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50/30 border-b border-slate-100 py-16 lg:py-24 px-4 sm:px-8">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-glow" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column - Main Hero Copy & Actions */}
          <div className="lg:col-span-7">
            
            {/* Upper Geometric Pill */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full text-blue-700 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Government Services Simplified with AI</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6 animate-fade-in-up">
              Government Schemes Made Simple with <span className="bg-gradient-to-r from-blue-600 to-emerald-500 text-gradient font-black">AI</span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-medium">
              Discover government schemes, verify your documents with instant OCR, and apply confidently with multilingual AI guidance designed for every Indian citizen.
            </p>

            {/* Main Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => setActiveTab('eligibility')}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-sm sm:text-base flex items-center space-x-2 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all cursor-pointer transform hover:-translate-y-1"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-200" />
                <span>Check Eligibility</span>
              </button>

              <button
                onClick={() => setActiveTab('ai-chat')}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-sm sm:text-base flex items-center space-x-2 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:emerald-500/40 transition-all cursor-pointer transform hover:-translate-y-1"
              >
                <Bot className="w-5 h-5 text-emerald-100" />
                <span>Ask SAHAY AI</span>
              </button>

              <button
                onClick={() => setActiveTab('upload-docs')}
                className="px-7 py-3.5 rounded-xl glass-panel text-slate-800 font-bold text-sm sm:text-base flex items-center space-x-2 hover:bg-white/80 transition-all cursor-pointer shadow-sm transform hover:-translate-y-1 border border-slate-200/60"
              >
                <FileUp className="w-5 h-5 text-slate-600" />
                <span>Upload Docs</span>
              </button>
            </div>

            {/* Scheme Quick Search Container */}
            <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-200 max-w-2xl mb-8">
              <div className="flex items-center bg-white rounded-xl px-4 py-2.5 shadow-2xs text-slate-800 border border-slate-100">
                <Search className="w-5 h-5 text-slate-400 flex-shrink-0 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onSearchSubmit();
                    }
                  }}
                  placeholder="Search schemes e.g. SSP Scholarship, PM Kisan, Ayushman..."
                  className="w-full bg-transparent border-none text-slate-800 placeholder-slate-400 text-sm focus:outline-hidden font-medium"
                />
                <button
                  onClick={onSearchSubmit}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors flex-shrink-0 cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Popular Categories Tiles Grid */}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Popular Sectors
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
                {[
                  { name: 'Education', icon: <GraduationCap className="w-4 h-4 text-blue-600" />, count: '35+ Schemes' },
                  { name: 'Agriculture', icon: <Sprout className="w-4 h-4 text-emerald-600" />, count: '20+ Schemes' },
                  { name: 'Healthcare', icon: <HeartPulse className="w-4 h-4 text-rose-600" />, count: '15+ Schemes' },
                  { name: 'Employment', icon: <Briefcase className="w-4 h-4 text-purple-600" />, count: '25+ Schemes' },
                ].map((cat, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setSearchQuery(cat.name);
                      onSearchSubmit();
                    }}
                    className="p-3 bg-slate-50 rounded-xl text-left border border-slate-200/80 hover:border-blue-300 hover:bg-white transition-all cursor-pointer flex items-center space-x-2.5 group"
                  >
                    <div className="p-1.5 rounded-lg bg-white shadow-2xs group-hover:scale-110 transition-transform">
                      {cat.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {cat.name}
                      </p>
                      <p className="text-[10px] text-slate-500 font-medium">
                        {cat.count}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Dashboard Preview Showcase */}
          <div className="lg:col-span-5 relative animate-float">
            <div className="glass-panel p-6 sm:p-8 rounded-[2.5rem] shadow-2xl relative border border-white/40">
              
              {/* Floating Decorative Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-[10px] font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center space-x-1 shadow-xl shadow-emerald-500/30 transform rotate-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Citizen Sandbox</span>
              </div>

              {/* User Citizen Preview Card */}
              <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 mb-5 border border-slate-100">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                      {initials}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-none">
                        {hasProfile ? userProfile.fullName : 'Guest Citizen'}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        {hasProfile 
                          ? `${userProfile.district || 'District'}, ${userProfile.state || 'State'} • ${userProfile.occupation || 'Citizen'}`
                          : 'Profile Not Set Yet'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('profile')}
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase transition-colors cursor-pointer"
                  >
                    {hasProfile ? 'Edit Profile' : '+ Enter Details'}
                  </button>
                </div>

                {/* Metric Summary Rows */}
                <div className="grid grid-cols-3 gap-2 my-4">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                    <p className="text-lg font-extrabold text-blue-600">
                      {hasProfile ? '120+' : '0'}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Available</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                    <p className="text-lg font-extrabold text-emerald-600">
                      {userDocs.length}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Uploaded</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                    <p className="text-lg font-extrabold text-amber-600">
                      {applications.length}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Applied</p>
                  </div>
                </div>

                {/* Smart Profile Setup Status / Checklist Preview */}
                {!hasProfile ? (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs">
                    <p className="font-bold mb-1 flex items-center space-x-1">
                      <PlusCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Citizen Details Needed</span>
                    </p>
                    <p className="text-[11px] text-amber-800 leading-snug">
                      Enter your state, income, and category so SAHAY AI can automatically check your scheme eligibility!
                    </p>
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="mt-2 w-full py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Set Up Profile Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg text-slate-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Category ({userProfile.category})</span>
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Profile Verified
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg text-slate-700">
                      <span className="font-semibold flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Income (₹{userProfile.familyIncome ? userProfile.familyIncome.toLocaleString('en-IN') : '0'})</span>
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Recorded
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* SAHAY AI Assistant Recommendation Snippet Card */}
              <div className="bg-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                      SAHAY AI Assistant Recommendation
                    </span>
                  </div>
                  <Bot className="w-4 h-4 text-blue-200" />
                </div>
                <p className="text-xs leading-relaxed text-blue-50 font-medium">
                  {hasProfile ? (
                    `"Welcome ${userProfile.fullName}! Based on your profile in ${userProfile.state || 'India'} (${userProfile.occupation || 'Citizen'}, Income ₹${userProfile.familyIncome ? userProfile.familyIncome.toLocaleString('en-IN') : '0'}), SAHAY AI is ready to match top state and central schemes for you."`
                  ) : (
                    `"Welcome Citizen! Please enter your details (State, Income, Category) so SAHAY AI can recommend exact government schemes you qualify for."`
                  )}
                </p>
                <div className="mt-3 flex items-center space-x-2">
                  <button
                    onClick={() => setActiveTab(hasProfile ? 'eligibility' : 'profile')}
                    className="px-3 py-1.5 bg-white text-blue-700 hover:bg-blue-50 rounded-full text-xs font-bold transition-colors cursor-pointer"
                  >
                    {hasProfile ? 'Check My Eligibility' : 'Enter My Details'}
                  </button>
                  <button
                    onClick={() => setActiveTab('ai-chat')}
                    className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
                  >
                    Ask SAHAY AI
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
