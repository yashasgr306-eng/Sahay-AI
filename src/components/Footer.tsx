import React from 'react';
import { Building2, Heart, ShieldCheck, PhoneCall, Bot } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                स
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black text-white">SAHAY</span>
                <span className="text-xs bg-emerald-500 text-slate-900 font-extrabold px-1.5 py-0.5 rounded-xs">
                  AI
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering Indian citizens to discover, verify documents for, and apply for government schemes through AI-guided assistance.
            </p>
            <div className="pt-2 text-[11px] text-slate-500 font-medium">
              © {new Date().getFullYear()} SAHAY AI Social Citizen Services Platform.
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-2 text-xs">
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Services & Tools
            </h3>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => setActiveTab('schemes')} className="hover:text-emerald-400 transition-colors">
                  Government Schemes Database
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('eligibility')} className="hover:text-emerald-400 transition-colors">
                  Eligibility Checker
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-chat')} className="hover:text-emerald-400 transition-colors">
                  AI Assistant (Sahay Mitra)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('upload-docs')} className="hover:text-emerald-400 transition-colors">
                  OCR Document Verification
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('smart-checklist')} className="hover:text-emerald-400 transition-colors">
                  Smart Document Checklist
                </button>
              </li>
            </ul>
          </div>

          {/* Business & Support Links */}
          <div className="space-y-2 text-xs">
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Company & Help
            </h3>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-emerald-400 transition-colors">
                  About SAHAY AI
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-emerald-400 transition-colors">
                  Help Center & Grievance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-emerald-400 transition-colors">
                  Feedback & Citizen Voice
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-emerald-400 transition-colors">
                  Business & CSR Model
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-emerald-400 transition-colors">
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
            </ul>
          </div>

          {/* Governance & Privacy */}
          <div className="space-y-2 text-xs">
            <h3 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Legal & Privacy
            </h3>
            <ul className="space-y-1.5 text-slate-400">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Aadhaar Data Protection</li>
              <li className="hover:text-white cursor-pointer">Accessibility Standards</li>
            </ul>
            <div className="pt-2 text-[11px] text-emerald-400 font-semibold">
              🔒 Encrypted • UIDAI & MeitY Guidelines
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
