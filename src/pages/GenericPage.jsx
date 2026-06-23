import React from 'react';
import { Construction } from 'lucide-react';

export default function GenericPage({ title, description }) {
  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center">
      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Construction className="w-10 h-10 text-accent-500" />
      </div>
      <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-3">
        Module {title}
      </h2>
      <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed mb-8">
        {description || "Cette section est en cours de développement. Bientôt, vous pourrez gérer toutes vos opérations d'entreprise ici avec une interface premium."}
      </p>
      <button className="bg-primary-900 hover:bg-primary-800 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm">
        Retour au Dashboard
      </button>
    </div>
  );
}
