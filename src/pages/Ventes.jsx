import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, FileText, Download, Trash2, Edit } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialSales = [
  { id: "CMD-2024-105", client: "Société ABC", date: "23/05/2024", amount: "45,000 DT", status: "Payé", paymentMethod: "Virement" },
  { id: "CMD-2024-104", client: "SARL Construct", date: "22/05/2024", amount: "12,500 DT", status: "En attente", paymentMethod: "Chèque" },
  { id: "CMD-2024-103", client: "Mr. Ahmed", date: "21/05/2024", amount: "8,200 DT", status: "Payé", paymentMethod: "Espèces" },
  { id: "CMD-2024-102", client: "Promo XYZ", date: "20/05/2024", amount: "65,000 DT", status: "Partiel", paymentMethod: "Traite" },
  { id: "CMD-2024-101", client: "Mme. Leila", date: "19/05/2024", amount: "3,400 DT", status: "Payé", paymentMethod: "Carte" },
];

export default function Ventes() {
  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('marble_sales');
    return saved ? JSON.parse(saved) : initialSales;
  });

  useEffect(() => {
    localStorage.setItem('marble_sales', JSON.stringify(sales));
  }, [sales]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tous');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSale, setEditingSale] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  
  const [formData, setFormData] = useState({
    id: '', client: '', date: '', amount: '', status: 'Payé', paymentMethod: 'Espèces'
  });

  const handleOpenModal = (sale = null) => {
    if (sale) {
      setEditingSale(sale);
      setFormData(sale);
    } else {
      setEditingSale(null);
      const today = new Date().toLocaleDateString('fr-FR');
      setFormData({
        id: `CMD-2024-${Math.floor(Math.random() * 900 + 106)}`,
        client: '',
        date: today,
        amount: '',
        status: 'Payé',
        paymentMethod: 'Virement'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSale(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normalize format
    let amt = formData.amount;
    if (!amt.includes('DT')) {
      amt = `${amt} DT`;
    }
    const dataToSave = { ...formData, amount: amt };

    if (editingSale) {
      setSales(sales.map(s => s.id === editingSale.id ? dataToSave : s));
    } else {
      setSales([dataToSave, ...sales]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette vente ?')) {
      setSales(sales.filter(s => s.id !== id));
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sales, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "ventes_marble_pro.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const filteredSales = sales.filter(s => {
    const matchesSearch = s.client.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'Tous' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Historique des Ventes</h2>
          <p className="text-sm text-slate-500 mt-1">Consultez toutes vos commandes et factures de vente.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Nouvelle Vente</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher une commande..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all placeholder:text-slate-400" 
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={statusFilter} 
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-white border border-slate-200 text-xs rounded-xl px-3 py-2 outline-none font-semibold text-slate-600"
            >
              <option value="Tous">Tous les statuts</option>
              <option value="Payé">Payé</option>
              <option value="Partiel">Partiel</option>
              <option value="En attente">En attente</option>
            </select>
            <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              <Download className="w-4 h-4" /><span>Exporter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Réf. Commande</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Client</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Date</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase">Méthode</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-right">Montant</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Statut</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSales.map((sale, i) => (
                <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="py-4 px-6 text-sm font-bold text-slate-800">{sale.id}</td>
                  <td className="py-4 px-6 text-sm font-medium text-slate-700">{sale.client}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">{sale.date}</td>
                  <td className="py-4 px-6 text-sm text-slate-600">{sale.paymentMethod}</td>
                  <td className="py-4 px-6 text-sm font-bold text-slate-800 text-right">{sale.amount}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={cn(
                      "text-[10px] font-bold px-2.5 py-1 rounded-md",
                      sale.status === "Payé" ? "bg-success-500/10 text-success-500" :
                      sale.status === "Partiel" ? "bg-accent-500/10 text-accent-600" :
                      "bg-danger-500/10 text-danger-500"
                    )}>{sale.status}</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => setSelectedInvoice(sale)} className="p-1.5 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors" title="Facture / Ticket">
                        <FileText className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleOpenModal(sale)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Modifier">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(sale.id)} className="p-1.5 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors" title="Supprimer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSales.length === 0 && (
                <tr><td colSpan="7" className="text-center py-8 text-slate-500 text-sm">Aucune vente enregistrée.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingSale ? "Modifier la Vente" : "Nouvelle Vente"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Référence Commande</label>
              <input required type="text" value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
              <input required type="text" placeholder="JJ/MM/AAAA" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom du Client</label>
            <input required type="text" value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Montant (DT)</label>
              <input required type="text" placeholder="12500" value={formData.amount.replace(' DT', '')} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mode de Paiement</label>
              <select value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Virement">Virement</option>
                <option value="Espèces">Espèces</option>
                <option value="Chèque">Chèque</option>
                <option value="Traite">Traite</option>
                <option value="Carte">Carte</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Statut</label>
            <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
              <option value="Payé">Payé</option>
              <option value="Partiel">Partiel</option>
              <option value="En attente">En attente</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Annuler</button>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl transition-colors">Sauvegarder</button>
          </div>
        </form>
      </Modal>

      {/* Invoice Detail Modal */}
      {selectedInvoice && (
        <Modal isOpen={!!selectedInvoice} onClose={() => setSelectedInvoice(null)} title={`Détail Facture - ${selectedInvoice.id}`}>
          <div className="space-y-4 text-slate-700 text-xs">
            <div className="text-center pb-4 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-800">MARBLE PRO Industries</h3>
              <p className="text-[10px] text-slate-500 mt-0.5">Showroom Charguia 2, Tunis</p>
              <p className="text-[10px] text-slate-400">MF: 1234567X/A/M/000</p>
            </div>
            <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border">
              <div className="flex justify-between"><span><strong>Facture N°:</strong> {selectedInvoice.id}</span><span><strong>Date:</strong> {selectedInvoice.date}</span></div>
              <div><strong>Client:</strong> {selectedInvoice.client}</div>
              <div><strong>Mode de Paiement:</strong> {selectedInvoice.paymentMethod}</div>
              <div><strong>Statut:</strong> <span className="font-bold text-success-600 bg-success-500/10 px-2 py-0.5 rounded">{selectedInvoice.status}</span></div>
            </div>
            
            <table className="w-full text-left border-collapse mt-4">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="pb-2">Description</th>
                  <th className="pb-2 text-right">Qté</th>
                  <th className="pb-2 text-right">Prix HT</th>
                  <th className="pb-2 text-right">Total HT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 font-medium text-slate-800">Prestation de marbrerie sur mesure (Statuario/Granit)</td>
                  <td className="py-2.5 text-right font-mono">1</td>
                  <td className="py-2.5 text-right font-mono">{(parseFloat(selectedInvoice.amount.replace(/[^\d]/g, '')) / 1.19 || 0).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} DT</td>
                  <td className="py-2.5 text-right font-mono">{(parseFloat(selectedInvoice.amount.replace(/[^\d]/g, '')) / 1.19 || 0).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} DT</td>
                </tr>
              </tbody>
            </table>

            <div className="pt-4 border-t border-slate-100 space-y-1.5 text-right max-w-xs ml-auto text-[11px]">
              <div className="flex justify-between"><span>Sous-total HT:</span><span className="font-mono">{(parseFloat(selectedInvoice.amount.replace(/[^\d]/g, '')) / 1.19 || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT</span></div>
              <div className="flex justify-between"><span>TVA (19%):</span><span className="font-mono">{(parseFloat(selectedInvoice.amount.replace(/[^\d]/g, '')) - (parseFloat(selectedInvoice.amount.replace(/[^\d]/g, '')) / 1.19) || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT</span></div>
              <div className="flex justify-between font-bold text-slate-900 text-xs pt-2 border-t"><span>Net à Payer (TTC):</span><span className="font-mono text-accent-600">{selectedInvoice.amount}</span></div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-2">
              <button 
                type="button"
                onClick={() => { alert('Impression du PDF lancée !'); setSelectedInvoice(null); }}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold border flex items-center justify-center gap-1.5"
              >
                Imprimer
              </button>
              <button 
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="flex-1 bg-primary-900 hover:bg-primary-800 text-white py-2.5 rounded-xl font-bold"
              >
                Fermer
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
