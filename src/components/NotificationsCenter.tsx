import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, FileUp, Sparkles, Check } from 'lucide-react';
import { NotificationItem, ActiveTab } from '../types';

interface NotificationsCenterProps {
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  setActiveTab: (tab: ActiveTab) => void;
}

export const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  notifications,
  setNotifications,
  setActiveTab
}) => {
  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.notificationId === id ? { ...n, readStatus: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, readStatus: true })));
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-6">
      
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Citizen Alerts
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
            Notifications & Deadlines
          </h1>
        </div>

        <button
          onClick={markAllAsRead}
          className="text-xs font-bold text-blue-600 hover:underline"
        >
          Mark All as Read
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-lg divide-y divide-slate-100 overflow-hidden">
        {notifications.map((n) => (
          <div
            key={n.notificationId}
            onClick={() => {
              markAsRead(n.notificationId);
              if (n.actionView) setActiveTab(n.actionView as ActiveTab);
            }}
            className={`p-5 text-xs sm:text-sm cursor-pointer hover:bg-slate-50 transition-colors flex items-start justify-between gap-4 ${
              !n.readStatus ? 'bg-blue-50/60 font-semibold' : ''
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-700 flex-shrink-0 mt-0.5">
                {n.type === 'deadline' ? <AlertTriangle className="w-5 h-5 text-amber-600" /> :
                 n.type === 'approval' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> :
                 <Bell className="w-5 h-5 text-blue-600" />}
              </div>
              <div>
                <p className="text-slate-900 leading-snug">{n.message}</p>
                <span className="text-[10px] text-slate-400 font-normal mt-1 block">
                  {n.createdDate}
                </span>
              </div>
            </div>

            {!n.readStatus && (
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
