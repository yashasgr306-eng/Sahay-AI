import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  FileCheck, 
  CheckCircle2, 
  Bot, 
  Bell, 
  UserCircle, 
  Globe2, 
  Menu, 
  X,
  Search,
  ChevronDown,
  Layers,
  HelpCircle,
  PhoneCall,
  LogIn, 
  UserCheck, 
  ShieldCheck,
  LogOut,
  FileText,
  FolderCheck
} from 'lucide-react';
import { ActiveTab, UserProfile, NotificationItem } from '../types';
import { AuthUser } from './AuthModal';
import { LANGUAGES_LIST } from '../data/mockData';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  openLoginModal: () => void;
  authUser?: AuthUser;
  setAuthUser?: React.Dispatch<React.SetStateAction<AuthUser>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  setUserProfile,
  notifications,
  setNotifications,
  openLoginModal,
  authUser,
  setAuthUser
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.readStatus).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, readStatus: true })));
  };

  const handleDirectLogout = () => {
    if (setAuthUser) {
      setAuthUser({ isLoggedIn: false });
      localStorage.removeItem('sahay_auth_user');
      setAccountDropdownOpen(false);
      setNotifications(prev => [
        {
          notificationId: `NOT-LOGOUT-${Date.now()}`,
          userId: userProfile.userId || 'USR-001',
          type: 'info',
          message: 'Signed out successfully from SAHAY Citizen Portal.',
          createdDate: 'Just now',
          readStatus: false
        },
        ...prev
      ]);
    }
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Building2 className="w-4 h-4" /> },
    { id: 'schemes', label: 'Government Schemes', icon: <Layers className="w-4 h-4" /> },
    { id: 'eligibility', label: 'Eligibility Checker', icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" /> },
    { id: 'ai-chat', label: 'AI Assistant', icon: <Bot className="w-4 h-4 text-blue-600" /> },
    { id: 'upload-docs', label: 'Upload Documents', icon: <FileCheck className="w-4 h-4" /> },
    { id: 'smart-checklist', label: 'Smart Checklist', icon: <CheckCircle2 className="w-4 h-4 text-blue-600" /> },
    { id: 'my-applications', label: 'My Applications', icon: <Sparkles className="w-4 h-4 text-amber-600" /> },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-white/20 shadow-md backdrop-blur-xl">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-10 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">
            Official Citizen Portal
          </span>
          <span className="hidden md:inline text-slate-300 font-medium">
            SAHAY AI: Empowering Citizens with Multilingual AI Assistance for 120+ Govt Schemes
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setActiveTab('about')}
            className="hover:text-white transition-colors"
          >
            About SAHAY AI
          </button>
          <button 
            onClick={() => setActiveTab('contact')}
            className="flex items-center space-x-1 hover:text-white transition-colors"
          >
            <PhoneCall className="w-3 h-3 text-emerald-400" />
            <span>Toll-Free 1800-SAHAY</span>
          </button>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-105 transition-all">
              S
            </div>
            <div className="flex items-center space-x-1 text-2xl font-extrabold tracking-tight text-slate-900">
              <span>SAHAY</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">AI</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-blue-600 font-bold'
                      : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-3">
            
            {/* Multilingual Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                title="Change Language"
              >
                <Globe2 className="w-3.5 h-3.5 text-blue-600" />
                <span className="hidden sm:inline">{userProfile.preferredLanguage}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-slate-100 py-1 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    Select Language
                  </div>
                  {LANGUAGES_LIST.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setUserProfile(prev => ({ ...prev, preferredLanguage: lang.code as any }));
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-blue-50 hover:text-blue-700 ${
                        userProfile.preferredLanguage === lang.code ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {userProfile.preferredLanguage === lang.code && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bell className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-bold text-slate-800">Citizen Alerts & Updates</span>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[11px] font-medium text-blue-600 hover:underline"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-500">No new notifications</div>
                    ) : (
                      notifications.slice(0, 4).map((notif) => (
                        <div 
                          key={notif.notificationId}
                          onClick={() => {
                            if (notif.actionView) setActiveTab(notif.actionView as ActiveTab);
                            setNotifDropdownOpen(false);
                          }}
                          className={`p-3 text-xs cursor-pointer hover:bg-slate-50 transition-colors ${
                            !notif.readStatus ? 'bg-blue-50/50' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-2">
                            <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-slate-800 font-medium leading-tight">{notif.message}</p>
                              <span className="text-[10px] text-slate-400 mt-1 block">{notif.createdDate}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2 border-t border-slate-100 text-center">
                    <button
                      onClick={() => {
                        setActiveTab('notifications');
                        setNotifDropdownOpen(false);
                      }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      View All Notifications ({notifications.length})
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Account Sign In & Profile Buttons */}
            {authUser?.isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs group"
                  title="Signed In Account Menu"
                >
                  {authUser.avatarUrl ? (
                    <img src={authUser.avatarUrl} alt="Avatar" className="w-4 h-4 rounded-full object-cover border border-emerald-400" />
                  ) : (
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                  )}
                  <span className="hidden sm:inline font-extrabold">{userProfile.fullName ? userProfile.fullName.split(' ')[0] : 'Citizen'}</span>
                  <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded-full uppercase font-mono">
                    {authUser.authProvider || 'SSO'}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-emerald-700 transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* ACCOUNT DROPDOWN MENU */}
                {accountDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    {/* User Header */}
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                      <div className="flex items-center space-x-2.5">
                        <img 
                          src={authUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'} 
                          alt="Avatar" 
                          className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500 shadow-2xs" 
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-extrabold text-slate-900 truncate">
                            {userProfile.fullName || 'Citizen Account'}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">{authUser.email || authUser.phone}</p>
                          <span className="inline-block mt-1 text-[9px] font-bold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded uppercase">
                            Verified {authUser.authProvider?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Menu Options */}
                    <div className="py-1">
                      <button
                        onClick={() => { setActiveTab('profile'); setAccountDropdownOpen(false); }}
                        className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-semibold flex items-center space-x-2.5 cursor-pointer"
                      >
                        <UserCircle className="w-4 h-4 text-slate-500" />
                        <span>Edit Citizen Profile</span>
                      </button>

                      <button
                        onClick={() => { setActiveTab('my-applications'); setAccountDropdownOpen(false); }}
                        className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-semibold flex items-center space-x-2.5 cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-slate-500" />
                        <span>My Scheme Applications</span>
                      </button>

                      <button
                        onClick={() => { setActiveTab('upload-docs'); setAccountDropdownOpen(false); }}
                        className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-semibold flex items-center space-x-2.5 cursor-pointer"
                      >
                        <FolderCheck className="w-4 h-4 text-slate-500" />
                        <span>Digital Document Locker</span>
                      </button>

                      <button
                        onClick={() => { openLoginModal(); setAccountDropdownOpen(false); }}
                        className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-semibold flex items-center space-x-2.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-slate-500" />
                        <span>Account SSO Details</span>
                      </button>
                    </div>

                    {/* LOG OUT BUTTON */}
                    <div className="border-t border-slate-100 pt-1 px-2 mt-1">
                      <button
                        onClick={handleDirectLogout}
                        className="w-full px-3 py-2 text-left text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl flex items-center space-x-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        <span>Sign Out / Log Out</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={openLoginModal}
                  className="px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white rounded-full text-xs font-bold shadow-xs transition-all flex items-center space-x-2 cursor-pointer group"
                >
                  <LogIn className="w-3.5 h-3.5 text-blue-400 group-hover:text-white transition-colors" />
                  <span>Sign In / Register</span>
                </button>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1 animate-in slide-in-from-top-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center space-x-3 ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>
              {userProfile.fullName ? `Citizen: ${userProfile.fullName}` : 'Profile Not Set'}
            </span>
            <button 
              onClick={openLoginModal}
              className="text-blue-600 font-bold hover:underline"
            >
              Switch Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
