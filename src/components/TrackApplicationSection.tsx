import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  ShieldCheck, 
  PhoneCall, 
  Sparkles,
  ArrowRight,
  FileCheck2
} from 'lucide-react';
import { SchemeApplication } from '../types';

interface TrackApplicationSectionProps {
  applications: SchemeApplication[];
  selectedAppId?: string;
}

export const TrackApplicationSection: React.FC<TrackApplicationSectionProps> = ({
  applications,
  selectedAppId
}) => {
  const [searchId, setSearchId] = useState<string>(selectedAppId || 'APP-2026-8891');
  
  const foundApp = applications.find(a => a.applicationId.toLowerCase() === searchId.toLowerCase()) || applications[0];

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Page Title */}
      <div className="text-center">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
          Official Direct Portal Link
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          Track Government Application Status
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Enter your Application ID or SATS Registration Number to check real-time officer review status.
        </p>
      </div>

      {/* Lookup Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xl max-w-2xl mx-auto">
        <div className="flex items-center space-x-2">
          <Search className="w-5 h-5 text-slate-400 ml-2" />
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Application ID e.g. APP-2026-8891..."
            className="flex-1 bg-transparent border-none text-slate-800 placeholder-slate-400 text-sm font-semibold focus:outline-hidden"
          />
          <button className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs">
            Track Status
          </button>
        </div>
      </div>

      {/* Application Status Card */}
      {foundApp && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden space-y-6 p-6 sm:p-8 animate-in fade-in">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
                {foundApp.category}
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">
                {foundApp.schemeName}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Application ID: <strong className="text-slate-800">{foundApp.applicationId}</strong> • Submitted: {foundApp.submissionDate}
              </p>
            </div>

            <div className="text-right">
              <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full inline-block">
                Status: {foundApp.currentStatus}
              </span>
              <p className="text-xs font-extrabold text-emerald-700 mt-2">
                Sanctioned Amount: {foundApp.amountSanctioned}
              </p>
            </div>
          </div>

          {/* Stepper Timeline */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              Scrutiny & Disbursal Stepper Timeline
            </h3>

            <div className="space-y-4">
              {foundApp.stages.map((st, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      st.completed ? 'bg-emerald-600 text-white' :
                      st.active ? 'bg-amber-500 text-white animate-pulse' :
                      'bg-slate-200 text-slate-500'
                    }`}>
                      {st.completed ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    {idx < foundApp.stages.length - 1 && (
                      <div className={`w-0.5 h-10 ${st.completed ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                    )}
                  </div>

                  <div className="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">{st.title}</span>
                      <span className="text-[10px] text-slate-400 font-semibold">{st.date}</span>
                    </div>
                    {st.note && (
                      <p className="text-xs text-slate-600 mt-1 font-medium bg-white p-2.5 rounded-xl border border-slate-200">
                        {st.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* External Tracking Link */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Official Portal Direct Tracking:</span>
            <a
              href={foundApp.trackingLink}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 font-bold hover:underline flex items-center space-x-1"
            >
              <span>{foundApp.trackingLink}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      )}

    </div>
  );
};
