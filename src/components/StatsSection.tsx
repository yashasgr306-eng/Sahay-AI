import React from 'react';
import { Layers, Users, FileCheck2, Globe2, Award } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 1,
      label: 'Schemes Supported',
      value: '120+',
      subtext: 'Central & State Government'
    },
    {
      id: 2,
      label: 'Citizens Assisted',
      value: '15,000+',
      subtext: 'Across 28 States & UTs'
    },
    {
      id: 3,
      label: 'Documents Verified',
      value: '50,000+',
      subtext: 'Instant OCR Verification'
    },
    {
      id: 4,
      label: 'Languages Available',
      value: '06',
      subtext: 'English, Hindi, Kannada, etc.'
    },
    {
      id: 5,
      label: 'Approval Rate',
      value: '94%',
      subtext: 'Error-Free Applications'
    },
  ];

  return (
    <section className="bg-slate-900 text-white py-10 px-4 sm:px-8 my-8 max-w-7xl mx-auto rounded-3xl border border-slate-800 shadow-xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-6 mb-6">
        <div>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest bg-blue-950/60 border border-blue-800 px-3 py-1 rounded-full">
            Social Citizen Platform Impact
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
            Empowering Millions of Indian Citizens with AI Accessibility
          </h2>
        </div>
        <p className="text-xs text-slate-400 max-w-md font-medium">
          SAHAY AI simplifies government welfare adoption by reducing document errors, guiding direct application submission, and offering multilingual AI chat support.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
        {stats.map((stat) => (
          <div key={stat.id} className="pt-4 md:pt-0 md:px-4">
            <p className="text-3xl sm:text-4xl font-black text-blue-400 tracking-tight">
              {stat.value}
            </p>
            <p className="text-xs font-bold text-slate-200 uppercase tracking-wider mt-1">
              {stat.label}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {stat.subtext}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
