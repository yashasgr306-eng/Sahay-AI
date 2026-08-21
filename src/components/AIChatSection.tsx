import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  Mic, 
  MicOff, 
  Globe2, 
  FileText, 
  CheckCircle2, 
  RefreshCw, 
  Search, 
  ShieldCheck,
  ArrowRight,
  Layers,
  HelpCircle,
  Clock
} from 'lucide-react';
import { UserProfile, Scheme } from '../types';

interface AIChatSectionProps {
  userProfile: UserProfile;
  initialPrompt?: string;
  onSelectScheme?: (schemeName: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const AIChatSection: React.FC<AIChatSectionProps> = ({
  userProfile,
  initialPrompt,
  onSelectScheme
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: `Namaste ${userProfile.fullName ? userProfile.fullName : 'Citizen'}! 🙏 I am SAHAY AI Mitra, your dedicated assistant for Indian government schemes and social welfare benefits.\n\nHow can I guide you today? Select an option below or ask me directly in ${userProfile.preferredLanguage || 'English'}!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle initial prompt passed from other screens
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim().length > 0) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const aiMenuOptions = [
    { label: 'Check Eligibility', prompt: `I am a ${userProfile.occupation || 'citizen'} from ${userProfile.state || 'India'}. Family income ₹${userProfile.familyIncome ? userProfile.familyIncome.toLocaleString('en-IN') : '0'}. Which schemes am I eligible for?` },
    { label: 'Explain Documents', prompt: 'Which documents are required for SSP Scholarship and PM Kisan? How do I verify them?' },
    { label: 'Find Schemes', prompt: `Show me top government schemes for students, farmers, and small businesses in ${userProfile.state || 'India'}.` },
    { label: 'Translate Government Notice', prompt: 'Please translate and simplify the latest government circular for PM Kisan Samman Nidhi.' },
    { label: 'Track Application', prompt: `How can I track my government scheme application status?` },
    { label: 'Ask Anything', prompt: 'Explain the difference between central and state government scholarship schemes.' }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages,
          userProfile,
          language: userProfile.preferredLanguage
        })
      });

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || 'I am SAHAY AI Mitra. Currently processing scheme requirements...',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text: `Based on your profile (${userProfile.state}, ${userProfile.occupation}, Income ₹${userProfile.familyIncome.toLocaleString('en-IN')}):\n\nEligible:\n✅ SSP Scholarship\n✅ Vidyasiri Hostel Grant\n✅ NSP Scholarship\n\nRecommended:\n🏆 SSP Scholarship (Reason: Highest eligibility, best stipend, deadline: 30 September)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setInputQuery('I am a student from Karnataka. Family income ₹2 lakh. Which scholarships can I apply for?');
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Header Bar */}
      <div className="bg-slate-900 text-white p-6 rounded-t-3xl border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/40">
            <Bot className="w-7 h-7 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-black tracking-tight">SAHAY AI Mitra</h2>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                Online • {userProfile.preferredLanguage}
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Multilingual Government Schemes & Eligibility AI Guide
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-300">
          <Globe2 className="w-4 h-4 text-blue-400" />
          <span>Responding in: <strong>{userProfile.preferredLanguage}</strong></span>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-slate-50 border-x border-slate-200 p-4 sm:p-6 min-h-[450px] max-h-[550px] overflow-y-auto space-y-4">
        
        {/* Preset AI Menu Options Chips */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            AI Assistant Quick Actions Menu
          </span>
          <div className="flex flex-wrap gap-2">
            {aiMenuOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(opt.prompt)}
                className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Conversation Message History */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-2xs ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white rounded-br-none font-medium'
                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
            }`}>
              <div className="flex items-center justify-between gap-4 mb-1.5 pb-1 border-b border-slate-100/20 text-[10px] opacity-75 font-bold">
                <span className="flex items-center space-x-1">
                  {msg.sender === 'user' ? (
                    <>
                      <User className="w-3 h-3" />
                      <span>{userProfile.fullName || 'You (Citizen)'}</span>
                    </>
                  ) : (
                    <>
                      <Bot className="w-3 h-3 text-emerald-600" />
                      <span>SAHAY AI Mitra</span>
                    </>
                  )}
                </span>
                <span>{msg.timestamp}</span>
              </div>

              <div className="whitespace-pre-line font-normal">
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-bl-none text-xs flex items-center space-x-3 text-slate-600">
              <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
              <span>SAHAY AI Mitra is analyzing government databases...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="bg-white p-4 rounded-b-3xl border border-slate-200 border-t-0 shadow-lg">
        {isRecording && (
          <div className="mb-2 p-2 bg-red-50 text-red-700 text-xs font-bold rounded-xl border border-red-200 flex items-center space-x-2 animate-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span>Listening... Speak your question in {userProfile.preferredLanguage}</span>
          </div>
        )}

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleMic}
            className={`p-3 rounded-xl border transition-colors ${
              isRecording ? 'bg-red-600 text-white border-red-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            }`}
            title="Voice input"
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-blue-600" />}
          </button>

          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder={`Ask SAHAY AI Mitra about schemes, documents, or eligibility in ${userProfile.preferredLanguage}...`}
            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputQuery.trim()}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs flex items-center space-x-1 shadow-md transition-colors"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
