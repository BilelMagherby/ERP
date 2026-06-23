import React, { useState, useEffect } from 'react';
import { Package, Search, Plus, Filter, Trash2, Edit, AlertTriangle } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { cn } from '../lib/utils';

const initialStock = [
  { id: 1, name: "Bloc Marbre Statuario", sku: "BL-STAT-001", type: "Bloc Raw", qty: "45 tons", price: "24,000 DT", location: "Dépôt A - Zone 1", threshold: 10 },
  { id: 2, name: "Slab Granit Noir Absolu 2cm", sku: "SL-NABS-002", type: "Tranches", qty: "120 m²", price: "780 DT/m²", location: "Dépôt A - Zone 3", threshold: 50 },
  { id: 3, name: "Quartz Calacatta Gold 2cm", sku: "SL-QCAL-003", type: "Tranches", qty: "340 m²", price: "950 DT/m²", location: "Dépôt B - Hall A", threshold: 100 },
  { id: 4, name: "Colle Marbre Spéciale 25kg", sku: "ACC-COL-004", type: "Accessoires", qty: "5 sacs", price: "45 DT", location: "Rayon Outillage", threshold: 20 },
  { id: 5, name: "Abrasif Polissage Grain 400", sku: "ACC-ABR-005", type: "Accessoires", qty: "18 pcs", price: "18 DT", location: "Rayon Outillage", threshold: 10 },
];

export default function Stock() {
  const [stock, setStock] = useState(() => {
    const saved = localStorage.getItem('marble_stock_inventaire');
    return saved ? JSON.parse(saved) : initialStock;
  });

  useEffect(() => {
    localStorage.setItem('marble_stock_inventaire', JSON.stringify(stock));
  }, [stock]);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', sku: '', type: 'Tranches', qty: '', price: '', location: '', threshold: 10
  });

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({
        name: '', sku: `SKU-${Date.now().toString().slice(-6)}`, type: 'Tranches', qty: '', price: '', location: '', threshold: 10
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      setStock(stock.map(item => item.id === editingItem.id ? { ...formData, id: item.id } : item));
    } else {
      setStock([...stock, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article du stock ?')) {
      setStock(stock.filter(item => item.id !== id));
    }
  };

  const filteredStock = stock.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'Tous' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getQtyNumber = (qtyStr) => {
    const match = qtyStr.match(/^(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Stock & Inventaire Général</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez le niveau de stock physique, les emplacements et les alertes d'approvisionnement.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Ajouter un Article</span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Articles</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">{stock.length}</h3>
          </div>
          <div className="bg-indigo-500/10 p-3 rounded-xl text-indigo-500"><Package className="w-6 h-6" /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Tranches & Mètres Carrés</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mt-1">
              {stock.filter(i => i.type === 'Tranches').reduce((acc, curr) => acc + getQtyNumber(curr.qty), 0)} m²
            </h3>
          </div>
          <div className="bg-success-500/10 p-3 rounded-xl text-success-500"><Package className="w-6 h-6" /></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Alertes Réapprovisionnement</p>
            <h3 className="text-2xl font-extrabold text-danger-500 mt-1">
              {stock.filter(i => getQtyNumber(i.qty) <= i.threshold).length}
            </h3>
          </div>
          <div className="bg-danger-500/10 p-3 rounded-xl text-danger-500"><AlertTriangle className="w-6 h-6" /></div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200/60">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher par nom, SKU..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {['Tous', 'Tranches', 'Bloc Raw', 'Accessoires'].map(type => (
            <button 
              key={type}
              onClick={() => setTypeFilter(type)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all",
                typeFilter === type 
                  ? "bg-primary-900 border-primary-900 text-white" 
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Désignation</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">SKU</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Type</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Emplacement</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-right">Prix</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Quantité</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStock.map((item) => {
                const qtyVal = getQtyNumber(item.qty);
                const isAlert = qtyVal <= item.threshold;
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        {item.name}
                        {isAlert && (
                          <span className="bg-danger-500/10 text-danger-500 text-[9px] px-1.5 py-0.5 rounded font-bold flex items-center gap-0.5">
                            <AlertTriangle className="w-2.5 h-2.5" /> Seuil Bas
                          </span>
                        )}
                      </p>
                    </td>
                    <td className="py-4 px-6 text-xs font-mono text-slate-500">{item.sku}</td>
                    <td className="py-4 px-6 text-sm text-slate-600">{item.type}</td>
                    <td className="py-4 px-6 text-xs text-slate-500">{item.location}</td>
                    <td className="py-4 px-6 text-sm font-bold text-slate-850 text-right">{item.price}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={cn(
                        "text-sm font-bold px-2.5 py-1 rounded-md", 
                        isAlert ? "bg-danger-500/15 text-danger-600" : "bg-slate-100 text-slate-700"
                      )}>
                        {item.qty}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleOpenModal(item)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="p-1.5 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredStock.length === 0 && (
                <tr><td colSpan="7" className="text-center py-8 text-slate-500 text-sm">Aucun article trouvé.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingItem ? "Modifier Article Stock" : "Nouvel Article Stock"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Désignation de l'article</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Type d'article</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Tranches">Tranches (m²)</option>
                <option value="Bloc Raw">Bloc Raw (tonnes)</option>
                <option value="Accessoires">Accessoires (unités)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">SKU Code</label>
              <input required type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantité (ex: 20 m²)</label>
              <input required type="text" placeholder="20 m² ou 15 sacs" value={formData.qty} onChange={e => setFormData({...formData, qty: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prix Unitaire</label>
              <input required type="text" placeholder="780 DT" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Seuil Alerte (Numéro)</label>
              <input required type="number" value={formData.threshold} onChange={e => setFormData({...formData, threshold: parseInt(e.target.value, 10)})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Emplacement de stockage</label>
            <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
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
