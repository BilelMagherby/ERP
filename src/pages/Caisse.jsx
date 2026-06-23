import React, { useState, useEffect } from 'react';
import { MonitorSmartphone, Banknote, CreditCard, ArrowUpRight, ArrowDownRight, PlusCircle, CheckCircle2, Lock, Unlock, Printer } from 'lucide-react';
import { cn } from '../lib/utils';
import Modal from '../components/ui/Modal';

const initialOperations = [
  { id: 1, type: "Entrée", amount: "500 DT", reason: "Fond de caisse initial", time: "08:00" },
  { id: 2, type: "Sortie", amount: "35 DT", reason: "Achat café & eau pour showroom", time: "10:15" },
];

export default function Caisse() {
  const [isSessionOpen, setIsSessionOpen] = useState(true);
  const [fondCaisse, setFondCaisse] = useState(500);
  const [operations, setOperations] = useState(initialOperations);
  const [salesCash, setSalesCash] = useState(0);
  const [salesCard, setSalesCard] = useState(0);

  const [isOpModalOpen, setIsOpModalOpen] = useState(false);
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [opFormData, setOpFormData] = useState({ type: 'Entrée', amount: '', reason: '' });

  // Calculate POS sales for today from localStorage
  useEffect(() => {
    const savedSales = localStorage.getItem('marble_sales');
    if (savedSales) {
      try {
        const sales = JSON.parse(savedSales);
        const todayStr = new Date().toLocaleDateString('fr-FR');
        
        let cashSum = 0;
        let cardSum = 0;

        sales.forEach(sale => {
          if (sale.date === todayStr) {
            // Strip DT and parse float
            const amountVal = parseFloat(sale.amount.replace(/[^\d]/g, '')) || 0;
            if (sale.paymentMethod === 'Espèces') {
              cashSum += amountVal;
            } else {
              cardSum += amountVal;
            }
          }
        });

        setSalesCash(cashSum);
        setSalesCard(cardSum);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleAddOperation = (e) => {
    e.preventDefault();
    const newOp = {
      id: Date.now(),
      type: opFormData.type,
      amount: `${opFormData.amount} DT`,
      reason: opFormData.reason,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
    setOperations([...operations, newOp]);
    setIsOpModalOpen(false);
    setOpFormData({ type: 'Entrée', amount: '', reason: '' });
  };

  const handleCloseSession = () => {
    setIsSessionOpen(false);
    setIsCloseModalOpen(true);
  };

  const handleOpenSession = () => {
    setIsSessionOpen(true);
    setOperations([
      { id: Date.now(), type: "Entrée", amount: `${fondCaisse} DT`, reason: "Fond de caisse initial (Nouveau)", time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) }
    ]);
  };

  const getTotalIn = () => {
    let total = fondCaisse + salesCash;
    operations.forEach(op => {
      if (op.type === 'Entrée' && !op.reason.includes('Fond de caisse')) {
        total += parseFloat(op.amount.replace(/[^\d]/g, '')) || 0;
      }
    });
    return total;
  };

  const getTotalOut = () => {
    let total = 0;
    operations.forEach(op => {
      if (op.type === 'Sortie') {
        total += parseFloat(op.amount.replace(/[^\d]/g, '')) || 0;
      }
    });
    return total;
  };

  const expectedCash = getTotalIn() - getTotalOut();

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Caisse du Jour</h2>
          <p className="text-sm text-slate-500 mt-1">Suivez les flux d'espèces du showroom et effectuez les clôtures de caisse journalières.</p>
        </div>
        <div className="flex items-center gap-3">
          {isSessionOpen ? (
            <button 
              onClick={handleCloseSession}
              className="bg-danger-550 bg-red-650 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm"
            >
              <Lock className="w-4 h-4" />
              <span>Clôturer la Caisse</span>
            </button>
          ) : (
            <button 
              onClick={handleOpenSession}
              className="bg-success-500 hover:bg-success-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors shadow-sm"
            >
              <Unlock className="w-4 h-4" />
              <span>Ouvrir la Caisse</span>
            </button>
          )}
        </div>
      </div>

      {/* Session State Banner */}
      <div className={cn(
        "p-4 rounded-2xl border flex items-center justify-between shadow-sm",
        isSessionOpen 
          ? "bg-success-500/10 border-success-500/20 text-success-700" 
          : "bg-danger-500/10 border-danger-500/20 text-danger-700"
      )}>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6" />
          <div>
            <h4 className="font-bold text-sm">Session de caisse {isSessionOpen ? "OUVERTE" : "CLÔTURÉE"}</h4>
            <p className="text-xs opacity-80 mt-0.5">
              {isSessionOpen ? "Vous pouvez effectuer des encaissements sur le POS." : "La caisse est verrouillée. Veuillez ouvrir une nouvelle session pour vendre."}
            </p>
          </div>
        </div>
        <span className="text-xs font-bold font-mono bg-white/70 px-3 py-1 rounded-lg">
          {new Date().toLocaleDateString('fr-FR')}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fond de Caisse Initial</p>
          <h3 className="text-2xl font-extrabold text-slate-800 mt-2">{fondCaisse.toLocaleString()} DT</h3>
          <p className="text-[11px] text-slate-400 mt-2">Dépôt d'ouverture de tiroir</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ventes Espèces (POS)</p>
          <h3 className="text-2xl font-extrabold text-slate-800 mt-2">{salesCash.toLocaleString()} DT</h3>
          <p className="text-[11px] text-success-500 mt-2 flex items-center gap-1 font-semibold"><Banknote className="w-3.5 h-3.5" /> Encaissé par tiroir</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ventes Cartes (POS)</p>
          <h3 className="text-2xl font-extrabold text-slate-850 mt-2">{salesCard.toLocaleString()} DT</h3>
          <p className="text-[11px] text-blue-500 mt-2 flex items-center gap-1 font-semibold"><CreditCard className="w-3.5 h-3.5" /> Direct en Banque</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Solde Espèces Théorique</p>
          <h3 className="text-2xl font-extrabold text-accent-600 mt-2">{expectedCash.toLocaleString()} DT</h3>
          <p className="text-[11px] text-slate-400 mt-2">Fond + Espèces + Entrées - Sorties</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Operations Logs */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800 text-sm">Opérations Diverses & Ajustements</h3>
            {isSessionOpen && (
              <button 
                onClick={() => setIsOpModalOpen(true)}
                className="text-xs font-bold text-accent-500 hover:text-accent-600 flex items-center gap-1"
              >
                <PlusCircle className="w-4 h-4" /> Nouvelle Opération
              </button>
            )}
          </div>
          <div className="divide-y divide-slate-100 flex-1 overflow-y-auto max-h-[350px] custom-scrollbar">
            {operations.map(op => (
              <div key={op.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center",
                    op.type === "Entrée" ? "bg-success-500/10 text-success-600" : "bg-red-500/10 text-red-650"
                  )}>
                    {op.type === "Entrée" ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-750">{op.reason}</p>
                    <p className="text-[11px] text-slate-400">{op.time} • Opération de caisse</p>
                  </div>
                </div>
                <span className={cn("text-sm font-bold", op.type === "Entrée" ? "text-success-600" : "text-danger-500")}>
                  {op.type === "Entrée" ? "+" : "-"} {op.amount}
                </span>
              </div>
            ))}
            {operations.length === 0 && (
              <div className="text-center py-12 text-slate-450 text-xs">Aucune opération effectuée.</div>
            )}
          </div>
        </div>

        {/* Quick Calculator / Check List */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3">Contrôle de Caisse</h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-slate-600"><span>Total Entrées (Dépôts)</span><span className="font-semibold text-slate-800">+{salesCash.toLocaleString()} DT</span></div>
            <div className="flex justify-between text-slate-600"><span>Total Sorties (Dépenses)</span><span className="font-semibold text-red-600">-{getTotalOut().toLocaleString()} DT</span></div>
            <div className="flex justify-between text-slate-655 font-bold border-t border-slate-100 pt-3 text-sm"><span>Solde Final Estimé</span><span className="text-slate-800">{expectedCash.toLocaleString()} DT</span></div>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl text-[11px] text-slate-500 leading-relaxed">
            📢 <strong>Note logistique</strong> : La clôture de caisse fige les transactions de la journée, envoie le rapport comptable par mail et comptabilise le solde dans les créances de coffre.
          </div>
        </div>
      </div>

      {/* Add Operation Modal */}
      <Modal isOpen={isOpModalOpen} onClose={() => setIsOpModalOpen(false)} title="Ajustement de Caisse Showroom">
        <form onSubmit={handleAddOperation} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Type d'opération</label>
            <select 
              value={opFormData.type} 
              onChange={e => setOpFormData({...opFormData, type: e.target.value})} 
              className="w-full border border-slate-200 rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-accent-500/20 outline-none"
            >
              <option value="Entrée">Entrée (Ajout espèces)</option>
              <option value="Sortie">Sortie (Dépense / Retrait)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Montant (DT)</label>
            <input 
              required 
              type="number" 
              value={opFormData.amount} 
              onChange={e => setOpFormData({...opFormData, amount: e.target.value})} 
              placeholder="ex: 50" 
              className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Raison / Motif</label>
            <input 
              required 
              type="text" 
              value={opFormData.reason} 
              onChange={e => setOpFormData({...opFormData, reason: e.target.value})} 
              placeholder="ex: Achat fournitures bureau rapides" 
              className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-accent-500/20 outline-none" 
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={() => setIsOpModalOpen(false)} className="px-4 py-2 font-semibold text-slate-650 bg-slate-100 hover:bg-slate-200 rounded-xl">Annuler</button>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl">Confirmer</button>
          </div>
        </form>
      </Modal>

      {/* Closure Report / Z-Report Modal */}
      <Modal isOpen={isCloseModalOpen} onClose={() => setIsCloseModalOpen(false)} title="Clôture Journalière de Caisse - Rapport Z">
        <div className="space-y-4 p-1 text-slate-750">
          <div className="text-center py-3 border-b border-dashed border-slate-200">
            <h4 className="font-extrabold text-slate-800 text-lg">MARBLE PRO INDUSTRIES</h4>
            <p className="text-[11px] text-slate-500 mt-1">Rapport Z de caisse de Showroom</p>
            <p className="text-[10px] text-slate-400">Date: {new Date().toLocaleString('fr-FR')}</p>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between"><span>Session ID:</span><span className="font-mono font-bold">Z-REP-{Date.now().toString().slice(-6)}</span></div>
            <div className="flex justify-between"><span>Statut Caisse:</span><span className="font-bold text-danger-650">CLÔTURÉE</span></div>
            <div className="flex justify-between border-t border-slate-100 pt-2"><span>Fond de caisse initial:</span><span className="font-semibold">{fondCaisse} DT</span></div>
            <div className="flex justify-between"><span>Ventes Espèces (Showroom):</span><span className="font-semibold text-success-600">+{salesCash} DT</span></div>
            <div className="flex justify-between"><span>Ventes Carte Bancaire:</span><span className="font-semibold text-blue-600">+{salesCard} DT</span></div>
            <div className="flex justify-between text-red-650"><span>Ajustements Sorties (Dépenses):</span><span className="font-semibold">-{getTotalOut()} DT</span></div>
            <div className="flex justify-between border-t border-slate-150 pt-2 font-bold text-sm text-slate-850">
              <span>Espèces attendues en coffre:</span>
              <span>{expectedCash} DT</span>
            </div>
          </div>

          <div className="pt-6 border-t border-dashed border-slate-200 flex gap-2">
            <button 
              onClick={() => { alert('Simulation impression du ticket de caisse...'); setIsCloseModalOpen(false); }}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold flex justify-center items-center gap-1.5 transition-colors border"
            >
              <Printer className="w-4 h-4" /> Imprimer Rapport Z
            </button>
            <button 
              onClick={() => setIsCloseModalOpen(false)}
              className="flex-1 bg-primary-900 hover:bg-primary-800 text-white py-2.5 rounded-xl text-xs font-bold transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
