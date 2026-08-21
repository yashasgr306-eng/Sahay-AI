import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  UserCheck, 
  Building2, 
  IndianRupee, 
  Award, 
  AlertCircle,
  Bot,
  Filter,
  Check
} from 'lucide-react';
import { UserProfile, Scheme, ActiveTab } from '../types';
import { SCHEMES_DATABASE } from '../data/mockData';
import { ALL_INDIAN_STATES_AND_UTS, getDistrictsForState } from '../data/indianLocations';

interface EligibilityWizardProps {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSchemeDetails: (scheme: Scheme) => void;
  onAskAIWithContext: (query: string) => void;
}

export const EligibilityWizard: React.FC<EligibilityWizardProps> = ({
  userProfile,
  setUserProfile,
  setActiveTab,
  onOpenSchemeDetails,
  onAskAIWithContext
}) => {
  const [step, setStep] = useState<number>(1);
  const [wizardData, setWizardData] = useState<UserProfile>({ ...userProfile });
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  useEffect(() => {
    setWizardData({ ...userProfile });
  }, [userProfile]);

  const statesList = ['India (All India)', ...ALL_INDIAN_STATES_AND_UTS];

  const occupationsList = [
    'Student', 'Farmer', 'Self-Employed / Business', 'Job Seeker / Unemployed', 
    'Senior Citizen', 'Homemaker', 'Daily Wage Worker', 'Person with Disability'
  ];

  const educationList = [
    'Class 10 or below', 'Class 12 / Higher Secondary', 
    'Undergraduate (B.Tech, B.Sc, B.Com, BA)', 'Post-Graduate / Doctorate', 'Diploma / ITI'
  ];

  const categoriesList = ['General', 'OBC', 'SC', 'ST', 'EWS'];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Calculate eligibility
      setUserProfile(wizardData);
      setIsCalculated(true);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Filter schemes matching wizard values
  const matchedSchemes = SCHEMES_DATABASE.filter(s => {
    // State check
    if (s.state !== 'India' && s.state.toLowerCase() !== wizardData.state.toLowerCase()) {
      return false;
    }
    // Income check
    if (s.incomeLimitValue && wizardData.familyIncome > s.incomeLimitValue) {
      return false;
    }
    return true;
  });

  const recommendedScheme = matchedSchemes.length > 0 ? matchedSchemes[0] : null;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Page Title */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Guided Citizen Eligibility Engine
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          Find Eligible Government Schemes in 3 Steps
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-xl mx-auto">
          Answer a few quick questions to receive instant, personalized scheme recommendations tailored to your state, income, and background.
        </p>
      </div>

      {!isCalculated ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-3xl mx-auto">
          
          {/* Step Progress Bar */}
          <div className="bg-slate-900 text-white p-6">
            <div className="flex items-center justify-between text-xs font-bold mb-3">
              <span className="text-emerald-400">STEP {step} OF 3</span>
              <span className="text-slate-400">
                {step === 1 && '1. Domicile & Demographics'}
                {step === 2 && '2. Occupation & Education'}
                {step === 3 && '3. Family Income & Category'}
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Step 1: Domicile & Demographics */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-base font-bold text-slate-800 border-b pb-2">
                  1. Domicile & Basic Info
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    State / Domicile
                  </label>
                  <select
                    value={wizardData.state}
                    onChange={(e) => setWizardData({ ...wizardData, state: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  >
                    {statesList.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={wizardData.age}
                      onChange={(e) => setWizardData({ ...wizardData, age: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Gender
                    </label>
                    <select
                      value={wizardData.gender}
                      onChange={(e) => setWizardData({ ...wizardData, gender: e.target.value as any })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Transgender">Transgender</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    District / City / Village
                  </label>
                  <datalist id="wizard-districts-list">
                    {getDistrictsForState(wizardData.state).map((dst) => (
                      <option key={dst} value={dst} />
                    ))}
                  </datalist>
                  <input
                    type="text"
                    list="wizard-districts-list"
                    value={wizardData.district}
                    onChange={(e) => setWizardData({ ...wizardData, district: e.target.value })}
                    placeholder="Type or select District e.g. Mysuru, Pune, Noida..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  />
                  {wizardData.state && wizardData.state !== 'India (All India)' && (
                    <p className="text-[10px] text-slate-500 mt-1">
                      Auto-suggesting {getDistrictsForState(wizardData.state).length} districts for {wizardData.state}. You can also type any custom city/town.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Occupation & Education */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-base font-bold text-slate-800 border-b pb-2">
                  2. Occupation & Education Profile
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Current Occupation
                  </label>
                  <select
                    value={wizardData.occupation}
                    onChange={(e) => setWizardData({ ...wizardData, occupation: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  >
                    {occupationsList.map(occ => (
                      <option key={occ} value={occ}>{occ}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Highest Education Attained
                  </label>
                  <select
                    value={wizardData.education}
                    onChange={(e) => setWizardData({ ...wizardData, education: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  >
                    {educationList.map(edu => (
                      <option key={edu} value={edu}>{edu}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Income & Category */}
            {step === 3 && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-base font-bold text-slate-800 border-b pb-2">
                  3. Income & Special Reservation
                </h3>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700 uppercase">
                      Annual Family Income (INR)
                    </label>
                    <span className="text-sm font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                      ₹ {wizardData.familyIncome.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="30000"
                    max="1000000"
                    step="10000"
                    value={wizardData.familyIncome}
                    onChange={(e) => setWizardData({ ...wizardData, familyIncome: Number(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1">
                    <span>₹ 30,000</span>
                    <span>₹ 2.5 Lakh</span>
                    <span>₹ 5.0 Lakh</span>
                    <span>₹ 10 Lakh+</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Caste Category / Social Group
                  </label>
                  <select
                    value={wizardData.category}
                    onChange={(e) => setWizardData({ ...wizardData, category: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Person with Disability (Divyangjan)?</span>
                    <span className="text-[11px] text-slate-500">Qualifies for special assistive grants & higher quotas</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={wizardData.disability}
                    onChange={(e) => setWizardData({ ...wizardData, disability: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded-sm focus:ring-blue-500 accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={handlePrev}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs flex items-center space-x-1.5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : <div />}

              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition-colors"
              >
                <span>{step === 3 ? 'Calculate Eligible Schemes' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* Results View */
        <div className="space-y-6 animate-in fade-in">
          
          {/* Summary Box */}
          <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                AI Eligibility Match Complete
              </span>
              <h2 className="text-2xl font-black mt-1">
                Found {matchedSchemes.length} Matching Schemes for {wizardData.fullName}
              </h2>
              <p className="text-xs text-blue-100/80 mt-1">
                Based on: State ({wizardData.state}), Income (₹{wizardData.familyIncome.toLocaleString('en-IN')}), Category ({wizardData.category}), Occupation ({wizardData.occupation})
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsCalculated(false)}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 backdrop-blur-xs transition-colors"
              >
                Edit Answers
              </button>
              <button
                onClick={() => {
                  onAskAIWithContext(`Based on my profile (${wizardData.state}, ${wizardData.occupation}, Income ₹${wizardData.familyIncome}), summarize top 3 scheme benefits and deadlines.`);
                  setActiveTab('ai-chat');
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md transition-colors"
              >
                <Bot className="w-4 h-4 text-emerald-200" />
                <span>Explain in AI Chat</span>
              </button>
            </div>
          </div>

          {/* Top Recommendation Highlight Card */}
          {recommendedScheme && (
            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[11px] font-bold px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider flex items-center space-x-1">
                <Award className="w-3.5 h-3.5" />
                <span>Highest Eligibility Recommendation</span>
              </div>

              <div className="pr-20">
                <span className="bg-emerald-200 text-emerald-900 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                  {recommendedScheme.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  🏆 {recommendedScheme.schemeName}
                </h3>
                <p className="text-xs text-slate-700 mt-1">
                  {recommendedScheme.description}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white p-3 rounded-xl border border-emerald-200">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Highest Benefit</span>
                    <strong className="text-emerald-700">{recommendedScheme.benefitAmount}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Income Threshold</span>
                    <strong className="text-slate-800">{recommendedScheme.incomeLimit}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Deadline</span>
                    <strong className="text-amber-700">{recommendedScheme.deadline}</strong>
                  </div>
                </div>

                <div className="mt-4 flex items-center space-x-3">
                  <button
                    onClick={() => onOpenSchemeDetails(recommendedScheme)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-xs transition-colors"
                  >
                    <span>View Scheme Details & Apply</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* List of Other Matching Schemes */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <span>All Eligible Schemes ({matchedSchemes.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedSchemes.map((scheme) => (
                <div 
                  key={scheme.schemeId}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-sm">
                        {scheme.category}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {scheme.state}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-base">
                      {scheme.schemeName}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {scheme.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-700">
                      {scheme.benefitAmount}
                    </span>
                    <button
                      onClick={() => onOpenSchemeDetails(scheme)}
                      className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
