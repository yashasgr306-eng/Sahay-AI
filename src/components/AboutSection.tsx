import React from 'react';
import { 
  Building2, 
  Users, 
  Target, 
  Sparkles, 
  ShieldCheck, 
  Globe2, 
  Briefcase, 
  Award,
  CheckCircle2
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Hero Intro */}
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          Social Citizen Service Business Mission
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          About SAHAY AI
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Developing an AI-powered platform that helps Indian citizens discover, understand, and apply for government schemes through a guided, multilingual, AI-assisted experience.
        </p>
      </div>

      {/* Business Objectives */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900 text-white p-8 rounded-3xl shadow-xl">
        <h2 className="text-xl font-extrabold mb-6 flex items-center space-x-2">
          <Target className="w-6 h-6 text-emerald-400" />
          <span>Core Business Objectives</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          {[
            { title: 'Reduce Application Errors', desc: 'AI OCR pre-verifies certificates before submission.' },
            { title: 'Increase Scheme Awareness', desc: 'Proactive notifications for eligible citizens.' },
            { title: 'Reduce Repetitive Data Entry', desc: 'Aadhaar-linked single vault autofills forms.' },
            { title: 'Improve Digital Accessibility', desc: 'Multilingual voice and chat support in Indian languages.' },
            { title: 'Boost Service Adoption', desc: 'Simplifying government circulars into plain language.' },
            { title: '100% Free for Citizens', desc: 'Zero cost barrier for vulnerable social groups.' }
          ].map((obj, i) => (
            <div key={i} className="bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-2" />
              <h3 className="font-bold text-sm text-white mb-1">{obj.title}</h3>
              <p className="text-blue-100/80 leading-snug">{obj.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Target Audience & Needs */}
      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Target Audience & Specific Needs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {[
            { group: 'Students', need: 'Scholarships, education loans, hostel stipends' },
            { group: 'Farmers', need: 'PM-Kisan ₹6,000, crop insurance, fertilizer subsidy' },
            { group: 'Senior Citizens', need: 'Pension schemes, free healthcare cards' },
            { group: 'Women', need: 'Entrepreneurship loans, Sukanya Samriddhi' },
            { group: 'Job Seekers', need: 'Skill India apprenticeships, Mudra business loans' },
            { group: 'Persons with Disabilities', need: 'UDID benefits, prosthetic grants, special pensions' },
            { group: 'Low-Income Families', need: 'PMAY housing, Ayushman Bharat health cover' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="font-bold text-sm text-slate-900 block mb-1">{item.group}</span>
              <p className="text-slate-600 leading-snug">{item.need}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Future Business Model */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <span>Business Model & Sustainability Roadmap</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-1">🎁 Free for Citizens</h3>
            <p className="text-slate-600">Core search, eligibility checking, and document verification remain 100% free for citizens forever.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-1">🏛️ Government Partnerships</h3>
            <p className="text-slate-600">State and central government nodal departments integrate SAHAY AI as their front-end assistant.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-1">🤝 NGO Partnerships</h3>
            <p className="text-slate-600">Equipping field volunteers with offline tablet software to assist rural populations.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-1">🏢 CSR-Funded Deployments</h3>
            <p className="text-slate-600">Corporate Social Responsibility grants support regional expansion across rural districts.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
