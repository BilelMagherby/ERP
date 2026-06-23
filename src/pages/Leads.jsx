import React, { useState, useEffect } from 'react';
import { UserSquare2, Search, Plus, MoreHorizontal, Edit, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialLeads = [
  { id: 1, name: "Projet Villa Gammarth", client: "Mr. Slim", value: "25,000 DT", status: "devis", phone: "+216 98 444 555", stone: "Marbre Statuario" },
  { id: 2, name: "Appartements Lac 1", client: "Société Batiment S.A.", value: "110,000 DT", status: "negociation", phone: "+216 20 111 222", stone: "Quartz Calacatta" },
  { id: 3, name: "Showroom Carthage", client: "Mme. Fatma", value: "15,000 DT", status: "contact", phone: "+216 99 777 888", stone: "Marbre Beige Royal" },
  { id: 4, name: "Revêtement Escalier", client: "Mr. Youssef", value: "8,500 DT", status: "contact", phone: "+216 50 333 444", stone: "Granit Noir Absolu" },
];

const columns = [
  { id: 'contact', title: 'Premier Contact', color: 'bg-slate-100/80 border-slate-200' },
  { id: 'devis', title: 'Devis Envoyé', color: 'bg-blue-50/50 border-blue-100 text-blue-700' },
  { id: 'negociation', title: 'Négociation', color: 'bg-amber-50/50 border-amber-100 text-amber-700' },
];

export default function Leads() {
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem('marble_leads');
    return saved ? JSON.parse(saved) : initialLeads;
  });

  useEffect(() => {
    localStorage.setItem('marble_leads', JSON.stringify(leads));
  }, [leads]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [formData, setFormData] = useState({ name: '', client: '', value: '', status: 'contact', phone: '', stone: '' });
  const [search, setSearch] = useState('');

  const handleOpenModal = (lead = null) => {
    if (lead) {
      setEditingLead(lead);
      setFormData(lead);
    } else {
      setEditingLead(null);
      setFormData({ name: '', client: '', value: '', status: 'contact', phone: '', stone: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLead(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingLead) {
      setLeads(leads.map(l => l.id === editingLead.id ? { ...formData, id: l.id } : l));
    } else {
      setLeads([...leads, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce prospect ?')) {
      setLeads(leads.filter(l => l.id !== id));
    }
  };

  const moveLead = (id, direction) => {
    const statusOrder = ['contact', 'devis', 'negociation'];
    setLeads(leads.map(lead => {
      if (lead.id === id) {
        const currIndex = statusOrder.indexOf(lead.status);
        let nextIndex = currIndex + direction;
        if (nextIndex >= 0 && nextIndex < statusOrder.length) {
          return { ...lead, status: statusOrder[nextIndex] };
        }
      }
      return lead;
    }));
  };

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.client.toLowerCase().includes(search.toLowerCase()) ||
    l.stone.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Pipeline des Prospects (Leads)</h2>
          <p className="text-sm text-slate-500 mt-1">Suivez les opportunités commerciales de premier contact à la négociation.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Nouveau Lead</span>
        </button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher par nom, client, pierre..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map(col => {
          const colLeads = filteredLeads.filter(l => l.status === col.id);
          return (
            <div key={col.id} className={cn("rounded-2xl p-4 border flex flex-col min-h-[500px]", col.color)}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  {col.title} 
                  <span className="text-xs bg-slate-200/60 text-slate-600 px-2 py-0.5 rounded-full">{colLeads.length}</span>
                </h3>
              </div>

              <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-1">
                {colLeads.map(lead => (
                  <div key={lead.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-accent-500/40 transition-all group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-slate-800 text-sm">{lead.name}</h4>
                      <div className="flex gap-1">
                        <button onClick={() => handleOpenModal(lead)} className="p-1 text-slate-400 hover:text-blue-600 rounded">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDelete(lead.id)} className="p-1 text-slate-400 hover:text-danger-600 rounded">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 font-medium mb-1">Client: {lead.client}</p>
                    <p className="text-xs text-slate-500 mb-2">Matériau: {lead.stone}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                      <span className="font-bold text-accent-600">{lead.value}</span>
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => moveLead(lead.id, -1)} 
                          disabled={lead.status === 'contact'}
                          className="p-1 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 rounded text-slate-500"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => moveLead(lead.id, 1)} 
                          disabled={lead.status === 'negociation'}
                          className="p-1 bg-slate-50 hover:bg-slate-100 disabled:opacity-30 rounded text-slate-500"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {colLeads.length === 0 && (
                  <div className="text-center py-8 text-xs text-slate-400 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                    Aucun lead dans cette colonne
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingLead ? "Modifier Lead" : "Nouveau Lead"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom du projet / opportunité</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom du client</label>
            <input required type="text" value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
              <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pierre / Matériau</label>
              <input type="text" value={formData.stone} onChange={e => setFormData({...formData, stone: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Valeur estimée</label>
              <input required type="text" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Statut initial</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="contact">Premier Contact</option>
                <option value="devis">Devis Envoyé</option>
                <option value="negociation">Négociation</option>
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
