import React, { useState, useEffect } from 'react';
import { UserCircle, Save, CheckCircle2, ShieldCheck, Sparkles, MapPin, Edit3 } from 'lucide-react';
import { UserProfile } from '../types';
import { 
  ALL_INDIAN_STATES_AND_UTS, 
  DISTRICTS_BY_STATE, 
  DEFAULT_INDIAN_DISTRICTS, 
  getDistrictsForState 
} from '../data/indianLocations';

interface UserProfileModalProps {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

const OCCUPATION_OPTIONS = [
  'Student',
  'Farmer / Agricultural Worker',
  'Small Business / Entrepreneur',
  'Unemployed / Job Seeker',
  'Salaried Employee',
  'Daily Wage Worker',
  'Senior Citizen',
  'Artisan / Weaver',
  'Self-Employed'
];

const EDUCATION_OPTIONS = [
  'Schooling (Below 10th)',
  '10th Pass (SSLC / Matric)',
  '12th Pass (PUC / HSC)',
  'Diploma / ITI',
  'Undergraduate (B.Tech / B.A / B.Sc / B.Com)',
  'Postgraduate (M.Tech / M.A / M.Sc / M.Com)',
  'Doctorate / PhD'
];

const INCOME_OPTIONS = [
  { label: 'Below ₹1,00,000 (Low Income)', value: 100000 },
  { label: '₹1,00,000 - ₹2,00,000 (SSP / Welfare Limit)', value: 200000 },
  { label: '₹2,00,000 - ₹2,50,000 (Scholarship / Aid Bracket)', value: 250000 },
  { label: '₹2,50,000 - ₹5,00,000 (Middle Income)', value: 500000 },
  { label: '₹5,00,000 - ₹8,00,000 (EWS Limit)', value: 800000 },
  { label: 'Above ₹8,00,000', value: 1000000 }
];

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  userProfile,
  setUserProfile
}) => {
  const [formData, setFormData] = useState<UserProfile>(() => ({
    ...userProfile,
    userId: userProfile.userId || `USR-${Math.floor(10000 + Math.random() * 90000)}`
  }));
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isCustomDistrictMode, setIsCustomDistrictMode] = useState<boolean>(false);

  useEffect(() => {
    setFormData({
      ...userProfile,
      userId: userProfile.userId || `USR-${Math.floor(10000 + Math.random() * 90000)}`
    });
  }, [userProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...formData,
      userId: formData.userId || `USR-${Math.floor(10000 + Math.random() * 90000)}`
    };
    setUserProfile(updated);
    try {
      localStorage.setItem('sahay_user_profile', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save user profile to localStorage', err);
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 4000);
  };

  const currentDistricts = getDistrictsForState(formData.state);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Citizen Demographics Portal</span>
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
          Enter Your Profile Details
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Select your details below so SAHAY AI can automatically check your eligibility across 120+ government schemes in all 28 states & 8 Union Territories.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        
        {isSaved && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-2xl text-xs font-bold flex items-center space-x-2 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>Profile Saved Successfully! All scheme recommendations updated for {formData.fullName}.</span>
          </div>
        )}

        {/* User ID & Status Badge */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
              <UserCircle className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                {formData.fullName ? formData.fullName : 'New Citizen Profile'}
              </p>
              <p className="text-xs font-mono text-slate-500">Citizen ID: {formData.userId}</p>
            </div>
          </div>

          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200 flex items-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>SAHAY Verified</span>
          </span>
        </div>

        {/* Datalist for District Auto-Suggest */}
        <datalist id="districts-datalist">
          {currentDistricts.map((dst) => (
            <option key={dst} value={dst} />
          ))}
        </datalist>

        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-semibold text-slate-800">
          
          {/* Full Name */}
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Age <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              required
              min="1"
              max="120"
              placeholder="e.g. 21"
              value={formData.age || ''}
              onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Gender</label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
            </select>
          </div>

          {/* State Domicile */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              State / Union Territory Domicile <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.state}
              onChange={(e) => {
                setFormData({ ...formData, state: e.target.value, district: '' });
                setIsCustomDistrictMode(false);
              }}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="">-- Select State or UT (36 Available) --</option>
              {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* District / City */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold text-slate-600 uppercase">
                District / City / Village
              </label>
              <button
                type="button"
                onClick={() => setIsCustomDistrictMode(!isCustomDistrictMode)}
                className="text-[10px] text-blue-600 hover:underline font-bold flex items-center space-x-0.5 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isCustomDistrictMode ? "Use Dropdown List" : "Type Custom Name"}</span>
              </button>
            </div>

            {isCustomDistrictMode ? (
              <input
                type="text"
                list="districts-datalist"
                placeholder="Type your District, City, or Village name..."
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
              />
            ) : (
              <select
                value={currentDistricts.includes(formData.district) ? formData.district : (formData.district ? 'CUSTOM' : '')}
                onChange={(e) => {
                  if (e.target.value === 'CUSTOM') {
                    setIsCustomDistrictMode(true);
                  } else {
                    setFormData({ ...formData, district: e.target.value });
                  }
                }}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
              >
                <option value="">-- Select District / City --</option>
                {currentDistricts.map((dst) => (
                  <option key={dst} value={dst}>{dst}</option>
                ))}
                <option value="CUSTOM">+ Other / Type Custom District or City...</option>
              </select>
            )}

            {/* Helper notice */}
            {formData.state && (
              <p className="text-[10px] text-slate-500 mt-1">
                Showing {currentDistricts.length} official districts for <strong className="text-slate-700">{formData.state}</strong>. Click "Type Custom Name" to enter any village or city.
              </p>
            )}
          </div>

          {/* Occupation */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Occupation <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.occupation}
              onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="">-- Select Occupation --</option>
              {OCCUPATION_OPTIONS.map((occ) => (
                <option key={occ} value={occ}>{occ}</option>
              ))}
            </select>
          </div>

          {/* Education Level */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Education Level</label>
            <select
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="">-- Select Education Level --</option>
              {EDUCATION_OPTIONS.map((edu) => (
                <option key={edu} value={edu}>{edu}</option>
              ))}
            </select>
          </div>

          {/* Annual Family Income (INR) */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Annual Family Income (INR) <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.familyIncome || ''}
              onChange={(e) => setFormData({ ...formData, familyIncome: Number(e.target.value) })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="">-- Select Annual Income Bracket --</option>
              {INCOME_OPTIONS.map((inc) => (
                <option key={inc.value} value={inc.value}>{inc.label}</option>
              ))}
            </select>
          </div>

          {/* Social Category */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Social Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium cursor-pointer"
            >
              <option value="General">General</option>
              <option value="OBC">OBC (Other Backward Classes)</option>
              <option value="SC">SC (Scheduled Caste)</option>
              <option value="ST">ST (Scheduled Tribe)</option>
              <option value="EWS">EWS (Economically Weaker Section)</option>
            </select>
          </div>

          {/* Phone Number */}
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
            />
          </div>

        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile & Recalculate Schemes</span>
          </button>
        </div>

      </form>

    </div>
  );
};


