import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, LayoutGrid, Trash2, Edit, Minimize2, QrCode } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { cn } from '../lib/utils';

const initialSlabs = [
  { id: 1, name: "Slab Statuario Premium", lot: "L-2024-032", type: "Marbre", qty: "14 tranches", dim: "320x180x2 cm", price: "950 DT/m²", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Noir Absolu Extra", lot: "L-2024-031", type: "Granit", qty: "8 tranches", dim: "300x160x3 cm", price: "780 DT/m²", img: "https://images.unsplash.com/photo-1596401057633-54a20b72a8cb?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Calacatta Gold Bookmatch", lot: "L-2024-030", type: "Quartz", qty: "12 tranches", dim: "310x150x2 cm", price: "1100 DT/m²", img: "https://images.unsplash.com/photo-1596401057864-168aeb1d7405?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Beige Royal Selection", lot: "L-2024-029", type: "Marbre", qty: "6 tranches", dim: "280x140x2 cm", price: "620 DT/m²", img: "https://images.unsplash.com/photo-1588623696230-fba841b55928?auto=format&fit=crop&w=400&q=80" },
];

export default function Gallery() {
  const [slabs, setSlabs] = useState(() => {
    const saved = localStorage.getItem('marble_slabs');
    return saved ? JSON.parse(saved) : initialSlabs;
  });

  useEffect(() => {
    localStorage.setItem('marble_slabs', JSON.stringify(slabs));
  }, [slabs]);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlab, setEditingSlab] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedQr, setSelectedQr] = useState(null);

  const [formData, setFormData] = useState({
    name: '', lot: '', type: 'Marbre', qty: '', dim: '', price: '', img: ''
  });

  const handleOpenModal = (slab = null) => {
    if (slab) {
      setEditingSlab(slab);
      setFormData(slab);
    } else {
      setEditingSlab(null);
      setFormData({
        name: '', lot: `L-2024-${Math.floor(Math.random() * 900 + 100)}`, type: 'Marbre', qty: '10 tranches', dim: '300x170x2 cm', price: '800 DT/m²', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSlab(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingSlab) {
      setSlabs(slabs.map(s => s.id === editingSlab.id ? { ...formData, id: s.id } : s));
    } else {
      setSlabs([...slabs, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tranche de la galerie ?')) {
      setSlabs(slabs.filter(s => s.id !== id));
    }
  };

  const filteredSlabs = slabs.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.lot.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'Tous' || s.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Galerie de Slabs (Tranches)</h2>
          <p className="text-sm text-slate-500 mt-1">Visualisez vos lots de tranches de pierre haute définition et gérez leurs QR Codes.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Ajouter un Slab</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher par nom, lot..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {['Tous', 'Marbre', 'Granit', 'Quartz'].map(type => (
            <button 
              key={type}
              onClick={() => setTypeFilter(type)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-semibold transition-colors border",
                typeFilter === type 
                  ? "bg-primary-900 border-primary-900 text-white" 
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSlabs.map(slab => (
          <div key={slab.id} className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden hover:shadow-lg transition-all group relative">
            <div className="h-52 overflow-hidden relative cursor-pointer" onClick={() => setSelectedImage(slab.img)}>
              <img src={slab.img} alt={slab.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-800 px-3 py-1.5 rounded-xl shadow-sm">Agrandir</span>
              </div>
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
                  {slab.type}
                </span>
                <span className="bg-primary-900/90 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">
                  {slab.dim}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-accent-500 transition-colors">{slab.name}</h3>
                <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{slab.lot}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                <span>Qté: <strong className="text-slate-700">{slab.qty}</strong></span>
                <span>Prix: <strong className="text-accent-600">{slab.price}</strong></span>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100 justify-end">
                <button 
                  onClick={() => setSelectedQr(slab)}
                  className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1 text-[11px] font-semibold"
                  title="Générer QR Code"
                >
                  <QrCode className="w-4 h-4" /> QR Code
                </button>
                <button 
                  onClick={() => handleOpenModal(slab)}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Modifier"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={(e) => handleDelete(slab.id, e)}
                  className="p-1.5 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-2xl">
            <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors">
              <Minimize2 className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="Preview" className="w-full h-full object-contain max-h-[85vh] rounded-2xl" />
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {selectedQr && (
        <Modal isOpen={!!selectedQr} onClose={() => setSelectedQr(null)} title={`QR Code Lot - ${selectedQr.lot}`}>
          <div className="flex flex-col items-center justify-center p-6 space-y-4">
            <div className="border border-slate-200 p-4 rounded-2xl bg-white shadow-inner">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=MARBLEPRO-SLAB-${selectedQr.id}`} 
                alt="QR Code" 
                className="w-44 h-44" 
              />
            </div>
            <div className="text-center">
              <h4 className="font-bold text-slate-800">{selectedQr.name}</h4>
              <p className="text-xs text-slate-500 mt-1">Lot: {selectedQr.lot} | {selectedQr.dim}</p>
            </div>
            <button 
              onClick={() => {
                alert("Simulated QR code printing/downloading!");
                setSelectedQr(null);
              }}
              className="w-full bg-primary-900 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-primary-800 transition-colors"
            >
              Imprimer l'étiquette
            </button>
          </div>
        </Modal>
      )}

      {/* Slab Add/Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingSlab ? "Modifier le Slab" : "Nouveau Slab"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Désignation / Nom</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Famille</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Marbre">Marbre</option>
                <option value="Granit">Granit</option>
                <option value="Quartz">Quartz</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Numéro de Lot</label>
              <input required type="text" value={formData.lot} onChange={e => setFormData({...formData, lot: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantité (Pcs)</label>
              <input required type="text" value={formData.qty} onChange={e => setFormData({...formData, qty: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Dimensions</label>
              <input required type="text" value={formData.dim} onChange={e => setFormData({...formData, dim: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prix de vente</label>
              <input required type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">URL Image (Tranche HD)</label>
            <input required type="text" value={formData.img} onChange={e => setFormData({...formData, img: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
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
