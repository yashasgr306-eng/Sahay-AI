import React from 'react';
import { 
  Building2, 
  Calendar, 
  IndianRupee, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  Bot, 
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Scheme, CitizenDocument, UserProfile } from '../types';

interface SchemeCardProps {
  scheme: Scheme;
  userProfile: UserProfile;
  userDocs: CitizenDocument[];
  onOpenDetails: (scheme: Scheme) => void;
  onAskAIAboutScheme: (scheme: Scheme) => void;
  onApplyNow: (scheme: Scheme) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  scheme,
  userProfile,
  userDocs,
  onOpenDetails,
  onAskAIAboutScheme,
  onApplyNow
}) => {
  // Calculate document readiness against required documents
  const verifiedDocTypes = userDocs
    .filter(d => d.verificationStatus === 'Verified')
    .map(d => d.documentType.toLowerCase());

  const matchedDocsCount = scheme.requiredDocuments.filter(req => {
    const reqLower = req.toLowerCase();
    return verifiedDocTypes.some(v => reqLower.includes(v) || v.includes(reqLower));
  }).length;

  const totalRequired = scheme.requiredDocuments.length;
  const isDocReady = matchedDocsCount >= Math.max(1, totalRequired - 1);

  // Income eligibility check
  const isIncomeEligible = !scheme.incomeLimitValue || userProfile.familyIncome <= scheme.incomeLimitValue;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-lg shadow-slate-200/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between overflow-hidden group bento-card relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-2xl group-hover:bg-blue-500/10 transition-colors" />
      
      {/* Header Banner & Badges */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-blue-200">
              {scheme.category}
            </span>
            <span className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-md">
              📍 {scheme.state}
            </span>
            {scheme.popular && (
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Popular</span>
              </span>
            )}
          </div>
          
          <span className="text-[11px] font-semibold text-slate-400 font-mono">
            ID: {scheme.schemeId}
          </span>
        </div>

        {/* Scheme Title */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
          {scheme.schemeName}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
          {scheme.description}
        </p>
      </div>

      {/* Middle Specs Grid */}
      <div className="px-5 py-3 bg-slate-50/70 border-y border-slate-100 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
            Financial Benefit
          </span>
          <p className="font-extrabold text-emerald-700 flex items-center space-x-0.5 mt-0.5">
            <IndianRupee className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{scheme.benefitAmount}</span>
          </p>
        </div>

        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
            Income Eligibility
          </span>
          <p className={`font-semibold mt-0.5 ${isIncomeEligible ? 'text-slate-800' : 'text-amber-700 font-bold'}`}>
            Max {scheme.incomeLimit}
          </p>
        </div>

        <div className="col-span-2 flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Deadline: <strong className="text-slate-700">{scheme.deadline}</strong></span>
          </div>

          <div className="flex items-center space-x-1">
            {isDocReady ? (
              <span className="text-emerald-700 font-bold flex items-center space-x-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>{matchedDocsCount}/{totalRequired} Docs Verified</span>
              </span>
            ) : (
              <span className="text-amber-800 font-semibold flex items-center space-x-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                <AlertCircle className="w-3 h-3 text-amber-600" />
                <span>{matchedDocsCount}/{totalRequired} Docs Ready</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="p-4 bg-white flex items-center justify-between gap-2">
        <button
          onClick={() => onAskAIAboutScheme(scheme)}
          className="px-3 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs flex items-center space-x-1.5 transition-colors border border-blue-200"
          title="Ask SAHAY AI questions about this scheme"
        >
          <Bot className="w-4 h-4 text-blue-600" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onOpenDetails(scheme)}
            className="px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-xs transition-colors"
          >
            View Details
          </button>

          <button
            onClick={() => onApplyNow(scheme)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-1 shadow-xs transition-colors"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
