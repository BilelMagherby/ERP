import React, { useState, useEffect } from 'react';
import { Search, Calendar, Bell, Mail, ChevronDown, Sparkles, Menu } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [currentDateStr, setCurrentDateStr] = useState('23 Mai 2024');

  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Tableau de Bord';
      case '/crm': return 'CRM';
      case '/leads': return 'Pipeline Prospects (Leads)';
      case '/clients': return 'Gestion des Clients';
      case '/stock': return 'Stock & Inventaire';
      case '/gallery': return 'Galerie de Slabs (Tranches)';
      case '/ventes': return 'Historique des Ventes';
      case '/pos': return 'Showroom POS / Caisse';
      case '/achats': return 'Achats & Importations';
      case '/production': return 'Atelier & Production';
      case '/chantiers': return 'Projets & Chantiers';
      case '/livraisons': return 'Logistique & Livraisons';
      case '/compta': return 'Comptabilité & Finance';
      case '/rh': return 'Ressources Humaines';
      case '/documents': return 'Gestion Documentaire (GED)';
      case '/rapports': return 'Rapports & Analytics';
      case '/notifications': return 'Notifications';
      case '/parametres': return 'Paramètres';
      default: return 'MARBLE PRO';
    }
  };

  const updateNotifBadge = () => {
    const saved = localStorage.getItem('marble_notifications');
    if (saved) {
      try {
        const notifs = JSON.parse(saved);
        setUnreadNotifications(notifs.filter(n => !n.read).length);
      } catch (e) {
        setUnreadNotifications(0);
      }
    } else {
      setUnreadNotifications(2);
    }
  };

  useEffect(() => {
    updateNotifBadge();
    window.addEventListener('notifications_updated', updateNotifBadge);
    
    // Set realistic today date
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    setCurrentDateStr(new Date().toLocaleDateString('fr-FR', options));

    return () => window.removeEventListener('notifications_updated', updateNotifBadge);
  }, []);

  const handleGlobalSearch = (e) => {
    if (e.key === 'Enter') {
      alert(`Recherche globale pour "${e.target.value}" lancée (Simulation)...`);
    }
  };

  return (
    <header className="h-16 lg:h-20 bg-white border-b border-slate-200 fixed top-0 right-0 left-0 lg:left-64 z-40 px-4 lg:px-8 flex items-center justify-between">
      {/* Page Title & Breadcrumb */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu Button */}
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg lg:text-xl font-bold text-slate-800 transition-all">{getPageTitle(location.pathname)}</h1>
          <p className="text-[10px] lg:text-xs text-slate-400 font-medium">Bienvenue, Admin !</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 lg:gap-6">
        {/* Search - Hidden on small mobile */}
        <div className="hidden sm:block relative w-48 lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            onKeyDown={handleGlobalSearch}
            className="w-full bg-slate-50 border border-slate-250 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Date Selector - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-semibold text-slate-600">{currentDateStr}</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => navigate('/notifications')}
            className="relative p-2 text-slate-400 hover:text-slate-650 hover:bg-slate-50 rounded-xl transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            )}
          </button>
          
          <button 
            onClick={() => window.dispatchEvent(new Event('toggle_ai_assistant'))}
            className="relative p-2 text-slate-400 hover:text-slate-650 hover:bg-slate-50 rounded-xl transition-colors"
            title="IA Assistant Chat"
          >
            <Mail className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">AI</span>
          </button>
        </div>

        {/* User Profile */}
        <div 
          onClick={() => navigate('/parametres')}
          className="flex items-center gap-2 lg:gap-3 pl-4 lg:pl-6 border-l border-slate-200 cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            alt="Admin" 
            className="w-8 h-8 lg:w-9 lg:h-9 rounded-full border-2 border-slate-100 object-cover"
          />
          <div className="hidden xl:block text-left">
            <p className="text-xs font-bold text-slate-700 leading-tight">Admin</p>
            <p className="text-[10px] text-slate-450 font-medium">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
