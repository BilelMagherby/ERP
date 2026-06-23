import React, { useState, useEffect } from 'react';
import { Bell, Check, Settings, AlertCircle, Info, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

const initialNotifications = [
  { id: 1, type: "alert", title: "Stock critique: Granit Noir Absolu", time: "Il y a 10 min", read: false, icon: AlertCircle, color: "text-danger-500", bg: "bg-danger-500/10" },
  { id: 2, type: "info", title: "Nouveau devis généré #DV-2024-105", time: "Il y a 45 min", read: false, icon: Info, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: 3, type: "success", title: "Paiement reçu : Facture #FA-2024-098", time: "Il y a 2 heures", read: true, icon: Check, color: "text-success-500", bg: "bg-success-500/10" },
  { id: 4, type: "alert", title: "Retard de livraison estimé : Chantier Villa Ahmed", time: "Hier à 14:30", read: true, icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
  { id: 5, type: "system", title: "Mise à jour du système planifiée", time: "Hier à 09:00", read: true, icon: Settings, color: "text-slate-500", bg: "bg-slate-100" },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('marble_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('marble_notifications', JSON.stringify(notifications));
    // Also dispatch a custom event to notify Sidebar of the update!
    window.dispatchEvent(new Event('notifications_updated'));
  }, [notifications]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  // Helper mapping string icon name to Lucide component
  const getIcon = (type) => {
    switch (type) {
      case "alert": return AlertCircle;
      case "success": return Check;
      case "system": return Settings;
      default: return Info;
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Centre de Notifications</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez vos alertes et messages système.</p>
        </div>
        {notifications.some(n => !n.read) && (
          <button 
            onClick={markAllAsRead}
            className="text-sm font-semibold text-accent-500 hover:text-accent-600 transition-colors"
          >
            Tout marquer comme lu
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
        {notifications.map(n => {
          const IconComponent = getIcon(n.type);
          return (
            <div 
              key={n.id} 
              onClick={() => toggleRead(n.id)}
              className={cn(
                "p-5 flex gap-4 transition-colors hover:bg-slate-50/50 cursor-pointer group relative", 
                !n.read && "bg-blue-50/15"
              )}
            >
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5", n.bg, n.color)}>
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className={cn("text-sm", !n.read ? "font-bold text-slate-900" : "font-semibold text-slate-700")}>
                    {n.title}
                  </h4>
                  <span className="text-xs font-medium text-slate-405 whitespace-nowrap ml-4 pr-8">{n.time}</span>
                </div>
                <p className="text-[13px] text-slate-500 leading-relaxed pr-8">
                  Ceci est le détail de la notification généré automatiquement par le système MARBLE PRO pour vous informer de cet événement.
                </p>
              </div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                <button 
                  onClick={(e) => handleDelete(n.id, e)}
                  className="p-1.5 text-slate-350 hover:text-danger-600 hover:bg-danger-50 rounded opacity-0 group-hover:opacity-100 transition-all"
                  title="Supprimer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
        {notifications.length === 0 && (
          <div className="text-center py-16 text-slate-450">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm font-medium">Aucune notification</p>
          </div>
        )}
      </div>
    </div>
  );
}
