import React, { useState, useEffect } from 'react';
import { 
  Bell, Mail, MessageSquare, Smartphone, Trash, RefreshCw
} from 'lucide-react';
import { getNotifications, clearNotifications } from '../lib/db';
import { NotificationLog } from '../types';

interface NotificationCenterProps {
  tick: number; // parent state incrementer to force check updates
}

export default function NotificationCenter({ tick }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'SMS' | 'Email' | 'Push'>('all');

  const refreshLogs = () => {
    setNotifications(getNotifications());
  };

  useEffect(() => {
    refreshLogs();
  }, [tick]);

  const handleClear = () => {
    clearNotifications();
    refreshLogs();
  };

  const filtered = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return n.channel === activeTab;
  });

  return (
    <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4" id="notification-center-drawer">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-400 animate-swing" />
          <h4 className="font-extrabold text-xs uppercase tracking-widest text-slate-200">Simulated Notification Log Engine</h4>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={refreshLogs}
            className="p-1 px-2 border border-slate-800 rounded hover:bg-slate-800 text-[10px] text-slate-400 font-medium transition"
            title="Reload notification channels"
          >
            Refresh
          </button>
          <button 
            onClick={handleClear}
            className="p-1 px-2 text-rose-400 hover:text-rose-300 font-bold text-[10px] border border-slate-800 rounded hover:bg-slate-800"
            title="Clean local logs"
          >
            Clear Channel Logs
          </button>
        </div>
      </div>

      <p className="text-[10px] text-slate-400 leading-normal">
        Real-time simulation logs for SMS texts, confirmation emails, and smart app Push alerts triggered by state changes.
      </p>

      {/* CHANNELS CHIPS SELECTOR */}
      <div className="flex gap-1.5 scrollbar-hide overflow-x-auto text-[10px] font-bold uppercase tracking-wider">
        {[
          { id: 'all', label: 'All Channels', icon: Bell },
          { id: 'SMS', label: 'SMS Texts', icon: MessageSquare },
          { id: 'Email', label: 'Emails Sent', icon: Mail },
          { id: 'Push', label: 'Push App Alerts', icon: Smartphone }
        ].map(ch => {
          const Icon = ch.icon;
          const isSel = activeTab === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => setActiveTab(ch.id as any)}
              className={`p-2 px-3 rounded-lg flex items-center gap-1.5 transition whitespace-nowrap ${
                isSel ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{ch.label}</span>
            </button>
          );
        })}
      </div>

      {/* LIST */}
      <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-slate-500 border border-slate-800 rounded-xl bg-slate-950/40">
            <Smartphone className="w-6 h-6 text-slate-600 mx-auto" />
            <p className="text-[11px] font-medium mt-1">Notification streams are silent.</p>
            <p className="text-[10px] text-slate-600 mt-0.5">Try altering booking stages or rescheduling orders!</p>
          </div>
        ) : (
          filtered.slice(0, 50).map(item => (
            <div 
              key={item.id} 
              className={`p-3.5 rounded-xl border flex gap-3 text-xs shadow-sm bg-slate-950/50 ${
                item.channel === 'SMS' ? 'border-emerald-950/60' :
                item.channel === 'Email' ? 'border-indigo-950/60' :
                'border-blue-950/60'
              }`}
            >
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs ${
                item.channel === 'SMS' ? 'bg-emerald-950 text-emerald-400' :
                item.channel === 'Email' ? 'bg-indigo-950 text-indigo-400' :
                'bg-blue-950 text-blue-400'
              }`}>
                {item.channel.charAt(0)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-baseline gap-2 flex-wrap">
                  <span className="font-extrabold text-slate-100 text-xs">{item.title}</span>
                  <span className="text-[9px] text-slate-500 font-mono">{item.timestamp.slice(11, 19)}</span>
                </div>
                <p className="text-[11px] text-slate-300 font-medium leading-relaxed">{item.message}</p>
                <div className="flex items-center gap-1.5 pt-1">
                  <span className={`text-[8px] px-2 py-0.2 rounded font-black tracking-wider uppercase ${
                    item.channel === 'SMS' ? 'bg-emerald-900/40 text-emerald-400' :
                    item.channel === 'Email' ? 'bg-indigo-900/40 text-indigo-400' :
                    'bg-blue-900/40 text-blue-400'
                  }`}>
                    {item.channel} Channel
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold font-mono">Ref: {item.bookingId}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
