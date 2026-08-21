import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  ChevronRight,
  FileText,
  IndianRupee,
  Building2
} from 'lucide-react';
import { SchemeApplication, ActiveTab } from '../types';

interface MyApplicationsSectionProps {
  applications: SchemeApplication[];
  setActiveTab: (tab: ActiveTab) => void;
  onSelectApplicationToTrack: (appId: string) => void;
}

export const MyApplicationsSection: React.FC<MyApplicationsSectionProps> = ({
  applications,
  setActiveTab,
  onSelectApplicationToTrack
}) => {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Citizen Dashboard
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            My Submitted Applications
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Track real-time status, nodal officer scrutiny, and treasury fund disbursal for your submitted government schemes.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('schemes')}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors self-start sm:self-auto"
        >
          + Apply for New Scheme
        </button>
      </div>

      {/* Applications List */}
      <div className="space-y-6">
        {applications.map((app) => (
          <div
            key={app.applicationId}
            className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden"
          >
            {/* App Card Header */}
            <div className="p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-400/30">
                    {app.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    ID: {app.applicationId}
                  </span>
                </div>
                <h2 className="text-xl font-bold tracking-tight">{app.schemeName}</h2>
                <p className="text-xs text-slate-300 mt-1">
                  Submitted on {app.submissionDate} • Estimated Sanction: <strong className="text-emerald-400">{app.amountSanctioned}</strong>
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  app.currentStatus === 'Under Review' ? 'bg-amber-100 text-amber-800' :
                  app.currentStatus === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  Status: {app.currentStatus}
                </span>

                <button
                  onClick={() => {
                    onSelectApplicationToTrack(app.applicationId);
                    setActiveTab('track-application');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-1 transition-colors"
                >
                  <span>Track Full Progress</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stages Timeline Preview */}
            <div className="p-6 bg-slate-50/50">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
                Application Lifecycle Stages
              </span>

              <div className="space-y-3">
                {app.stages.map((st, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-xs">
                    <div className="mt-0.5">
                      {st.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : st.active ? (
                        <Clock className="w-4 h-4 text-amber-600 animate-spin flex-shrink-0" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border-2 border-slate-300 block flex-shrink-0" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>{st.title}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{st.date}</span>
                      </div>
                      {st.note && (
                        <p className="text-[11px] text-slate-500 mt-0.5 font-medium bg-amber-50/80 p-2 rounded-lg border border-amber-200/60">
                          ℹ️ {st.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
