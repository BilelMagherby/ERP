import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Trash2, CreditCard, Banknote, Plus, Minus, CheckCircle, User } from 'lucide-react';

const products = [
  { id: 1, name: "Marbre Statuario 2cm", price: 850, unit: "m²", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200&q=80" },
  { id: 2, name: "Granit Noir Absolu 2cm", price: 780, unit: "m²", img: "https://images.unsplash.com/photo-1596401057633-54a20b72a8cb?auto=format&fit=crop&w=200&q=80" },
  { id: 3, name: "Quartz Calacatta Gold", price: 950, unit: "m²", img: "https://images.unsplash.com/photo-1596401057864-168aeb1d7405?auto=format&fit=crop&w=200&q=80" },
  { id: 4, name: "Marbre Beige Royal", price: 620, unit: "m²", img: "https://images.unsplash.com/photo-1588623696230-fba841b55928?auto=format&fit=crop&w=200&q=80" },
  { id: 5, name: "Vasque en Marbre Sculptée", price: 1200, unit: "u", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200&q=80" },
  { id: 6, name: "Colle Marbre Spéciale 25kg", price: 45, unit: "u", img: "https://images.unsplash.com/photo-1588623696230-fba841b55928?auto=format&fit=crop&w=200&q=80" },
];

export default function POS() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState('Comptoir / Client Passager');
  const [clientsList, setClientsList] = useState([]);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [lastRef, setLastRef] = useState('');

  // Fetch clients from CRM localStorage to link the POS client selection!
  useEffect(() => {
    const savedClients = localStorage.getItem('marble_clients');
    if (savedClients) {
      try {
        const parsed = JSON.parse(savedClients);
        setClientsList(parsed);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCheckoutSuccess(false);
  };

  const updateQty = (productId, amount) => {
    setCart((prev) => 
      prev.map(item => {
        if (item.id === productId) {
          const newQty = item.qty + amount;
          return newQty > 0 ? { ...item, qty: newQty } : item;
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setCheckoutSuccess(false);
  };

  const getSubtotal = () => cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const getTva = (sub) => sub * 0.19;
  const getTotal = (sub, tva) => sub + tva;

  const handleCheckout = (method) => {
    if (cart.length === 0) return;

    const sub = getSubtotal();
    const tva = getTva(sub);
    const total = getTotal(sub, tva);

    const ref = `CMD-2024-${Math.floor(Math.random() * 900 + 106)}`;
    const today = new Date().toLocaleDateString('fr-FR');

    const newSale = {
      id: ref,
      client: selectedClient,
      date: today,
      amount: `${total.toLocaleString('fr-FR')} DT`,
      status: "Payé",
      paymentMethod: method
    };

    // Load old sales, prepend, save
    const savedSales = localStorage.getItem('marble_sales');
    let sales = [];
    if (savedSales) {
      try {
        sales = JSON.parse(savedSales);
      } catch (e) {
        // fallback
      }
    }
    const updatedSales = [newSale, ...sales];
    localStorage.setItem('marble_sales', JSON.stringify(updatedSales));

    setLastRef(ref);
    setCheckoutSuccess(true);
    setCart([]);
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const subtotal = getSubtotal();
  const tva = getTva(subtotal);
  const total = getTotal(subtotal, tva);

  return (
    <div className="max-w-[1600px] mx-auto h-[80vh] flex flex-col md:flex-row gap-6">
      {/* Products Grid */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Code à barre ou nom..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500 transition-all placeholder:text-slate-400" 
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select 
              value={selectedClient} 
              onChange={e => setSelectedClient(e.target.value)}
              className="w-full bg-white border border-slate-200 text-xs rounded-xl px-3 py-2.5 outline-none font-semibold text-slate-700"
            >
              <option value="Comptoir / Client Passager">Client Passager (Comptoir)</option>
              {clientsList.map(c => (
                <option key={c.id} value={c.name}>{c.name} ({c.contact})</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(p => (
              <div 
                key={p.id} 
                onClick={() => addToCart(p)}
                className="border border-slate-200 rounded-xl overflow-hidden cursor-pointer hover:border-accent-500 hover:shadow-md transition-all group"
              >
                <div className="h-28 overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <h4 className="text-[13px] font-bold text-slate-800 leading-tight mb-1">{p.name}</h4>
                  <p className="text-[13px] font-bold text-accent-600">{p.price} DT / {p.unit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart */}
      <div className="w-full md:w-[400px] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-accent-500" /> 
            Panier ({cart.reduce((acc, c) => acc + c.qty, 0)})
          </h3>
          {cart.length > 0 && (
            <button onClick={clearCart} className="text-danger-500 text-[13px] font-semibold hover:underline">Vider</button>
          )}
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-4">
          {checkoutSuccess && (
            <div className="bg-success-500/10 border border-success-500/20 p-4 rounded-xl text-center space-y-2">
              <CheckCircle className="w-8 h-8 text-success-500 mx-auto" />
              <h4 className="font-bold text-success-700 text-sm">Vente validée avec succès !</h4>
              <p className="text-xs text-slate-500">Commande {lastRef} ajoutée aux ventes.</p>
            </div>
          )}

          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex-1 pr-2">
                <p className="text-sm font-bold text-slate-800 leading-tight">{item.name}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.price} DT x {item.qty} {item.unit}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
                  <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-white rounded transition-colors text-slate-650"><Minus className="w-3 h-3" /></button>
                  <span className="text-xs font-bold px-2">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-white rounded transition-colors text-slate-650"><Plus className="w-3 h-3" /></button>
                </div>
                <span className="text-sm font-bold text-slate-800 w-16 text-right">{(item.price * item.qty).toLocaleString()} DT</span>
                <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-danger-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}

          {cart.length === 0 && !checkoutSuccess && (
            <div className="text-center py-16 text-slate-400">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">Le panier est vide</p>
              <p className="text-xs mt-1">Sélectionnez des articles à gauche</p>
            </div>
          )}
        </div>

        <div className="p-5 bg-slate-50 border-t border-slate-200">
          <div className="flex justify-between text-sm mb-2 text-slate-600"><span>Sous-total</span><span>{subtotal.toLocaleString()} DT</span></div>
          <div className="flex justify-between text-sm mb-4 text-slate-600"><span>TVA (19%)</span><span>{tva.toLocaleString()} DT</span></div>
          <div className="flex justify-between text-xl font-bold text-slate-900 mb-6"><span>Total</span><span>{total.toLocaleString()} DT</span></div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              disabled={cart.length === 0}
              onClick={() => handleCheckout("Espèces")}
              className="bg-slate-200 hover:bg-slate-300 disabled:opacity-50 text-slate-800 py-3 rounded-xl font-semibold text-sm flex justify-center items-center gap-2 transition-colors"
            >
              <Banknote className="w-5 h-5" /> Espèces
            </button>
            <button 
              disabled={cart.length === 0}
              onClick={() => handleCheckout("Carte")}
              className="bg-primary-900 hover:bg-primary-800 disabled:opacity-50 text-white py-3 rounded-xl font-semibold text-sm flex justify-center items-center gap-2 transition-colors"
            >
              <CreditCard className="w-5 h-5" /> Carte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
