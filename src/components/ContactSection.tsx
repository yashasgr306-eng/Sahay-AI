import React, { useState } from 'react';
import { Mail, PhoneCall, MapPin, Send, CheckCircle2, MessageSquare, HelpCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-10">
      
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
          Citizen Helpdesk & Feedback Portal
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Contact & Grievance Support
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          Have a question regarding scheme applications or technical assistance? Get in touch with our SAHAY AI support team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3 text-xs">
            <PhoneCall className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 text-sm">Toll-Free Helpline</p>
              <p className="text-slate-600 font-semibold mt-0.5">1800-SAHAY-AI (1800-72429-24)</p>
              <p className="text-[10px] text-slate-400 mt-1">Mon - Sat: 8:00 AM - 8:00 PM</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3 text-xs">
            <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 text-sm">Citizen Support Email</p>
              <p className="text-slate-600 font-semibold mt-0.5">support@sahay.ai.gov.in</p>
              <p className="text-[10px] text-slate-400 mt-1">24/7 Email Response</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex items-start space-x-3 text-xs">
            <MessageSquare className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 text-sm">WhatsApp Sahay Bot</p>
              <p className="text-slate-600 font-semibold mt-0.5">+91 91122 33445</p>
              <p className="text-[10px] text-slate-400 mt-1">Instant Chat in 6 Languages</p>
            </div>
          </div>
        </div>

        {/* Feedback / Inquiry Form */}
        <div className="md:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Send Us Your Feedback or Inquiry
          </h2>

          {submitted && (
            <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-2xl text-xs font-bold flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Thank you! Your feedback has been received. Ticket ID: TKT-2026-901</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block uppercase mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Rahul Kumar"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block uppercase mb-1">Mobile / Phone</label>
                <input
                  required
                  type="text"
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block uppercase mb-1">Subject / Inquiry Category</label>
              <select className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden">
                <option>Scheme Eligibility Query</option>
                <option>Document Verification / OCR Issue</option>
                <option>Application Tracking Support</option>
                <option>Government / NGO Partnership Inquiry</option>
                <option>General Feedback</option>
              </select>
            </div>

            <div>
              <label className="block uppercase mb-1">Your Message</label>
              <textarea
                required
                rows={4}
                placeholder="Write your feedback or description here..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Submit Inquiry</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
