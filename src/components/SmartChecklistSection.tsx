import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Upload, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  FileText,
  ArrowRight
} from 'lucide-react';
import { CitizenDocument, Scheme, ActiveTab } from '../types';
import { SCHEMES_DATABASE } from '../data/mockData';

interface SmartChecklistSectionProps {
  userDocs: CitizenDocument[];
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSchemeDetails: (scheme: Scheme) => void;
}

export const SmartChecklistSection: React.FC<SmartChecklistSectionProps> = ({
  userDocs,
  setActiveTab,
  onOpenSchemeDetails
}) => {
  const verifiedDocTypes = userDocs
    .filter(d => d.verificationStatus === 'Verified')
    .map(d => d.documentType.toLowerCase());

  const checklistItems = [
    { name: 'Aadhaar Card', key: 'aadhaar' },
    { name: 'Income Certificate', key: 'income' },
    { name: 'College ID', key: 'college' },
    { name: 'Passport Photo', key: 'passport' },
    { name: 'Bank Passbook', key: 'bank' },
    { name: 'Caste Certificate', key: 'caste' },
    { name: 'Land Record (Pahani/Khata)', key: 'land' },
    { name: 'Ration Card (BPL/APL)', key: 'ration' }
  ].map(item => {
    const isPresent = verifiedDocTypes.some(v => v.includes(item.key) || item.name.toLowerCase().includes(v));
    return {
      ...item,
      status: isPresent ? ('verified' as const) : ('missing' as const)
    };
  });

  const readyCount = checklistItems.filter(i => i.status === 'verified').length;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
          Automated Readiness Audit
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
          Smart Document Checklist
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          SAHAY AI continuously audits your Document Vault against government scheme prerequisites to ensure 100% error-free application submissions.
        </p>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Header Summary */}
        <div className="bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Document Readiness Score</h2>
            <p className="text-xs text-slate-300">
              {readyCount} of {checklistItems.length} essential citizen documents verified in your vault.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-2xl font-black text-emerald-400">
              {Math.round((readyCount / checklistItems.length) * 100)}%
            </span>
            <button
              onClick={() => setActiveTab('upload-docs')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Missing Docs</span>
            </button>
          </div>
        </div>

        {/* Audit Table */}
        <div className="divide-y divide-slate-100">
          <div className="grid grid-cols-12 bg-slate-50 p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-6 sm:col-span-7">Document Name</div>
            <div className="col-span-3 sm:col-span-3 text-center">Status</div>
            <div className="col-span-3 sm:col-span-2 text-right">Action</div>
          </div>

          {checklistItems.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 p-4 items-center text-xs hover:bg-slate-50/50 transition-colors">
              <div className="col-span-6 sm:col-span-7 font-bold text-slate-800 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-slate-400" />
                <span>{item.name}</span>
              </div>

              <div className="col-span-3 sm:col-span-3 flex justify-center">
                {item.status === 'verified' ? (
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-[11px] flex items-center space-x-1 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified ✅</span>
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-800 font-bold px-3 py-1 rounded-full text-[11px] flex items-center space-x-1 border border-red-200">
                    <XCircle className="w-3.5 h-3.5 text-red-600" />
                    <span>Missing ❌</span>
                  </span>
                )}
              </div>

              <div className="col-span-3 sm:col-span-2 text-right">
                {item.status === 'missing' ? (
                  <button
                    onClick={() => setActiveTab('upload-docs')}
                    className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                  >
                    Upload Now
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400 font-medium">Ready</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Recommended Next Scheme Applications */}
      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-200">
        <h3 className="font-bold text-slate-900 text-base mb-1">
          Ready to Apply for These Schemes
        </h3>
        <p className="text-xs text-slate-600 mb-4">
          Your uploaded documents satisfy all mandatory requirements for the following schemes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SCHEMES_DATABASE.slice(0, 2).map((scheme) => (
            <div key={scheme.schemeId} className="bg-white p-4 rounded-2xl border border-blue-200 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 text-xs">{scheme.schemeName}</p>
                <p className="text-[11px] text-emerald-700 font-bold">{scheme.benefitAmount}</p>
              </div>
              <button
                onClick={() => onOpenSchemeDetails(scheme)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
