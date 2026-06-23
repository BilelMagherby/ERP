import React, { useState, useEffect } from 'react';
import { PackageOpen, Search, Filter, Plus, Truck, CheckCircle2, Clock, Trash2, Edit } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialAchats = [
  { id: "ACH-2024-055", fournisseur: "Carrare Imports Italy", produit: "Blocs Marbre Statuario", navire: "MSC Meline", arrivee: "28/05/2024", montant: "125,000 €", statut: "En transit" },
  { id: "ACH-2024-054", fournisseur: "Granite India Co.", produit: "Tranches Granit Noir", navire: "Maersk Line", arrivee: "15/05/2024", montant: "48,000 $", statut: "Reçu" },
  { id: "ACH-2024-053", fournisseur: "Fournitures Locales", produit: "Abrasifs et Colles", navire: "-", arrivee: "22/05/2024", montant: "5,200 DT", statut: "Préparation" },
];

export default function Achats() {
  const [achats, setAchats] = useState(() => {
    const saved = localStorage.getItem('marble_achats');
    return saved ? JSON.parse(saved) : initialAchats;
  });

  useEffect(() => {
    localStorage.setItem('marble_achats', JSON.stringify(achats));
  }, [achats]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAchat, setEditingAchat] = useState(null);
  
  const [formData, setFormData] = useState({
    id: '', fournisseur: '', produit: '', navire: '', arrivee: '', montant: '', statut: 'En transit'
  });

  const handleOpenModal = (achat = null) => {
    if (achat) {
      setEditingAchat(achat);
      setFormData(achat);
    } else {
      setEditingAchat(null);
      const nextNum = Math.floor(Math.random() * 900 + 56);
      setFormData({
        id: `ACH-2024-0${nextNum}`,
        fournisseur: '',
        produit: '',
        navire: '',
        arrivee: new Date().toLocaleDateString('fr-FR'),
        montant: '',
        statut: 'En transit'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAchat(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingAchat) {
      setAchats(achats.map(a => a.id === editingAchat.id ? formData : a));
    } else {
      setAchats([formData, ...achats]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette commande fournisseur ?')) {
      setAchats(achats.filter(a => a.id !== id));
    }
  };

  const filteredAchats = achats.filter(a => {
    const matchesSearch = a.fournisseur.toLowerCase().includes(search.toLowerCase()) || a.produit.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'Tous' || a.statut === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const inTransitCount = achats.filter(a => a.statut === "En transit").length;
  const preparingCount = achats.filter(a => a.statut === "Préparation").length;
  const receivedCount = achats.filter(a => a.statut === "Reçu").length;

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Achats & Importations</h2>
          <p className="text-sm text-slate-500 mt-1">Suivez vos commandes fournisseurs et réceptions maritimes.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Nouvelle Commande d'Achat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500"><Truck className="w-6 h-6" /></div>
          <div><p className="text-sm font-semibold text-slate-500">En transit maritime</p><h3 className="text-2xl font-bold text-slate-800">{inTransitCount} Commande(s)</h3></div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500"><Clock className="w-6 h-6" /></div>
          <div><p className="text-sm font-semibold text-slate-500">En préparation</p><h3 className="text-2xl font-bold text-slate-800">{preparingCount} Lot(s)</h3></div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500"><CheckCircle2 className="w-6 h-6" /></div>
          <div><p className="text-sm font-semibold text-slate-500">Reçus ce mois</p><h3 className="text-2xl font-bold text-slate-800">{receivedCount} Lot(s)</h3></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Chercher fournisseur, produit..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" 
            />
          </div>
          <select 
            value={statusFilter} 
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 text-xs rounded-xl px-3 py-2 outline-none font-semibold text-slate-650"
          >
            <option value="Tous">Tous les statuts</option>
            <option value="En transit">En transit</option>
            <option value="Préparation">En préparation</option>
            <option value="Reçu">Reçu</option>
          </select>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Réf. Achat</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Fournisseur</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Description</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Navire / Transport</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Arrivée Prévue</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-right">Montant</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Statut</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAchats.map((achat) => (
                <tr key={achat.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="py-4 px-6 text-sm font-bold text-slate-800">{achat.id}</td>
                  <td className="py-4 px-6 text-sm font-bold text-slate-700">{achat.fournisseur}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <PackageOpen className="w-4 h-4 text-slate-400" />
                      {achat.produit}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">{achat.navire}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">{achat.arrivee}</td>
                  <td className="py-4 px-6 text-sm font-bold text-slate-800 text-right">{achat.montant}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={cn(
                      "text-[10px] font-bold px-2.5 py-1 rounded-md whitespace-nowrap",
                      achat.statut === "Reçu" ? "bg-success-500/10 text-success-500" :
                      achat.statut === "En transit" ? "bg-blue-500/10 text-blue-600" :
                      "bg-accent-500/10 text-accent-600"
                    )}>{achat.statut}</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleOpenModal(achat)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(achat.id)} className="p-1.5 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAchats.length === 0 && (
                <tr><td colSpan="8" className="text-center py-8 text-slate-500 text-sm">Aucune commande fournisseur trouvée.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingAchat ? "Modifier Commande Achat" : "Nouvelle Commande d'Achat"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Référence Achat</label>
              <input required type="text" value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Arrivée Prévue</label>
              <input required type="text" placeholder="JJ/MM/AAAA" value={formData.arrivee} onChange={e => setFormData({...formData, arrivee: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Fournisseur</label>
            <input required type="text" value={formData.fournisseur} onChange={e => setFormData({...formData, fournisseur: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Produit / Description</label>
            <input required type="text" placeholder="ex: 12 Conteneurs Granit Noir" value={formData.produit} onChange={e => setFormData({...formData, produit: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Navire / Transport</label>
              <input type="text" placeholder="MSC Mediterranean" value={formData.navire} onChange={e => setFormData({...formData, navire: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Montant</label>
              <input required type="text" placeholder="ex: 45,000 DT ou 10,000 €" value={formData.montant} onChange={e => setFormData({...formData, montant: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Statut</label>
            <select value={formData.statut} onChange={e => setFormData({...formData, statut: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
              <option value="En transit">En transit</option>
              <option value="Préparation">Préparation</option>
              <option value="Reçu">Reçu</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Annuler</button>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl transition-colors">Sauvegarder</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
