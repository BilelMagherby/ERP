import React, { useState, useEffect } from 'react';
import { User, Building, Lock, Bell, Globe, Save, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Parametres() {
  const [activeTab, setActiveTab] = useState('entreprise');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Settings states
  const [companyName, setCompanyName] = useState('MARBLE PRO Industries');
  const [taxId, setTaxId] = useState('1234567X/A/M/000');
  const [address, setAddress] = useState('Zone Industrielle Charguia 2, Tunis');
  const [email, setEmail] = useState('contact@marblepro.com');
  const [phone, setPhone] = useState('+216 71 000 000');

  const [adminName, setAdminName] = useState('Super Admin');
  const [adminEmail, setAdminEmail] = useState('admin@marblepro.com');
  const [adminPhone, setAdminPhone] = useState('+216 98 999 999');

  const [tvaRate, setTvaRate] = useState(19);
  const [currency, setCurrency] = useState('DT');

  // Load from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('marble_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.companyName) setCompanyName(parsed.companyName);
        if (parsed.taxId) setTaxId(parsed.taxId);
        if (parsed.address) setAddress(parsed.address);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.phone) setPhone(parsed.phone);
        
        if (parsed.adminName) setAdminName(parsed.adminName);
        if (parsed.adminEmail) setAdminEmail(parsed.adminEmail);
        if (parsed.adminPhone) setAdminPhone(parsed.adminPhone);

        if (parsed.tvaRate) setTvaRate(parsed.tvaRate);
        if (parsed.currency) setCurrency(parsed.currency);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const config = {
      companyName, taxId, address, email, phone,
      adminName, adminEmail, adminPhone,
      tvaRate, currency
    };
    localStorage.setItem('marble_settings', JSON.stringify(config));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Paramètres</h2>
          <p className="text-sm text-slate-500 mt-1">Configurez votre compte et les préférences de l'entreprise.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar inside settings */}
        <div className="w-full lg:w-64 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('entreprise')}
            className={cn(
              "text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors",
              activeTab === 'entreprise' ? "bg-primary-900 text-white shadow-sm font-bold" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Building className="w-4 h-4" /> Entreprise
          </button>
          <button 
            onClick={() => setActiveTab('profil')}
            className={cn(
              "text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors",
              activeTab === 'profil' ? "bg-primary-900 text-white shadow-sm font-bold" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <User className="w-4 h-4" /> Profil Administrateur
          </button>
          <button 
            onClick={() => setActiveTab('securite')}
            className={cn(
              "text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors",
              activeTab === 'securite' ? "bg-primary-900 text-white shadow-sm font-bold" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Lock className="w-4 h-4" /> Sécurité
          </button>
          <button 
            onClick={() => setActiveTab('preferences')}
            className={cn(
              "text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors",
              activeTab === 'preferences' ? "bg-primary-900 text-white shadow-sm font-bold" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Bell className="w-4 h-4" /> Préférences & TVA
          </button>
          <button 
            onClick={() => setActiveTab('langue')}
            className={cn(
              "text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors",
              activeTab === 'langue' ? "bg-primary-900 text-white shadow-sm font-bold" : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Globe className="w-4 h-4" /> Langue & Région
          </button>
        </div>

        {/* Content Box */}
        <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
            {saveSuccess && (
              <div className="bg-success-500/10 border border-success-500/20 text-success-700 text-xs px-4 py-3 rounded-xl flex items-center gap-2 font-bold mb-4">
                <CheckCircle className="w-4 h-4 text-success-500" />
                <span>Paramètres enregistrés et sauvegardés avec succès !</span>
              </div>
            )}

            {activeTab === 'entreprise' && (
              <>
                <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Informations de l'Entreprise</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Nom de l'entreprise</label>
                    <input type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Matricule Fiscal</label>
                    <input type="text" value={taxId} onChange={e => setTaxId(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-slate-700 mb-2">Adresse du Siège</label>
                  <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Email de Contact</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Téléphone Principal</label>
                    <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'profil' && (
              <>
                <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Profil de l'Administrateur</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Nom de l'administrateur</label>
                    <input type="text" value={adminName} onChange={e => setAdminName(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Email Admin</label>
                    <input type="email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 mb-2">Téléphone d'urgence</label>
                  <input type="text" value={adminPhone} onChange={e => setAdminPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                </div>
              </>
            )}

            {activeTab === 'securite' && (
              <>
                <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Sécurité du Compte</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Mot de passe actuel</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Nouveau mot de passe</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'preferences' && (
              <>
                <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Préférences Globales & Devises</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Devise par défaut</label>
                    <select value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none bg-white">
                      <option value="DT">Dinar Tunisien (DT)</option>
                      <option value="EUR">Euro (€)</option>
                      <option value="USD">Dollar ($)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Taux TVA par défaut (%)</label>
                    <input type="number" value={tvaRate} onChange={e => setTvaRate(parseInt(e.target.value, 10))} className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'langue' && (
              <>
                <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4">Langue & Région</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Langue de l'interface</label>
                    <select defaultValue="fr" className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none bg-white">
                      <option value="fr">Français</option>
                      <option value="ar">العربية</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2">Fuseau Horaire</label>
                    <select defaultValue="tunis" className="w-full bg-slate-50 border border-slate-250 text-sm rounded-xl px-4 py-2.5 focus:outline-none bg-white">
                      <option value="tunis">GMT+01:00 Tunis, Paris</option>
                      <option value="gmt">GMT+00:00 London</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="pt-6 border-t border-slate-150 flex justify-end">
              <button type="submit" className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm">
                <Save className="w-4 h-4" /> Enregistrer les modifications
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
