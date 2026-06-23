import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 65000 },
  { name: 'Fév', value: 120000 },
  { name: 'Mar', value: 130000 },
  { name: 'Avr', value: 175000 },
  { name: 'Mai', value: 245650 },
  { name: 'Juin', value: 140000 },
  { name: 'Juil', value: 165000 },
  { name: 'Août', value: 115000 },
  { name: 'Sep', value: 140000 },
  { name: 'Oct', value: 240000 },
  { name: 'Nov', value: 160000 },
  { name: 'Déc', value: 110000 },
];

export default function RevenueChart() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200/60 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-sm sm:text-base font-bold text-slate-800">Ventes Mensuelles</h3>
        <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs sm:text-sm rounded-lg px-2 sm:px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20">
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>
      <div className="flex-1 w-full min-h-[200px] sm:min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }} 
              tickFormatter={(value) => `${value >= 1000 ? (value / 1000) + 'K' : value}`}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '4 4' }}
              formatter={(value) => [`${value.toLocaleString()} DT`, 'Ventes']}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#1e3a8a' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
