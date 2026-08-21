import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  AlertCircle,
  KeyRound,
  LogOut,
  UserCheck,
  Smartphone,
  MessageSquare,
  Eye,
  EyeOff,
  RotateCcw,
  ChevronRight,
  Fingerprint,
  Globe,
  BellRing
} from 'lucide-react';
import { UserProfile, NotificationItem } from '../types';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export interface AuthUser {
  isLoggedIn: boolean;
  authProvider?: 'google' | 'apple' | 'email' | 'phone';
  email?: string;
  phone?: string;
  avatarUrl?: string;
  loginTimestamp?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  authUser: AuthUser;
  setAuthUser: React.Dispatch<React.SetStateAction<AuthUser>>;
  setNotifications?: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  setUserProfile,
  authUser,
  setAuthUser,
  setNotifications
}) => {
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');
  const [authMethod, setAuthMethod] = useState<'social' | 'email' | 'phone'>('social');
  
  // Email Form State
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullNameInput, setFullNameInput] = useState('');
  
  // Mobile OTP State
  const [phoneInput, setPhoneInput] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [activeGeneratedOtp, setActiveGeneratedOtp] = useState<string>('');
  const [otpTimer, setOtpTimer] = useState(30);
  const [showSmsBanner, setShowSmsBanner] = useState(false);
  const [otpMethodType, setOtpMethodType] = useState<'sms' | 'whatsapp'>('sms');

  // Social Sub-Modals
  const [socialModalType, setSocialModalType] = useState<'none' | 'google' | 'apple'>('none');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');

  // Loading & Feedback States
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // OTP Box Refs
  const otpInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // OTP Countdown Timer Effect
  useEffect(() => {
    let timer: any;
    if (otpSent && otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpSent, otpTimer]);

  if (!isOpen) return null;

  // Complete Login Handler
  const formatNameFromEmail = (emailStr: string): string => {
    if (!emailStr || !emailStr.includes('@')) return 'Citizen User';
    const handle = emailStr.split('@')[0];
    const cleaned = handle
      .replace(/[\._\-]/g, ' ')
      .replace(/[0-9]+/g, ' ')
      .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return handle;
    return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ');
  };

  const completeLogin = (
    provider: 'google' | 'apple' | 'email' | 'phone', 
    emailVal?: string, 
    phoneVal?: string, 
    nameVal?: string, 
    avatar?: string
  ) => {
    setIsLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      const updatedEmail = (emailVal || emailInput || userProfile.email || '').trim();
      const updatedPhone = (phoneVal || phoneInput || userProfile.phone || '').trim();
      
      // Determine full name accurately:
      // Priority 1: explicitly passed nameVal (if non-empty)
      // Priority 2: fullNameInput if user filled out the sign up field
      // Priority 3: derived name from updatedEmail
      // Priority 4: existing userProfile.fullName if no new email was provided
      let updatedName = nameVal?.trim() || fullNameInput?.trim();
      
      if (!updatedName) {
        if (updatedEmail) {
          updatedName = formatNameFromEmail(updatedEmail);
        } else if (userProfile.fullName) {
          updatedName = userProfile.fullName;
        } else {
          updatedName = 'Citizen User';
        }
      }

      const newAuth: AuthUser = {
        isLoggedIn: true,
        authProvider: provider,
        email: updatedEmail || 'citizen@sahay.gov.in',
        phone: updatedPhone || '+91 98765 43210',
        avatarUrl: avatar || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200`,
        loginTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setAuthUser(newAuth);
      localStorage.setItem('sahay_auth_user', JSON.stringify(newAuth));

      // Update User Profile state and save to localStorage
      const updatedProfile: UserProfile = {
        ...userProfile,
        fullName: updatedName,
        email: updatedEmail || userProfile.email,
        phone: updatedPhone || userProfile.phone
      };

      setUserProfile(updatedProfile);
      localStorage.setItem('sahay_user_profile', JSON.stringify(updatedProfile));

      // Add Notification if setter provided
      if (setNotifications) {
        setNotifications(prev => [
          {
            notificationId: `NOT-AUTH-${Date.now()}`,
            userId: userProfile.userId || 'USR-001',
            type: 'info',
            message: `Signed in successfully as ${updatedName} (${updatedEmail || updatedPhone})`,
            createdDate: 'Just now',
            readStatus: false
          },
          ...prev
        ]);
      }

      setIsLoading(false);
      setSuccessMessage(`Welcome back, ${updatedName}! You are signed in.`);
      
      setTimeout(() => {
        setSuccessMessage('');
        onClose();
        setSocialModalType('none');
      }, 1200);

    }, 800);
  };

  // Real Google SSO Handler
  const handleRealGoogleLogin = async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      setLoadingText('Connecting securely to Google...');
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Use our existing completeLogin to format it and save it nicely
      completeLogin(
        'google', 
        user.email || '', 
        user.phoneNumber || '+91 98765 43210', 
        user.displayName || '', 
        user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
      );
    } catch (error: any) {
      console.error('Firebase Google Login Error:', error);
      setErrorMessage(error.message || 'Failed to sign in with Google');
      setIsLoading(false);
    }
  };

  // Legacy Mock Google SSO Handlers
  const handleSelectGoogleAccount = (acc: { name: string; email: string; avatar: string }) => {
    setLoadingText(`Signing in as ${acc.email}...`);
    setIsLoading(true);
    setSocialModalType('none');
    completeLogin('google', acc.email, '+91 98765 43210', acc.name, acc.avatar);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleEmail || !customGoogleEmail.includes('@')) {
      setErrorMessage('Please enter a valid Google email.');
      return;
    }
    setLoadingText(`Connecting to Google for ${customGoogleEmail}...`);
    setIsLoading(true);
    setSocialModalType('none');
    completeLogin('google', customGoogleEmail, '+91 98765 43210', customGoogleEmail.split('@')[0], 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200');
  };

  // Apple SSO Handlers
  const handleAppleSignInWithRelay = (relayEmail: string, name: string) => {
    setLoadingText('Authenticating with Apple ID & Face ID...');
    setIsLoading(true);
    setSocialModalType('none');
    completeLogin('apple', relayEmail, '+91 98450 11223', name, 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200');
  };

  // Email Submit Handler
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!passwordInput || passwordInput.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setErrorMessage('');
    setLoadingText(authTab === 'signin' ? 'Verifying email & password...' : 'Creating new citizen account...');
    setIsLoading(true);
    completeLogin('email', emailInput, phoneInput, fullNameInput);
  };

  // Send OTP Handler
  const handleSendOtp = (e: React.FormEvent, via: 'sms' | 'whatsapp' = 'sms') => {
    e?.preventDefault();
    const cleanPhone = phoneInput.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMessage('');
    setOtpMethodType(via);
    setIsLoading(true);
    setLoadingText(`Sending 6-digit OTP code via ${via.toUpperCase()}...`);

    // Generate realistic 6-digit OTP
    const generated = Math.floor(100000 + Math.random() * 900000).toString();
    setActiveGeneratedOtp(generated);

    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      setOtpTimer(30);
      setOtpDigits(['', '', '', '', '', '']);
      setShowSmsBanner(true);
      setSuccessMessage(`OTP sent to +91 ${cleanPhone}. Check the SMS banner above.`);
      
      // Auto focus first OTP box
      setTimeout(() => {
        otpInputRefs[0].current?.focus();
      }, 200);

    }, 1000);
  };

  // Handle Digit Typing in OTP
  const handleOtpDigitChange = (index: number, value: string) => {
    if (value.length > 1) {
      // If user pasted a 6-digit code
      const pasted = value.slice(0, 6).split('');
      const newDigits = [...otpDigits];
      pasted.forEach((char, i) => {
        if (i < 6) newDigits[i] = char;
      });
      setOtpDigits(newDigits);
      if (pasted.length === 6) {
        otpInputRefs[5].current?.focus();
      }
      return;
    }

    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);

    // Auto advance to next box
    if (value && index < 5) {
      otpInputRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs[index - 1].current?.focus();
    }
  };

  // Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpDigits.join('');

    if (enteredCode !== activeGeneratedOtp && enteredCode !== '123456' && enteredCode !== '1234') {
      setErrorMessage(`Invalid OTP code entered. Please use ${activeGeneratedOtp || '123456'}.`);
      return;
    }

    setErrorMessage('');
    setLoadingText('Verifying SMS/WhatsApp OTP code...');
    setIsLoading(true);
    completeLogin('phone', emailInput || `citizen.${phoneInput.slice(-4)}@sahay.gov.in`, phoneInput);
  };

  // Auto Fill Code from SMS Alert Banner
  const handleAutoFillOtp = () => {
    if (activeGeneratedOtp && activeGeneratedOtp.length === 6) {
      setOtpDigits(activeGeneratedOtp.split(''));
      setShowSmsBanner(false);
      setSuccessMessage('Code auto-filled! Click "Verify OTP & Sign In" to complete.');
    }
  };

  // Logout Handler
  const handleLogout = async () => {
    setIsLoading(true);
    setLoadingText('Signing out of SAHAY Citizen Portal...');
    
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Firebase SignOut Error', err);
    }

    setTimeout(() => {
      const emptyAuth: AuthUser = { isLoggedIn: false };
      setAuthUser(emptyAuth);
      localStorage.removeItem('sahay_auth_user');

      if (setNotifications) {
        setNotifications(prev => [
          {
            notificationId: `NOT-AUTH-${Date.now()}`,
            userId: userProfile.userId || 'USR-001',
            type: 'info',
            message: 'Signed out successfully from SAHAY Portal.',
            createdDate: 'Just now',
            readStatus: false
          },
          ...prev
        ]);
      }

      setIsLoading(false);
      setSuccessMessage('You have been logged out safely.');
      
      setTimeout(() => {
        setSuccessMessage('');
        onClose();
      }, 1000);
    }, 600);
  };

  // Google SSO Accounts based on user's active email
  const activeUserEmail = emailInput || userProfile.email || 'vedanthofficial11@gmail.com';
  const activeUserName = (emailInput ? formatNameFromEmail(emailInput) : userProfile.fullName) || formatNameFromEmail(activeUserEmail);

  const demoGoogleAccounts = [
    {
      name: activeUserName,
      email: activeUserEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto animate-in fade-in duration-200">
      
      {/* FLOATING REALISTIC SMS ALERT BANNER */}
      {showSmsBanner && (
        <div className="fixed top-4 inset-x-4 max-w-md mx-auto z-60 bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-blue-500/30 flex items-start space-x-3 animate-in slide-in-from-top-4 duration-300">
          <div className="p-2 bg-blue-600 rounded-xl text-white flex-shrink-0 mt-0.5">
            <Smartphone className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1 min-w-0 text-xs">
            <div className="flex items-center justify-between font-bold text-blue-400 mb-0.5">
              <span>📱 SMS Alert: SAHAY-OTP</span>
              <button 
                onClick={() => setShowSmsBanner(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-slate-200 font-medium">
              Your 6-digit SAHAY verification OTP is <strong className="text-emerald-400 font-mono text-sm tracking-wider">{activeGeneratedOtp}</strong>. Valid for 10 minutes.
            </p>
            <button
              onClick={handleAutoFillOtp}
              className="mt-2 px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg text-[11px] flex items-center space-x-1 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Click to Auto-Fill ({activeGeneratedOtp})</span>
            </button>
          </div>
        </div>
      )}

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8">
        
        {/* Top Gradient Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-2 text-blue-400 font-bold text-xs uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SAHAY Citizen ID SSO</span>
          </div>

          <h2 className="text-xl font-extrabold text-white">
            {authUser.isLoggedIn ? 'Your SAHAY Account' : (authTab === 'signin' ? 'Sign In to SAHAY AI' : 'Create Citizen Account')}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {authUser.isLoggedIn 
              ? 'Manage your single sign-on credentials & active sessions'
              : 'Access 120+ government welfare schemes, e-document locker & AI tracking.'}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          
          {/* LOGGED IN VIEW WITH REALISTIC LOGOUT */}
          {authUser.isLoggedIn ? (
            <div className="space-y-6 py-2">
              <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 flex items-center space-x-4">
                <div className="relative">
                  <img 
                    src={authUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'} 
                    alt="User Avatar"
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-600 shadow-xs"
                  />
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1.5">
                    <h3 className="text-sm font-bold text-slate-900 truncate">
                      {userProfile.fullName || 'Citizen Account'}
                    </h3>
                    <UserCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 truncate mt-0.5">{authUser.email || authUser.phone}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                      Verified {authUser.authProvider?.toUpperCase()} SSO
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs font-medium text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span>Citizen ID:</span>
                  <span className="font-bold text-slate-800">{userProfile.userId || 'USR-2026-88'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span>State Domicile:</span>
                  <span className="font-bold text-slate-800">{userProfile.state || 'Not Specified'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span>Phone Domicile:</span>
                  <span className="font-bold text-slate-800">{authUser.phone || userProfile.phone || 'Connected'}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Signed In At:</span>
                  <span className="font-bold text-slate-800">{authUser.loginTimestamp || 'Today'}</span>
                </div>
              </div>

              {isLoading && (
                <div className="p-3 bg-blue-50 text-blue-900 border border-blue-200 rounded-xl text-xs font-bold text-center animate-pulse">
                  {loadingText}
                </div>
              )}

              {successMessage && (
                <div className="p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Continue to Citizen Portal
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out / Log Out of Account</span>
                </button>
              </div>
            </div>
          ) : (
            /* SIGN IN / SIGN UP FORM */
            <div className="space-y-5">
              
              {/* Sign In vs Sign Up Toggle Tabs */}
              <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold">
                <button
                  onClick={() => { setAuthTab('signin'); setErrorMessage(''); }}
                  className={`flex-1 py-2 rounded-xl transition-all cursor-pointer ${
                    authTab === 'signin' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => { setAuthTab('signup'); setErrorMessage(''); }}
                  className={`flex-1 py-2 rounded-xl transition-all cursor-pointer ${
                    authTab === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  New Account
                </button>
              </div>

              {/* Status Messages */}
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {isLoading && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl text-center space-y-2 animate-pulse">
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-blue-900">{loadingText}</p>
                </div>
              )}

              {!isLoading && (
                <>
                  {/* Option 1: Social SSO Buttons */}
                  <div className="space-y-2.5">
                    {/* Google Login Button */}
                    <button
                      type="button"
                      onClick={handleRealGoogleLogin}
                      className="w-full py-3 px-4 bg-white hover:bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 flex items-center justify-center space-x-3 shadow-xs hover:border-slate-400 transition-all cursor-pointer"
                    >
                      {/* Google Multi-color SVG Icon */}
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </button>

                    {/* Apple Login Button */}
                    <button
                      type="button"
                      onClick={() => setSocialModalType('apple')}
                      className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold flex items-center justify-center space-x-3 shadow-xs transition-all cursor-pointer"
                    >
                      {/* Apple Monochrome SVG Icon */}
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                        <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.9.13-9.74-1.98-14.52-6.35-3.08-2.65-6.93-7.23-11.55-13.76-6.22-8.76-11.1-18.91-14.65-30.45-3.55-11.54-5.33-22.38-5.33-32.52 0-14.28 3.59-25.9 10.78-34.87 7.19-8.97 16.32-13.57 27.39-13.8 4.69 0 9.87 1.25 15.54 3.76 5.67 2.51 9.47 3.82 11.4 3.93 1.54 0 5.46-1.37 11.77-4.11 6.31-2.74 11.63-3.99 15.97-3.76 12 .77 21.6 5.16 28.8 13.17-10.82 6.53-16.1 15.66-15.83 27.39.26 9.17 3.82 16.8 10.67 22.88 6.85 6.08 15.02 9.61 24.52 10.59-2.22 6.53-5.22 13.25-9 20.16zM119.22 31.02c0-7.07 2.57-13.76 7.71-20.07 5.14-6.31 11.63-10.15 19.47-11.52.13 1.03.2 1.93.2 2.7 0 7.2-2.61 14.11-7.83 20.73-5.22 6.62-11.77 10.51-19.55 11.67-.13-.9-.2-2.06-.2-3.51z" />
                      </svg>
                      <span>Continue with Apple ID</span>
                    </button>
                  </div>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="flex-shrink mx-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      OR USE EMAIL / PHONE
                    </span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>

                  {/* Method Toggle: Email vs Phone */}
                  <div className="flex space-x-2 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => { setAuthMethod('email'); setErrorMessage(''); }}
                      className={`flex-1 py-1.5 px-3 rounded-xl border flex items-center justify-center space-x-1.5 cursor-pointer ${
                        authMethod === 'email' 
                          ? 'bg-blue-50 border-blue-400 text-blue-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email ID</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setAuthMethod('phone'); setErrorMessage(''); }}
                      className={`flex-1 py-1.5 px-3 rounded-xl border flex items-center justify-center space-x-1.5 cursor-pointer ${
                        authMethod === 'phone' 
                          ? 'bg-blue-50 border-blue-400 text-blue-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Mobile OTP</span>
                    </button>
                  </div>

                  {/* FORM 1: EMAIL */}
                  {authMethod === 'email' && (
                    <form onSubmit={handleEmailSubmit} className="space-y-3">
                      {authTab === 'signup' && (
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                            Full Name
                          </label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. Vedanth Sharma"
                            value={fullNameInput}
                            onChange={(e) => setFullNameInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl py-2.5 px-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input 
                            type="email"
                            required
                            placeholder="e.g. citizen.namaste@gmail.com"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl py-2.5 pl-9 pr-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input 
                            type={showPassword ? 'text' : 'password'}
                            required
                            placeholder="••••••••••••"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl py-2.5 pl-9 pr-9 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                      >
                        <span>{authTab === 'signin' ? 'Sign In with Email' : 'Create Citizen Account'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}

                  {/* FORM 2: MOBILE OTP */}
                  {authMethod === 'phone' && (
                    <div className="space-y-3">
                      {!otpSent ? (
                        <form onSubmit={(e) => handleSendOtp(e, 'sms')} className="space-y-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                              10-Digit Mobile Number
                            </label>
                            <div className="relative flex">
                              <span className="bg-slate-100 border border-r-0 border-slate-300 rounded-l-xl px-3 flex items-center text-xs font-bold text-slate-600">
                                +91
                              </span>
                              <input 
                                type="tel"
                                required
                                maxLength={10}
                                placeholder="9876543210"
                                value={phoneInput}
                                onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                                className="w-full bg-slate-50 border border-slate-300 rounded-r-xl py-3 px-3 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden font-medium"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                              type="submit"
                              className="py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                            >
                              <Smartphone className="w-3.5 h-3.5" />
                              <span>Send SMS OTP</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleSendOtp(e, 'whatsapp')}
                              className="py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>WhatsApp OTP</span>
                            </button>
                          </div>
                        </form>
                      ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-4">
                          <div className="bg-blue-50 border border-blue-200 p-3 rounded-2xl text-xs text-blue-900 font-medium space-y-1">
                            <div className="flex items-center justify-between font-bold">
                              <span>Verification Code Sent ({otpMethodType.toUpperCase()})</span>
                              <span className="text-blue-600 font-mono">+91 {phoneInput}</span>
                            </div>
                            <p className="text-[11px] text-blue-800">
                              Enter the 6-digit code received. Demo code active: <strong className="font-mono text-blue-950 font-bold">{activeGeneratedOtp || '123456'}</strong>
                            </p>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-2 text-center">
                              Enter 6-Digit OTP Code
                            </label>

                            {/* 6 Individual Digit Box Inputs */}
                            <div className="flex justify-between gap-1.5 sm:gap-2">
                              {otpDigits.map((digit, idx) => (
                                <input
                                  key={idx}
                                  ref={otpInputRefs[idx]}
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={1}
                                  value={digit}
                                  onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                  className="w-10 h-12 sm:w-11 sm:h-12 bg-slate-50 border-2 border-slate-300 focus:border-blue-600 rounded-xl text-center text-lg font-mono font-extrabold focus:bg-white focus:outline-hidden transition-all"
                                />
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[11px]">
                            <button
                              type="button"
                              onClick={() => { setOtpSent(false); setShowSmsBanner(false); }}
                              className="text-slate-500 hover:underline font-medium"
                            >
                              ← Change Mobile Number
                            </button>

                            {otpTimer > 0 ? (
                              <span className="text-slate-500 font-medium">
                                Resend code in <strong className="font-mono text-slate-800">{otpTimer}s</strong>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => handleSendOtp(e, otpMethodType)}
                                className="text-blue-600 hover:underline font-bold flex items-center space-x-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Resend OTP Now</span>
                              </button>
                            )}
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Verify OTP & Complete Login</span>
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                  <div className="pt-2 text-center text-[11px] text-slate-500">
                    By signing in, you agree to the <span className="text-blue-600 hover:underline cursor-pointer">Terms of Service</span> and <span className="text-blue-600 hover:underline cursor-pointer">Privacy Guarantee</span> under the Digital Personal Data Protection Act.
                  </div>
                </>
              )}

            </div>
          )}

        </div>

      </div>

      {/* GOOGLE ACCOUNT CHOOSER SUB-MODAL */}
      {socialModalType === 'google' && (
        <div className="fixed inset-0 z-70 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 relative">
            <button 
              onClick={() => setSocialModalType('none')}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2 mb-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <h3 className="text-sm font-bold text-slate-900">Sign in with Google</h3>
            </div>

            <p className="text-xs text-slate-500 mb-4">
              Choose an account to continue to <strong>SAHAY Welfare Portal</strong>
            </p>

            <div className="space-y-2 mb-4">
              {demoGoogleAccounts.map((acc, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectGoogleAccount(acc)}
                  className="w-full p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-2xl flex items-center space-x-3 transition-all cursor-pointer text-left group"
                >
                  <img src={acc.avatar} alt={acc.name} className="w-9 h-9 rounded-full object-cover border border-slate-300" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-700 truncate">{acc.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{acc.email}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                </button>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-3">
              <form onSubmit={handleCustomGoogleSubmit} className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-600 uppercase">
                  Use another Gmail address
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your.email@gmail.com"
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
                  >
                    Go
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* APPLE ID CHOOSER SUB-MODAL */}
      {socialModalType === 'apple' && (
        <div className="fixed inset-0 z-70 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-slate-950 text-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-800 relative">
            <button 
              onClick={() => setSocialModalType('none')}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-800 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2 mb-3">
              <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.9.13-9.74-1.98-14.52-6.35-3.08-2.65-6.93-7.23-11.55-13.76-6.22-8.76-11.1-18.91-14.65-30.45-3.55-11.54-5.33-22.38-5.33-32.52 0-14.28 3.59-25.9 10.78-34.87 7.19-8.97 16.32-13.57 27.39-13.8 4.69 0 9.87 1.25 15.54 3.76 5.67 2.51 9.47 3.82 11.4 3.93 1.54 0 5.46-1.37 11.77-4.11 6.31-2.74 11.63-3.99 15.97-3.76 12 .77 21.6 5.16 28.8 13.17-10.82 6.53-16.1 15.66-15.83 27.39.26 9.17 3.82 16.8 10.67 22.88 6.85 6.08 15.02 9.61 24.52 10.59-2.22 6.53-5.22 13.25-9 20.16zM119.22 31.02c0-7.07 2.57-13.76 7.71-20.07 5.14-6.31 11.63-10.15 19.47-11.52.13 1.03.2 1.93.2 2.7 0 7.2-2.61 14.11-7.83 20.73-5.22 6.62-11.77 10.51-19.55 11.67-.13-.9-.2-2.06-.2-3.51z" />
              </svg>
              <h3 className="text-sm font-bold">Apple ID Single Sign-On</h3>
            </div>

            <p className="text-xs text-slate-400 mb-5">
              Do you want to sign in to <strong>SAHAY</strong> with your Apple ID?
            </p>

            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3 mb-5">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600 rounded-xl">
                  <Fingerprint className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Apple ID Verified</p>
                  <p className="text-[10px] text-slate-400">Face ID / Touch ID Authentication Ready</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleAppleSignInWithRelay(`${activeUserEmail.split('@')[0]}.relay@privaterelay.appleid.com`, activeUserName)}
                className="w-full py-3 bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Continue as {activeUserName} (Hide My Email)</span>
              </button>

              <button
                onClick={() => handleAppleSignInWithRelay(activeUserEmail, activeUserName)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Share My Real Email ({activeUserEmail})
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
