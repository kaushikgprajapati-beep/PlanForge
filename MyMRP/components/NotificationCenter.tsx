
import React, { useState } from 'react';
import { Bell, X, Check, AlertTriangle, Info, AlertCircle, Mail } from 'lucide-react';
import { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, setNotifications }) => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearAll = () => {
    setNotifications([]);
    setIsOpen(false);
  };

  const sendEmailSimulation = (n: Notification) => {
    alert(`[Simulation] Email notification sent for: ${n.title}\nTo: procurement@nexus-industrial.com`);
  };

  const getIcon = (severity: string) => {
    switch (severity) {
      case 'Critical': return <AlertCircle className="text-red-500" size={18} />;
      case 'Warning': return <AlertTriangle className="text-amber-500" size={18} />;
      default: return <Info className="text-blue-500" size={18} />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 mt-3 w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-2xl">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Bell size={18} className="text-indigo-600" />
                Alert Notifications
              </h3>
              <div className="flex gap-2">
                <button onClick={markAllAsRead} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Mark all read</button>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto scrollbar-thin">
              {notifications.length === 0 ? (
                <div className="p-10 text-center">
                  <Bell className="mx-auto text-slate-200 mb-2" size={32} />
                  <p className="text-sm text-slate-400">All systems optimal. No alerts.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {notifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-4 hover:bg-slate-50 transition-colors flex gap-3 ${!n.isRead ? 'bg-indigo-50/30' : ''}`}
                    >
                      <div className="mt-0.5">{getIcon(n.severity)}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className={`text-sm font-bold ${!n.isRead ? 'text-slate-900' : 'text-slate-600'}`}>{n.title}</p>
                          <span className="text-[10px] text-slate-400">{new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed mb-3">{n.message}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => markAsRead(n.id)} 
                              className={`p-1.5 rounded-lg border transition-all ${n.isRead ? 'bg-slate-100 text-slate-400 border-transparent' : 'bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50'}`}
                              disabled={n.isRead}
                              title="Mark as read"
                            >
                              <Check size={14} />
                            </button>
                            <button 
                              onClick={() => sendEmailSimulation(n)}
                              className="p-1.5 rounded-lg border border-slate-100 bg-white text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                              title="Resend Email"
                            >
                              <Mail size={14} />
                            </button>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            n.severity === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                          }`}>
                            {n.severity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
              <button 
                onClick={clearAll}
                className="w-full py-2 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest"
              >
                Clear Notification History
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;
