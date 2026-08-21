import React from 'react';
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  FileText, 
  Bot, 
  Calendar, 
  IndianRupee, 
  Building2, 
  Share2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Scheme, CitizenDocument, UserProfile } from '../types';

interface SchemeDetailsModalProps {
  scheme: Scheme | null;
  onClose: () => void;
  userProfile: UserProfile;
  userDocs: CitizenDocument[];
  onAskAI: (scheme: Scheme) => void;
  onStartApplication: (scheme: Scheme) => void;
  onUploadMissingDoc: () => void;
}

export const SchemeDetailsModal: React.FC<SchemeDetailsModalProps> = ({
  scheme,
  onClose,
  userProfile,
  userDocs,
  onAskAI,
  onStartApplication,
  onUploadMissingDoc
}) => {
  if (!scheme) return null;

  const verifiedDocTypes = userDocs
    .filter(d => d.verificationStatus === 'Verified')
    .map(d => d.documentType.toLowerCase());

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 my-8">
        
        {/* Modal Top Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-0.5 rounded-full border border-emerald-400/30">
              {scheme.category}
            </span>
            <span className="bg-white/10 text-slate-200 text-xs font-medium px-3 py-0.5 rounded-full">
              State: {scheme.state}
            </span>
            <span className="bg-amber-500/20 text-amber-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              ID: {scheme.schemeId}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug pr-8">
            {scheme.schemeName}
          </h2>

          <p className="text-sm text-blue-100/90 mt-2 leading-relaxed">
            {scheme.description}
          </p>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2">
              <IndianRupee className="w-4 h-4 text-emerald-400" />
              <span>Benefit: <strong className="text-white text-sm">{scheme.benefitAmount}</strong></span>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Deadline: <strong className="text-white">{scheme.deadline}</strong></span>
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[65vh] overflow-y-auto">
          
          {/* Eligibility Criteria */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Eligibility Summary</span>
            </h3>
            <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 text-xs text-slate-800 font-medium leading-relaxed">
              <p className="mb-2">{scheme.eligibilitySummary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-blue-200/50 text-[11px]">
                <div>• Income Limit: <strong>{scheme.incomeLimit}</strong></div>
                {scheme.educationLevel && <div>• Education: <strong>{scheme.educationLevel}</strong></div>}
                {scheme.occupation && <div>• Occupation: <strong>{scheme.occupation}</strong></div>}
                {scheme.ageLimit && <div>• Age Criteria: <strong>{scheme.ageLimit}</strong></div>}
              </div>
            </div>
          </div>

          {/* Smart Checklist for Required Documents */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>Required Documents (Smart Checklist)</span>
              </h3>
              <button
                onClick={onUploadMissingDoc}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                + Upload New Document
              </button>
            </div>

            <div className="space-y-2">
              {scheme.requiredDocuments.map((docName, idx) => {
                const docLower = docName.toLowerCase();
                const isMatched = verifiedDocTypes.some(v => docLower.includes(v) || v.includes(docLower));

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                      isMatched
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      {isMatched ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      )}
                      <span className="font-semibold">{docName}</span>
                    </div>

                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      isMatched
                        ? 'bg-emerald-200/80 text-emerald-900'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {isMatched ? 'Verified in Vault' : 'Pending Upload'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Application Steps */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
              Step-by-Step Application Guide
            </h3>
            <ol className="space-y-2 text-xs text-slate-700">
              {scheme.applicationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-slate-800 leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Official Link */}
          {scheme.officialUrl && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Official Nodal Portal:</span>
              <a
                href={scheme.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 font-bold hover:underline flex items-center space-x-1"
              >
                <span>{scheme.officialUrl}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onAskAI(scheme)}
            className="px-4 py-2.5 rounded-xl bg-blue-100 text-blue-800 hover:bg-blue-200 font-bold text-xs flex items-center space-x-2 border border-blue-300 transition-colors"
          >
            <Bot className="w-4 h-4 text-blue-600" />
            <span>Ask SAHAY AI About This Scheme</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-200 font-bold text-xs transition-colors"
            >
              Close
            </button>

            <button
              onClick={() => {
                onStartApplication(scheme);
                onClose();
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md transition-colors"
            >
              <span>Apply for Scheme</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
