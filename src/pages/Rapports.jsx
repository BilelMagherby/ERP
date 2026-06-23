import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

const salesData = [
  { name: 'Lun', Ventes: 4000 },
  { name: 'Mar', Ventes: 3000 },
  { name: 'Mer', Ventes: 2000 },
  { name: 'Jeu', Ventes: 2780 },
  { name: 'Ven', Ventes: 1890 },
  { name: 'Sam', Ventes: 2390 },
  { name: 'Dim', Ventes: 3490 },
];

export default function Rapports() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Rapports & Analytics</h2>
        <p className="text-sm text-slate-500 mt-1">Analyse détaillée de vos performances commerciales et de production.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-base font-bold text-slate-800 mb-6">Évolution des Ventes (Hebdo)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="Ventes" stroke="#D4A24C" strokeWidth={3} dot={{r:4, fill:'#D4A24C', strokeWidth:2, stroke:'#fff'}} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-base font-bold text-slate-800 mb-6">Productivité Atelier (m² coupés)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="Ventes" fill="#0F172A" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
