import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Receipt, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Jan', Entrées: 65000, Sorties: 45000 },
  { name: 'Fév', Entrées: 120000, Sorties: 80000 },
  { name: 'Mar', Entrées: 130000, Sorties: 95000 },
  { name: 'Avr', Entrées: 175000, Sorties: 110000 },
  { name: 'Mai', Entrées: 245650, Sorties: 166730 },
];

export default function Compta() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Comptabilité & Finance</h2>
          <p className="text-sm text-slate-500 mt-1">Bilan financier, trésorerie et journaux comptables.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <p className="text-sm font-medium text-slate-500 mb-2">Trésorerie Actuelle</p>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">450,230 DT</h3>
          <div className="flex items-center gap-1 text-[11px] font-bold text-success-500 bg-success-500/10 px-2 py-1 rounded w-fit">
            <TrendingUp className="w-3 h-3" /> +5.2% ce mois
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <p className="text-sm font-medium text-slate-500 mb-2">Créances Clients</p>
          <h3 className="text-2xl font-bold text-danger-500 mb-4">85,400 DT</h3>
          <p className="text-xs text-slate-400">12 factures en attente</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <p className="text-sm font-medium text-slate-500 mb-2">Dettes Fournisseurs</p>
          <h3 className="text-2xl font-bold text-accent-600 mb-4">120,500 DT</h3>
          <p className="text-xs text-slate-400">Paiements prévus ce mois</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <p className="text-sm font-medium text-slate-500 mb-2">Bénéfice Net (YTD)</p>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">320,150 DT</h3>
          <div className="flex items-center gap-1 text-[11px] font-bold text-success-500 bg-success-500/10 px-2 py-1 rounded w-fit">
            <TrendingUp className="w-3 h-3" /> +12% YoY
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[400px]">
        <h3 className="text-base font-bold text-slate-800 mb-6">Flux de Trésorerie (Entrées vs Sorties)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `${val/1000}K`} />
            <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar dataKey="Entrées" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={24} />
            <Bar dataKey="Sorties" fill="#eab308" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
