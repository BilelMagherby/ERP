import React, { useState, useEffect } from 'react';
import { Truck, MapPin, Calendar, CheckCircle2, Search, Plus, Trash2, Edit } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialDeliveries = [
  { id: "LIV-2024-405", client: "Société ABC", address: "Zone Industrielle, Ben Arous", date: "24/05/2024 10:00", driver: "Karim B.", status: "En route", items: "12 Tranches Marbre Statuario" },
  { id: "LIV-2024-404", client: "Mr. Ahmed", address: "La Marsa, Tunis", date: "23/05/2024 14:30", driver: "Sami T.", status: "Livré", items: "Plan de travail Cuisine Quartz + Vasque" },
  { id: "LIV-2024-403", client: "SARL Construct", address: "Centre Ville, Tunis", date: "23/05/2024 09:00", driver: "Ali M.", status: "Livré", items: "Revêtement sol Granit Noir (150m²)" },
  { id: "LIV-2024-402", client: "Hôtel Medina Palace", address: "Hammamet", date: "25/05/2024 08:00", driver: "Karim B.", status: "Planifié", items: "Revêtement Façade Beige Royal" },
];

export default function Livraisons() {
  const [deliveries, setDeliveries] = useState(() => {
    const saved = localStorage.getItem('marble_deliveries');
    return saved ? JSON.parse(saved) : initialDeliveries;
  });

  useEffect(() => {
    localStorage.setItem('marble_deliveries', JSON.stringify(deliveries));
  }, [deliveries]);

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDelivery, setEditingDelivery] = useState(null);

  const [formData, setFormData] = useState({
    id: '', client: '', address: '', date: '', driver: 'Karim B.', status: 'Planifié', items: ''
  });

  const handleOpenModal = (delivery = null) => {
    if (delivery) {
      setEditingDelivery(delivery);
      setFormData(delivery);
    } else {
      setEditingDelivery(null);
      const nextId = Math.floor(Math.random() * 900 + 406);
      setFormData({
        id: `LIV-2024-${nextId}`,
        client: '',
        address: '',
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        driver: 'Karim B.',
        status: 'Planifié',
        items: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDelivery(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingDelivery) {
      setDeliveries(deliveries.map(d => d.id === editingDelivery.id ? formData : d));
    } else {
      setDeliveries([formData, ...deliveries]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette livraison ?')) {
      setDeliveries(deliveries.filter(d => d.id !== id));
    }
  };

  const filteredDeliveries = deliveries.filter(d => 
    d.client.toLowerCase().includes(search.toLowerCase()) ||
    d.id.toLowerCase().includes(search.toLowerCase()) ||
    d.driver.toLowerCase().includes(search.toLowerCase()) ||
    d.items.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Logistique & Livraisons</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez le planning des camions et le statut des expéditions.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" /><span>Planifier Livraison</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[450px]">
        {/* Map Simulation */}
        <div className="bg-slate-200 rounded-2xl border border-slate-350 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-slate-900/10"></div>
          <div className="z-10 text-center bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-slate-200 max-w-sm shadow-md">
            <MapPin className="w-10 h-10 text-accent-500 mx-auto mb-2 animate-bounce" />
            <h4 className="text-slate-800 font-bold text-base">Carte Logistique Active</h4>
            <p className="text-xs text-slate-500 mt-1">Simulation GPS temps réel de la flotte en Tunisie.</p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-around text-xs font-semibold text-slate-650">
              <div>🚗 2 En route</div>
              <div>📍 4 Livrées</div>
            </div>
          </div>
        </div>

        {/* List of deliveries */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col max-h-[60vh] md:max-h-[500px]">
          <div className="p-4 border-b border-slate-100 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Rechercher par client, chauffeur, contenu..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500/20" 
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
            {filteredDeliveries.map(liv => (
              <div key={liv.id} className="border border-slate-200 rounded-xl p-4 hover:border-accent-500/50 hover:shadow-sm transition-all group relative">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{liv.id}</h4>
                    <p className="text-[12px] font-bold text-slate-500 mt-0.5">{liv.client}</p>
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold px-2.5 py-1 rounded-md",
                    liv.status === "Livré" ? "bg-success-500/10 text-success-500" :
                    liv.status === "En route" ? "bg-blue-500/10 text-blue-600" : "bg-slate-100 text-slate-500"
                  )}>{liv.status}</span>
                </div>
                <div className="space-y-2 text-[11px] text-slate-600 mb-4">
                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-450" /> {liv.address}</div>
                  <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-slate-450" /> {liv.date}</div>
                  <div className="flex items-center gap-2"><Truck className="w-3.5 h-3.5 text-slate-450" /> Chauffeur: <strong className="text-slate-800">{liv.driver}</strong></div>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg text-xs font-semibold text-slate-700 mb-3">Contenu : {liv.items}</div>
                <div className="flex justify-end gap-1.5 pt-2 border-t border-slate-100">
                  <button onClick={() => handleOpenModal(liv)} className="p-1 text-slate-400 hover:text-blue-600 rounded hover:bg-blue-50 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(liv.id)} className="p-1 text-slate-400 hover:text-danger-600 rounded hover:bg-danger-50 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {filteredDeliveries.length === 0 && (
              <div className="text-center py-12 text-slate-450 text-xs">
                Aucune livraison planifiée.
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingDelivery ? "Modifier la Livraison" : "Planifier une Livraison"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Réf Livraison</label>
              <input required type="text" value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date & Heure</label>
              <input required type="text" placeholder="ex: 24/05/2024 10:00" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Client</label>
            <input required type="text" value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Adresse de livraison</label>
            <input required type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Contenu / Marchandise</label>
            <input required type="text" placeholder="ex: 10 Tranches Marbre Statuario" value={formData.items} onChange={e => setFormData({...formData, items: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Chauffeur</label>
              <select value={formData.driver} onChange={e => setFormData({...formData, driver: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Karim B.">Karim B.</option>
                <option value="Sami T.">Sami T.</option>
                <option value="Ali M.">Ali M.</option>
                <option value="Non assigné">Non assigné</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Statut</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Planifié">Planifié</option>
                <option value="En route">En route</option>
                <option value="Livré">Livré</option>
              </select>
            </div>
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
