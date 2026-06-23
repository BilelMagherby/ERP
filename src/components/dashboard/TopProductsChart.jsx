import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Marbre Blanc', value: 40, color: '#3b82f6' },
  { name: 'Marbre Noir', value: 25, color: '#1e293b' },
  { name: 'Granit Gris', value: 15, color: '#eab308' },
  { name: 'Quartz Blanc', value: 10, color: '#94a3b8' },
  { name: 'Autres', value: 10, color: '#3b82f6' },
];

export default function TopProductsChart() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200/60 h-full flex flex-col">
      <h3 className="text-sm sm:text-base font-bold text-slate-800 mb-4 sm:mb-6">Top Produits Vendus</h3>
      <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0">
        <div className="w-full sm:w-1/2 h-[180px] sm:h-[200px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `${value}%`}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total</span>
            <span className="text-sm sm:text-lg font-bold text-slate-800">245,650 DT</span>
          </div>
        </div>
        <div className="w-full sm:w-1/2 pl-0 sm:pl-4">
          <ul className="space-y-2 sm:space-y-3">
            {data.map((item, index) => (
              <li key={index} className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold text-slate-800">{item.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
