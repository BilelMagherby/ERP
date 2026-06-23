import React from 'react';
import { FileText, Receipt, UserPlus, Package, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const activities = [
  {
    id: 1,
    title: "Nouveau devis #DV-2024-105",
    desc: "Vérifier le stock",
    time: "il y a 10 min",
    icon: FileText,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    id: 2,
    title: "Facture #FA-2024-098 payée",
    desc: "",
    time: "il y a 25 min",
    icon: Receipt,
    iconBg: "bg-success-500/10",
    iconColor: "text-success-500",
  },
  {
    id: 3,
    title: "Nouveau client : Société ABC",
    desc: "",
    time: "il y a 1 h",
    icon: UserPlus,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-500",
  },
  {
    id: 4,
    title: "Entrée stock : Lot #L-2024-032",
    desc: "",
    time: "il y a 2 h",
    icon: Package,
    iconBg: "bg-accent-500/10",
    iconColor: "text-accent-500",
  },
  {
    id: 5,
    title: "Commande #CMD-2024-056 confirmée",
    desc: "",
    time: "il y a 3 h",
    icon: CheckCircle2,
    iconBg: "bg-danger-500/10",
    iconColor: "text-danger-500",
  }
];

export default function ActivityFeed() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/60 h-full flex flex-col">
      <h3 className="text-base font-bold text-slate-800 mb-6">Activité Récente</h3>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-5">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5", activity.iconBg)}>
              <activity.icon className={cn("w-4 h-4", activity.iconColor)} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-700">{activity.title}</p>
              {activity.desc && <p className="text-xs text-slate-500 mt-0.5">{activity.desc}</p>}
            </div>
            <span className="text-xs font-medium text-slate-400 whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
      <button className="w-full mt-6 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
        Voir toutes les activités
      </button>
    </div>
  );
}
