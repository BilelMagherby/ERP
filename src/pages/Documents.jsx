import React, { useState, useEffect, useRef } from 'react';
import { Folder, FileText, Download, Trash2, UploadCloud } from 'lucide-react';

const initialFolders = [
  { id: "fournisseurs", name: "Factures Fournisseurs", color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: "devis", name: "Devis Signés", color: "text-accent-500", bg: "bg-accent-500/10" },
  { id: "plans", name: "Plans Techniques", color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { id: "contrats", name: "Contrats RH", color: "text-success-500", bg: "bg-success-500/10" },
];

const initialFiles = [
  { id: 1, folderId: "fournisseurs", name: "Facture_Granit_India_Mai2024.pdf", type: "PDF", size: "2.4 MB", date: "Il y a 2h" },
  { id: 2, folderId: "plans", name: "Plan_Cuisine_MrAhmed.dwg", type: "DWG", size: "15.0 MB", date: "Hier" },
  { id: 3, folderId: "devis", name: "Devis_Signe_ABC.pdf", type: "PDF", size: "1.1 MB", date: "20/05/2024" },
  { id: 4, folderId: "contrats", name: "Fiche_Paie_Sami_Avril.pdf", type: "PDF", size: "0.5 MB", date: "15/05/2024" },
];

export default function Documents() {
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem('marble_documents');
    return saved ? JSON.parse(saved) : initialFiles;
  });

  useEffect(() => {
    localStorage.setItem('marble_documents', JSON.stringify(files));
  }, [files]);

  const [activeFolder, setActiveFolder] = useState('Tous');
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    // Convert bytes to readable format
    const sizeInMB = (uploadedFile.size / (1024 * 1024)).toFixed(1);
    const sizeStr = `${sizeInMB} MB`;
    
    // Extract file extension as type
    const name = uploadedFile.name;
    const dotIdx = name.lastIndexOf('.');
    const type = dotIdx !== -1 ? name.slice(dotIdx + 1).toUpperCase() : 'DOC';

    // Map extension to probable folder
    let folderId = "plans";
    if (type === "PDF") {
      if (name.toLowerCase().includes('facture') || name.toLowerCase().includes('invoice')) {
        folderId = "fournisseurs";
      } else if (name.toLowerCase().includes('devis') || name.toLowerCase().includes('quote')) {
        folderId = "devis";
      } else if (name.toLowerCase().includes('contrat') || name.toLowerCase().includes('paie')) {
        folderId = "contrats";
      } else {
        folderId = "devis";
      }
    }

    const newFile = {
      id: Date.now(),
      folderId,
      name,
      type,
      size: sizeStr,
      date: "À l'instant"
    };

    setFiles([newFile, ...files]);
    // Clear input
    e.target.value = null;
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
      setFiles(files.filter(f => f.id !== id));
    }
  };

  const handleDownload = (file) => {
    alert(`Téléchargement de: ${file.name} (${file.size})`);
  };

  const filteredFiles = activeFolder === 'Tous' 
    ? files 
    : files.filter(f => f.folderId === activeFolder);

  // Get file counts per folder
  const getFolderCount = (folderId) => {
    const count = files.filter(f => f.folderId === folderId).length;
    return `${count} Fichier${count > 1 ? 's' : ''}`;
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestion Documentaire (GED)</h2>
          <p className="text-sm text-slate-500 mt-1">Stockez et organisez vos factures, plans et contrats.</p>
        </div>
        <div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
          />
          <button 
            onClick={handleUploadClick}
            className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm"
          >
            <UploadCloud className="w-4 h-4" /><span>Uploader un fichier</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {initialFolders.map((f) => {
          const isActive = activeFolder === f.id;
          return (
            <div 
              key={f.id} 
              onClick={() => setActiveFolder(isActive ? 'Tous' : f.id)}
              className={cn(
                "bg-white p-5 rounded-2xl shadow-sm border transition-all cursor-pointer group",
                isActive ? "border-accent-500 ring-2 ring-accent-500/10 shadow-md" : "border-slate-200 hover:border-accent-500/50"
              )}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.bg} ${f.color} group-hover:scale-110 transition-transform`}>
                <Folder className="w-6 h-6 fill-current" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm leading-snug">{f.name}</h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">{getFolderCount(f.id)}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800 text-sm">
            {activeFolder === 'Tous' ? "Tous les Fichiers Récents" : `Dossier : ${initialFolders.find(f => f.id === activeFolder)?.name}`}
          </h3>
          {activeFolder !== 'Tous' && (
            <button onClick={() => setActiveFolder('Tous')} className="text-xs text-accent-500 font-bold hover:underline">Voir Tout</button>
          )}
        </div>
        <div className="divide-y divide-slate-100">
          {filteredFiles.map((file) => (
            <div key={file.id} className="p-4 flex items-center justify-between hover:bg-slate-50/40 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-500/10 text-red-500 rounded-lg flex items-center justify-center font-bold text-[10px]">
                  {file.type}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-750 leading-tight">{file.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{file.type} • {file.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-400 font-medium">{file.date}</span>
                <button onClick={() => handleDownload(file)} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-150 rounded transition-colors" title="Télécharger">
                  <Download className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(file.id)} className="p-1.5 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded transition-colors" title="Supprimer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {filteredFiles.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm bg-white">
              Aucun fichier dans ce dossier.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
