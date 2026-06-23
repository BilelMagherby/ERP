import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  Building2, 
  PackageSearch,
  Image as ImageIcon,
  ShoppingCart,
  MonitorSmartphone,
  Truck,
  Factory,
  Receipt,
  FileText,
  BarChart3,
  Bell,
  Settings,
  Sparkles,
  ChevronRight,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Clients', icon: Building2, path: '/clients' },
  { name: 'Stock Rkham', icon: PackageSearch, path: '/stock', hasSubmenu: true },
  { name: 'Galerie Slabs', icon: ImageIcon, path: '/gallery' },
  { name: 'Ventes', icon: ShoppingCart, path: '/ventes', hasSubmenu: true },
  { name: 'POS / Showroom', icon: MonitorSmartphone, path: '/pos' },
  { name: 'Caisse du Jour', icon: Receipt, path: '/caisse' },
  { name: 'Achats', icon: ShoppingCart, path: '/achats', hasSubmenu: true },
  { name: 'Production / Atelier', icon: Factory, path: '/production' },
  { name: 'Chantiers', icon: Building2, path: '/chantiers' },
  { name: 'Livraisons', icon: Truck, path: '/livraisons' },
  { name: 'Comptabilité', icon: Receipt, path: '/compta', hasSubmenu: true },
  { name: 'Ressources Humaines', icon: Users, path: '/rh' },
  { name: 'Documents', icon: FileText, path: '/documents' },
  { name: 'Rapports & Analytics', icon: BarChart3, path: '/rapports' },
  { name: 'Notifications', icon: Bell, path: '/notifications' },
  { name: 'Paramètres', icon: Settings, path: '/parametres' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(2);

  const updateBadge = () => {
    const saved = localStorage.getItem('marble_notifications');
    if (saved) {
      try {
        const notifs = JSON.parse(saved);
        const unread = notifs.filter(n => !n.read).length;
        setUnreadCount(unread);
      } catch (e) {
        setUnreadCount(0);
      }
    } else {
      setUnreadCount(2);
    }
  };

  useEffect(() => {
    updateBadge();
    window.addEventListener('notifications_updated', updateBadge);
    return () => window.removeEventListener('notifications_updated', updateBadge);
  }, []);

  const handleOpenAI = () => {
    window.dispatchEvent(new Event('toggle_ai_assistant'));
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-screen flex flex-col text-slate-300 z-50 overflow-y-auto custom-scrollbar transition-transform duration-300",
        "w-64 bg-primary-900",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight tracking-wide">MARBLE PRO</h1>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase">ERP SYSTEM</p>
          </div>
          {/* Close button on mobile */}
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden ml-auto text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1 pb-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const displayBadge = item.name === 'Notifications' ? unreadCount : item.badge;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={handleLinkClick}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group text-sm font-medium",
                  isActive 
                    ? "bg-accent-500 text-white shadow-md shadow-accent-500/20" 
                    : "hover:bg-primary-800 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn(
                    "w-5 h-5 transition-colors", 
                    isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                  )} />
                  <span>{item.name}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {displayBadge > 0 && (
                    <span className="bg-accent-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {displayBadge}
                    </span>
                  )}
                  {item.hasSubmenu && (
                    <ChevronRight className={cn(
                      "w-4 h-4 transition-colors",
                      isActive ? "text-white/70" : "text-slate-500 group-hover:text-slate-300"
                    )} />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* AI Assistant Button */}
        <div className="p-4 mt-auto">
          <button 
            onClick={handleOpenAI}
            className="w-full bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 rounded-xl p-3 flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2">
              <div className="bg-indigo-500/20 p-1.5 rounded-lg">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="text-sm font-medium">IA Assistant</span>
            </div>
            <span className="bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Beta
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
