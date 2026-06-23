import React, { useState, useEffect } from 'react';
import { Plus, MoreHorizontal, Settings2, Hammer, Trash2, Edit, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialTasks = [
  { id: 1, ref: "ORD-2024-89", name: "Découpe Escalier Villa", client: "Mr. Ahmed", material: "Marbre Statuario", machine: "Scie à pont #1", due: "Aujourd'hui", status: "todo" },
  { id: 2, ref: "ORD-2024-90", name: "Plan de travail Cuisine", client: "Mme. Samira", material: "Quartz Calacatta", machine: "Débiteuse", due: "Demain", status: "todo" },
  { id: 3, ref: "ORD-2024-88", name: "Revêtement Façade", client: "SARL Construct", material: "Granit Gris", machine: "Polisseuse automatique", due: "Aujourd'hui", status: "progress" },
  { id: 4, ref: "ORD-2024-87", name: "Vasque sur mesure", client: "Hôtel Medina", material: "Marbre Noir Marquina", machine: "CNC Commandes Numériques", due: "Hier", status: "done" }
];

export default function Production() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('marble_production_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('marble_production_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const [formData, setFormData] = useState({
    ref: '', name: '', client: '', material: '', machine: '', due: '', status: 'todo'
  });

  const handleOpenModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData(task);
    } else {
      setEditingTask(null);
      const nextNum = Math.floor(Math.random() * 900 + 91);
      setFormData({
        ref: `ORD-2024-${nextNum}`,
        name: '',
        client: '',
        material: '',
        machine: 'Scie à pont #1',
        due: 'Aujourd\'hui',
        status: 'todo'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? formData : t));
    } else {
      setTasks([...tasks, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (confirm('Êtes-vous sûr de vouloir supprimer cet ordre de fabrication ?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const moveTask = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const columns = [
    { id: "todo", title: "À faire", color: "bg-slate-100", text: "text-slate-700" },
    { id: "progress", title: "En cours", color: "bg-blue-500/10 border border-blue-500/20", text: "text-blue-700" },
    { id: "done", title: "Terminé", color: "bg-success-500/10 border border-success-500/20", text: "text-success-700" }
  ];

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 h-[85vh] flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Atelier & Production</h2>
          <p className="text-sm text-slate-500 mt-1">Suivi des ordres de fabrication par machine et statut.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleOpenModal()} className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-sm shadow-accent-500/20">
            <Plus className="w-4 h-4" /><span>Nouvel Ordre</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-y-auto md:overflow-y-hidden pb-4">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          return (
            <div key={col.id} className={cn("flex-1 rounded-2xl p-4 flex flex-col min-h-[350px] md:h-full overflow-hidden", col.color)}>
              <div className="flex items-center justify-between mb-4 px-2 flex-shrink-0">
                <h3 className={cn("font-bold text-sm", col.text)}>
                  {col.title} 
                  <span className="ml-2 text-xs bg-white/70 px-2 py-0.5 rounded-full font-bold text-slate-700">{colTasks.length}</span>
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2 pb-6">
                {colTasks.map(task => (
                  <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/50 hover:border-accent-500 hover:shadow-md transition-all group relative">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold bg-slate-105 text-slate-500 px-2 py-1 rounded">{task.ref}</span>
                      <span className={cn("text-[10px] font-bold px-2 py-1 rounded", task.due === "Aujourd'hui" ? "text-danger-500 bg-danger-500/10" : "text-slate-500 bg-slate-100")}>{task.due}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm mb-1">{task.name}</h4>
                    <p className="text-[11px] text-slate-500 mb-3">{task.client}</p>
                    
                    <div className="space-y-1.5 mb-4 border-t border-slate-100 pt-3">
                      <p className="text-xs font-semibold text-slate-700">{task.material}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5"><Hammer className="w-3.5 h-3.5" /> {task.machine}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      <div className="flex gap-1.5">
                        <button onClick={() => handleOpenModal(task)} className="p-1 text-slate-400 hover:text-blue-600 rounded">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={(e) => handleDelete(task.id, e)} className="p-1 text-slate-400 hover:text-danger-600 rounded">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        {col.id !== 'todo' && (
                          <button 
                            onClick={() => moveTask(task.id, col.id === 'done' ? 'progress' : 'todo')} 
                            className="p-1 bg-slate-50 hover:bg-slate-100 rounded text-slate-500"
                            title="Reculer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {col.id !== 'done' && (
                          <button 
                            onClick={() => moveTask(task.id, col.id === 'todo' ? 'progress' : 'done')} 
                            className="p-1 bg-slate-50 hover:bg-slate-100 rounded text-slate-500"
                            title="Avancer"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div className="text-center py-8 text-xs text-slate-400 bg-white/30 border border-dashed border-slate-200/50 rounded-xl">
                    Aucune tâche
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingTask ? "Modifier l'Ordre de Fabrication" : "Nouvel Ordre de Fabrication"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Réf Ordre</label>
              <input required type="text" value={formData.ref} onChange={e => setFormData({...formData, ref: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Échéance</label>
              <input required type="text" placeholder="Aujourd'hui, Demain..." value={formData.due} onChange={e => setFormData({...formData, due: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Opération / Nom de tâche</label>
            <input required type="text" placeholder="ex: Découpe Escalier Villa" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nom du Client</label>
              <input required type="text" value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Matériau</label>
              <input required type="text" placeholder="ex: Marbre Statuario" value={formData.material} onChange={e => setFormData({...formData, material: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Machine assignée</label>
              <input required type="text" placeholder="ex: Scie à pont #1" value={formData.machine} onChange={e => setFormData({...formData, machine: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Statut initial</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 outline-none bg-white">
                <option value="todo">À faire</option>
                <option value="progress">En cours</option>
                <option value="done">Terminé</option>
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
