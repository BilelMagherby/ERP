import React, { useState, useEffect } from 'react';
import { Search, Plus, MapPin, Building, CalendarCheck, FileCheck, Trash2, Edit } from 'lucide-react';
import Modal from '../components/ui/Modal';

const initialProjects = [
  { id: 1, name: "Siège Social Banque ABC", client: "Entreprise Générale S.A.", location: "Lac 2, Tunis", progress: 75, deadline: "15/06/2024", team: "Équipe A", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Villa Résidentielle", client: "Mr. Ahmed", location: "La Marsa", progress: 40, deadline: "30/06/2024", team: "Équipe B", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Hôtel Medina Palace", client: "Groupe Medina", location: "Hammamet", progress: 90, deadline: "28/05/2024", team: "Équipe A", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Rénovation Clinique", client: "Clinique Santé", location: "Centre Ville", progress: 15, deadline: "12/07/2024", team: "Équipe C", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80" },
];

export default function Chantiers() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('marble_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  useEffect(() => {
    localStorage.setItem('marble_projects', JSON.stringify(projects));
  }, [projects]);

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [formData, setFormData] = useState({
    name: '', client: '', location: '', progress: 0, deadline: '', team: 'Équipe A', img: ''
  });

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData(project);
    } else {
      setEditingProject(null);
      setFormData({
        name: '',
        client: '',
        location: '',
        progress: 10,
        deadline: new Date().toLocaleDateString('fr-FR'),
        team: 'Équipe A',
        img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProject) {
      setProjects(projects.map(p => p.id === editingProject.id ? { ...formData, id: p.id } : p));
    } else {
      setProjects([...projects, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet / chantier ?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.client.toLowerCase().includes(search.toLowerCase()) ||
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Chantiers & Projets</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez vos installations sur site et vos équipes de pose.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm shadow-accent-500/20">
          <Plus className="w-4 h-4" /><span>Nouveau Projet</span>
        </button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un projet..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProjects.map(p => (
          <div key={p.id} className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden hover:shadow-md transition-shadow group relative">
            <div className="h-32 relative overflow-hidden">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
              <h3 className="absolute bottom-3 left-4 text-white font-bold text-base leading-tight pr-4">{p.name}</h3>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500"><Building className="w-3.5 h-3.5" /> <span>{p.client}</span></div>
                <div className="flex items-center gap-2 text-xs text-slate-500"><MapPin className="w-3.5 h-3.5" /> <span>{p.location}</span></div>
              </div>
              
              <div className="pt-2">
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span className="text-slate-650">Avancement</span>
                  <span className="text-accent-600">{p.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-accent-500 h-2 rounded-full transition-all duration-300" style={{ width: `${p.progress}%` }}></div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-600">
                <div className="flex items-center gap-1.5 font-medium"><CalendarCheck className="w-4 h-4 text-slate-400" /> {p.deadline}</div>
                <div className="flex items-center gap-1.5 font-bold text-blue-600"><FileCheck className="w-4 h-4" /> {p.team}</div>
              </div>

              <div className="pt-2 flex justify-end gap-1">
                <button onClick={() => handleOpenModal(p)} className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-1.5 text-slate-400 hover:text-danger-600 rounded-lg hover:bg-danger-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500 text-sm bg-white rounded-2xl border border-slate-200">
            Aucun projet ou chantier trouvé.
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingProject ? "Modifier le Projet" : "Nouveau Projet"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom du projet</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Client / Contractant</label>
            <input required type="text" value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Adresse de chantier</label>
            <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Échéance</label>
              <input required type="text" placeholder="JJ/MM/AAAA" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Équipe de Pose</label>
              <select value={formData.team} onChange={e => setFormData({...formData, team: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="Équipe A">Équipe A</option>
                <option value="Équipe B">Équipe B</option>
                <option value="Équipe C">Équipe C</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Progression (%)</label>
              <input required type="number" min="0" max="100" value={formData.progress} onChange={e => setFormData({...formData, progress: parseInt(e.target.value, 10)})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
              <input required type="text" value={formData.img} onChange={e => setFormData({...formData, img: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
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
