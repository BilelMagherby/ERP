import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

export default function KPICard({ 
  title, 
  value, 
  growth, 
  growthLabel, 
  icon: Icon, 
  iconBg, 
  iconColor, 
  isPositive,
  linkText,
  linkTo
}) {
  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all group">
      <div className="flex justify-between items-start mb-3 sm:mb-4">
        <div>
          <p className="text-[11px] sm:text-[13px] font-semibold text-slate-500 mb-1 sm:mb-1.5">{title}</p>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">{value}</h3>
        </div>
        <div className={cn("w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 flex-shrink-0", iconBg)}>
          <Icon className={cn("w-4 h-4 sm:w-5 sm:h-5", iconColor)} />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {linkText ? (
          <Link to={linkTo || "#"} className="text-[11px] sm:text-[13px] font-semibold text-slate-500 hover:text-accent-500 underline decoration-slate-300 underline-offset-4 transition-colors">
            {linkText}
          </Link>
        ) : (
          <>
            <div className={cn(
              "flex items-center gap-1 text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-md",
              isPositive ? "text-success-500 bg-success-500/10" : "text-danger-500 bg-danger-500/10"
            )}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{growth}</span>
            </div>
            <span className="text-[11px] sm:text-[12px] font-medium text-slate-400">{growthLabel}</span>
          </>
        )}
      </div>
    </div>
  );
}
