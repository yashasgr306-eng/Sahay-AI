import React from 'react';
import { 
  GraduationCap, 
  Sprout, 
  HeartPulse, 
  Home, 
  Briefcase, 
  UserCheck, 
  Users, 
  Accessibility,
  ArrowRight
} from 'lucide-react';
import { SchemeCategory, ActiveTab } from '../types';

interface CategoryGridProps {
  onSelectCategory: (category: SchemeCategory) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  onSelectCategory,
  setActiveTab
}) => {
  const categories = [
    {
      name: 'Education' as SchemeCategory,
      title: 'Education & Student Welfare',
      subitems: ['Scholarships (SSP/NSP)', 'Education Loans', 'Hostel Stipends (Vidyasiri)'],
      icon: <GraduationCap className="w-6 h-6 text-blue-600" />,
      badge: '35+ Schemes',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      name: 'Agriculture' as SchemeCategory,
      title: 'Agriculture & Farming',
      subitems: ['PM Kisan ₹6,000 Support', 'Fasal Bima Crop Insurance', 'Fertilizer Subsidies'],
      icon: <Sprout className="w-6 h-6 text-emerald-600" />,
      badge: '20+ Schemes',
      color: 'bg-emerald-50 border-emerald-200'
    },
    {
      name: 'Health' as SchemeCategory,
      title: 'Health & Medical Cover',
      subitems: ['Ayushman Bharat PM-JAY', 'Comprehensive Health Insurance', 'Critical Illness Cover'],
      icon: <HeartPulse className="w-6 h-6 text-rose-600" />,
      badge: '15+ Schemes',
      color: 'bg-rose-50 border-rose-200'
    },
    {
      name: 'Housing' as SchemeCategory,
      title: 'Housing & Urban Shelter',
      subitems: ['PMAY (Urban/Rural)', 'Housing Loan Interest Subsidies', 'Site Allotment'],
      icon: <Home className="w-6 h-6 text-amber-600" />,
      badge: '12+ Schemes',
      color: 'bg-amber-50 border-amber-200'
    },
    {
      name: 'Employment' as SchemeCategory,
      title: 'Employment & Enterprise',
      subitems: ['PM Mudra Loan up to ₹10L', 'Skill India Apprenticeships', 'Startup India Seed Grants'],
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />,
      badge: '25+ Schemes',
      color: 'bg-indigo-50 border-indigo-200'
    },
    {
      name: 'Senior Citizens' as SchemeCategory,
      title: 'Senior Citizen Care',
      subitems: ['Old Age Pension (IGNOAPS)', 'Senior Healthcare Card', 'Vayo Shreshtha Subsidies'],
      icon: <UserCheck className="w-6 h-6 text-purple-600" />,
      badge: '10+ Schemes',
      color: 'bg-purple-50 border-purple-200'
    },
    {
      name: 'Women Welfare' as SchemeCategory,
      title: 'Women & Self-Reliance',
      subitems: ['Stand Up India Loan', 'Sukanya Samriddhi Yojana', 'Mahila Samriddhi Subsidies'],
      icon: <Users className="w-6 h-6 text-pink-600" />,
      badge: '18+ Schemes',
      color: 'bg-pink-50 border-pink-200'
    },
    {
      name: 'Disability Benefits' as SchemeCategory,
      title: 'Persons with Disabilities',
      subitems: ['UDID Welfare Card', 'Prosthetic & Assistive Grants', 'Special Disability Pension'],
      icon: <Accessibility className="w-6 h-6 text-teal-600" />,
      badge: '10+ Schemes',
      color: 'bg-teal-50 border-teal-200'
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Supported Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Browse Government Schemes by Sector
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Select a domain to see eligible welfare programs, eligibility limits, and direct application routes.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('schemes')}
          className="mt-4 md:mt-0 text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1.5 self-start md:self-auto"
        >
          <span>View All 120+ Schemes</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            onClick={() => {
              onSelectCategory(cat.name);
              setActiveTab('schemes');
            }}
            className={`p-5 rounded-[1.5rem] border ${cat.color} hover:shadow-xl hover:shadow-${cat.color.split('-')[1]}-500/10 transition-all cursor-pointer flex flex-col justify-between group bento-card glass-panel`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-2xs">
                  {cat.icon}
                </div>
                <span className="text-[10px] font-bold bg-white text-slate-700 px-2 py-1 rounded-full border border-slate-200 shadow-2xs">
                  {cat.badge}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-700 transition-colors">
                {cat.title}
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                {cat.subitems.map((sub, i) => (
                  <li key={i} className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
              <span>Explore Category</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
