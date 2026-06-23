import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, Clock, FileText, Plus, Trash2, Edit } from 'lucide-react';
import Modal from '../components/ui/Modal';

const initialEmployes = [
  { id: 1, nom: "Karim Ben Salah", role: "Chauffeur", dep: "Logistique", tel: "98 111 222", status: "Présent", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { id: 2, nom: "Amira Trabelsi", role: "Comptable", dep: "Finance", tel: "99 222 333", status: "Présent", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { id: 3, nom: "Sami Mansour", role: "Tailleur de Pierre", dep: "Atelier", tel: "22 333 444", status: "Congé", img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
  { id: 4, nom: "Ali Gharbi", role: "Chef d'équipe", dep: "Chantier", tel: "55 444 555", status: "Présent", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
];

export default function RH() {
  const [employes, setEmployes] = useState(() => {
    const saved = localStorage.getItem('marble_employees');
    return saved ? JSON.parse(saved) : initialEmployes;
  });

  useEffect(() => {
    localStorage.setItem('marble_employees', JSON.stringify(employes));
  }, [employes]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState(null);
  
  const [formData, setFormData] = useState({
    nom: '', role: '', dep: 'Atelier', tel: '', status: 'Présent', img: ''
  });

  const handleOpenModal = (emp = null) => {
    if (emp) {
      setEditingEmp(emp);
      setFormData(emp);
    } else {
      setEditingEmp(null);
      setFormData({
        nom: '',
        role: '',
        dep: 'Atelier',
        tel: '',
        status: 'Présent',
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmp(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmp) {
      setEmployes(employes.map(emp => emp.id === editingEmp.id ? { ...formData, id: emp.id } : emp));
    } else {
      setEmployes([...employes, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet employé de la base RH ?')) {
      setEmployes(employes.filter(emp => emp.id !== id));
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ressources Humaines</h2>
          <p className="text-sm text-slate-500 mt-1">Annuaire des employés, présences et documents RH.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" />
          <span>Nouvel Employé</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {employes.map(emp => (
          <div key={emp.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-all relative group">
            <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => handleOpenModal(emp)} className="p-1 text-slate-400 hover:text-blue-600 rounded bg-slate-50 border">
                <Edit className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => handleDelete(emp.id)} className="p-1 text-slate-400 hover:text-danger-600 rounded bg-slate-50 border">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            
            <div className="relative inline-block mb-4">
              <img src={emp.img} alt={emp.nom} className="w-20 h-20 rounded-full object-cover border-4 border-slate-50 shadow-inner" />
              <div className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${emp.status === 'Présent' ? 'bg-success-500' : 'bg-amber-500'}`}></div>
            </div>
            <h3 className="font-bold text-slate-800 text-base leading-tight">{emp.nom}</h3>
            <p className="text-xs font-semibold text-accent-600 mb-1 mt-0.5">{emp.role}</p>
            <p className="text-[10px] text-slate-500 mb-4">{emp.dep}</p>
            
            <div className="flex justify-center gap-2 border-t border-slate-100 pt-4">
              <a href={`tel:${emp.tel}`} className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Appeler">
                <Phone className="w-4 h-4" />
              </a>
              <button onClick={() => alert(`Simulated emailing to: ${emp.nom.toLowerCase().replace(' ', '.')}@marblepro.com`)} className="p-2 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors" title="Message">
                <Mail className="w-4 h-4" />
              </button>
              <button onClick={() => alert(`Simulated downloading contract sheet for: ${emp.nom}`)} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors" title="Contrat">
                <FileText className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {employes.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500 text-sm bg-white rounded-2xl border border-slate-200">
            Aucun employé enregistré.
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingEmp ? "Modifier la Fiche Employé" : "Nouvel Employé"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
            <input required type="text" value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Rôle / Poste</label>
              <input required type="text" placeholder="ex: Tailleur de pierre" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Département</label>
              <select value={formData.dep} onChange={e => setFormData({...formData, dep: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Atelier">Atelier & Production</option>
                <option value="Logistique">Logistique & Livraisons</option>
                <option value="Chantier">Chantiers & Pose</option>
                <option value="Finance">Finance & Compta</option>
                <option value="Administration">Administration & Ventes</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
              <input required type="text" value={formData.tel} onChange={e => setFormData({...formData, tel: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Statut Présence</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Présent">Présent</option>
                <option value="Congé">Congé</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">URL Photo Profil</label>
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
