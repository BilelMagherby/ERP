import React from 'react';
import { Link } from 'react-router-dom';

export default function DataListWidget({ title, linkText, linkTo, children }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200/60 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-sm sm:text-base font-bold text-slate-800">{title}</h3>
        <Link to={linkTo} className="text-[11px] sm:text-[13px] font-semibold text-accent-500 hover:text-accent-600 transition-colors">
          {linkText}
        </Link>
      </div>
      <div className="flex-1 space-y-3 sm:space-y-4">
        {children}
      </div>
    </div>
  );
}
