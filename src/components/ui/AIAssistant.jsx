import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Bonjour ! Je suis l\'Assistant Intelligent de MARBLE PRO. Posez-moi une question sur le stock, les ventes ou vos chantiers.' }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const handleToggle = () => setIsOpen(prev => !prev);
    window.addEventListener('toggle_ai_assistant', handleToggle);
    return () => window.removeEventListener('toggle_ai_assistant', handleToggle);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend = input) => {
    const query = textToSend.trim();
    if (!query) return;

    // User message
    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate bot thinking
    setTimeout(() => {
      let reply = "Je ne suis pas sûr de comprendre. Vous pouvez me poser des questions sur le stock, le total des ventes ou les chantiers.";
      const lowerQuery = query.toLowerCase();

      if (lowerQuery.includes('stock') || lowerQuery.includes('statuario') || lowerQuery.includes('quantité')) {
        const savedStock = localStorage.getItem('marble_stock_inventaire');
        if (savedStock) {
          try {
            const stock = JSON.parse(savedStock);
            const listStr = stock.map(i => `- ${i.name} : ${i.qty} (${i.location})`).join('\n');
            reply = `Voici l'état actuel de votre stock physique enregistré :\n${listStr}`;
          } catch(e) {
            reply = "Le stock contient actuellement 450 m² de Marbre Statuario et 120 m² de Granit Noir.";
          }
        } else {
          reply = "Le stock contient actuellement 450 m² de Marbre Statuario et 120 m² de Granit Noir.";
        }
      } 
      else if (lowerQuery.includes('vente') || lowerQuery.includes('chiffre') || lowerQuery.includes('argent') || lowerQuery.includes('sales')) {
        const savedSales = localStorage.getItem('marble_sales');
        if (savedSales) {
          try {
            const sales = JSON.parse(savedSales);
            reply = `Vous avez actuellement ${sales.length} ventes enregistrées dans l'historique pour un montant total d'environ ${sales.reduce((acc, s) => acc + parseInt(s.amount.replace(/[^\d]/g, ''), 10) || 0, 0).toLocaleString()} DT.`;
          } catch (e) {
            reply = "Le montant total des ventes aujourd'hui est de 134,100 DT.";
          }
        } else {
          reply = "Le montant total des ventes aujourd'hui est de 134,100 DT.";
        }
      }
      else if (lowerQuery.includes('chauffeur') || lowerQuery.includes('livraison') || lowerQuery.includes('livrer')) {
        const savedDel = localStorage.getItem('marble_deliveries');
        if (savedDel) {
          try {
            const deliveries = JSON.parse(savedDel);
            const active = deliveries.find(d => d.status === "En route") || deliveries[0];
            reply = `La livraison en cours ${active.id} pour le client ${active.client} est assignée au chauffeur ${active.driver}. Statut: ${active.status}.`;
          } catch (e) {
            reply = "La livraison active LIV-2024-405 est en route avec Karim B.";
          }
        } else {
          reply = "La livraison active LIV-2024-405 est en route avec Karim B.";
        }
      }
      else if (lowerQuery.includes('salut') || lowerQuery.includes('bonjour') || lowerQuery.includes('hello')) {
        reply = "Bonjour ! Comment puis-je vous assister dans la gestion de MARBLE PRO aujourd'hui ?";
      }
      else if (lowerQuery.includes('aide') || lowerQuery.includes('help') || lowerQuery.includes('menu')) {
        reply = "Je peux vous aider à :\n1. Consulter le stock physique\n2. Vérifier les chiffres de vente\n3. Connaître le statut d'une livraison\n4. Simuler des opérations ERP.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="p-4 bg-primary-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400 fill-current animate-pulse" />
          <div>
            <h3 className="font-bold text-sm leading-tight">MARBLE PRO IA</h3>
            <p className="text-[10px] text-slate-300">Assistant virtuel connecté</p>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-4 bg-slate-50/50">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2.5 max-w-[85%]", msg.sender === 'user' ? "ml-auto flex-row-reverse" : "mr-auto")}>
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold",
              msg.sender === 'user' ? "bg-accent-500 text-white" : "bg-primary-900 text-indigo-200"
            )}>
              {msg.sender === 'user' ? <User className="w-4.5 h-4.5" /> : <Bot className="w-4.5 h-4.5" />}
            </div>
            <div className={cn(
              "p-3 rounded-2xl text-xs whitespace-pre-line shadow-sm leading-relaxed",
              msg.sender === 'user' 
                ? "bg-accent-500 text-white rounded-tr-none" 
                : "bg-white border border-slate-200 text-slate-750 rounded-tl-none"
            )}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* Suggestion Chips */}
      <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto custom-scrollbar flex-shrink-0">
        <button onClick={() => handleSend("État du stock")} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors">📦 Stock ?</button>
        <button onClick={() => handleSend("Total des ventes")} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors">💰 Ventes ?</button>
        <button onClick={() => handleSend("Statut livraison")} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors">🚚 Livraisons ?</button>
      </div>

      {/* Input */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="p-3 border-t border-slate-200 bg-white flex gap-2"
      >
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Posez-moi une question..."
          className="flex-1 bg-slate-50 border border-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500" 
        />
        <button type="submit" className="p-2 bg-accent-500 hover:bg-accent-600 text-white rounded-xl transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
