import React, { useState, useEffect } from 'react';
import KPICard from '../components/dashboard/KPICard';
import RevenueChart from '../components/dashboard/RevenueChart';
import TopProductsChart from '../components/dashboard/TopProductsChart';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import DataListWidget from '../components/dashboard/DataListWidget';
import SlabGallery from '../components/dashboard/SlabGallery';
import { Wallet, Coins, TrendingUp, FileText, Receipt, Package, AlertTriangle, Calendar as CalendarIcon, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [salesToday, setSalesToday] = useState("0 DT");
  const [salesMonth, setSalesMonth] = useState("0 DT");
  const [benefitMonth, setBenefitMonth] = useState("0 DT");
  const [pendingQuotesCount, setPendingQuotesCount] = useState(0);
  const [unpaidAmount, setUnpaidAmount] = useState("0 DT");
  const [stockTotal, setStockTotal] = useState("0 m²");

  const [localLowStock, setLocalLowStock] = useState([]);
  const [localPendingQuotes, setLocalPendingQuotes] = useState([]);
  const [localUnpaidInvoices, setLocalUnpaidInvoices] = useState([]);

  useEffect(() => {
    // 1. Calculate Sales
    const savedSales = localStorage.getItem('marble_sales');
    let sales = [];
    if (savedSales) {
      try {
        sales = JSON.parse(savedSales);
      } catch (e) {
        console.error(e);
      }
    }

    const todayStr = new Date().toLocaleDateString('fr-FR');
    let todayTotal = 0;
    let monthTotal = 0;
    let unpaidSum = 0;
    let pendingCount = 0;
    let pendingList = [];
    let unpaidList = [];

    sales.forEach(sale => {
      const amountVal = parseFloat(sale.amount.replace(/[^\d]/g, '')) || 0;
      
      // Today check
      if (sale.date === todayStr) {
        todayTotal += amountVal;
      }

      // Monthly sales (for current simulated month, i.e. May/June 2024 or current date)
      monthTotal += amountVal;

      if (sale.status === "En attente") {
        pendingCount++;
        unpaidSum += amountVal;
        pendingList.push({
          ref: sale.id,
          client: `Client : ${sale.client}`,
          amount: sale.amount,
          date: sale.date,
          status: "En attente"
        });
      } else if (sale.status === "Partiel") {
        unpaidSum += amountVal * 0.5; // Assume half unpaid
        unpaidList.push({
          ref: sale.id,
          client: `Client : ${sale.client}`,
          amount: sale.amount,
          date: sale.date,
          status: "Partiel"
        });
      }

      if (sale.status === "En attente" || sale.status === "Partiel") {
        unpaidList.push({
          ref: sale.id,
          client: `Client : ${sale.client}`,
          amount: sale.amount,
          date: sale.date,
          status: sale.status === "En attente" ? "Impayée" : "Partiel"
        });
      }
    });

    setSalesToday(`${todayTotal.toLocaleString('fr-FR')} DT`);
    setSalesMonth(`${monthTotal.toLocaleString('fr-FR')} DT`);
    setBenefitMonth(`${(monthTotal * 0.32).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} DT`);
    setPendingQuotesCount(pendingCount);
    setUnpaidAmount(`${unpaidSum.toLocaleString('fr-FR')} DT`);

    setLocalPendingQuotes(pendingList.slice(0, 4));
    setLocalUnpaidInvoices(unpaidList.slice(0, 4));

    // 2. Calculate Stock
    const savedStock = localStorage.getItem('marble_stock_inventaire');
    let stockItems = [];
    if (savedStock) {
      try {
        stockItems = JSON.parse(savedStock);
      } catch (e) {}
    }

    let m2Sum = 0;
    let lowStockList = [];
    stockItems.forEach(item => {
      const match = item.qty.match(/^(\d+)/);
      const qtyNum = match ? parseInt(match[1], 10) : 0;
      if (item.type === 'Tranches') {
        m2Sum += qtyNum;
      }
      if (qtyNum <= item.threshold) {
        lowStockList.push({
          img: item.type === 'Tranches' ? "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=100&q=80" : "https://images.unsplash.com/photo-1588623696230-fba841b55928?auto=format&fit=crop&w=100&q=80",
          name: item.name,
          desc: item.location,
          qty: item.qty,
          isCritical: qtyNum <= (item.threshold * 0.5)
        });
      }
    });

    setStockTotal(`${m2Sum.toLocaleString('fr-FR')} m²`);
    setLocalLowStock(lowStockList.slice(0, 4));

  }, []);

  const kpiData = [
    {
      title: "Chiffre d'affaires aujourd'hui",
      value: salesToday,
      growth: "18.6%",
      growthLabel: "vs hier",
      icon: Wallet,
      iconBg: "bg-accent-500/10",
      iconColor: "text-accent-500",
      isPositive: true,
    },
    {
      title: "Ventes cumulées",
      value: salesMonth,
      growth: "24.8%",
      growthLabel: "vs mois dernier",
      icon: Coins,
      iconBg: "bg-success-500/10",
      iconColor: "text-success-500",
      isPositive: true,
    },
    {
      title: "Bénéfice estimé (32%)",
      value: benefitMonth,
      growth: "15.3%",
      growthLabel: "vs mois dernier",
      icon: TrendingUp,
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-500",
      isPositive: true,
    },
    {
      title: "Devis en attente",
      value: pendingQuotesCount.toString(),
      linkText: "Voir la liste",
      linkTo: "/ventes",
      icon: FileText,
      iconBg: "bg-accent-500/10",
      iconColor: "text-accent-500",
    },
    {
      title: "Encours de paiement",
      value: unpaidAmount,
      linkText: "Détails factures",
      linkTo: "/ventes",
      icon: Receipt,
      iconBg: "bg-danger-500/10",
      iconColor: "text-danger-500",
    },
    {
      title: "Stock tranches",
      value: stockTotal,
      linkText: "Voir le stock",
      linkTo: "/stock",
      icon: Package,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-500",
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
      {/* SECTION 1: KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* SECTIONS 2, 3, 4: Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6">
        <div className="lg:col-span-6 min-h-[300px] lg:min-h-[400px]">
          <RevenueChart />
        </div>
        <div className="lg:col-span-3 min-h-[300px] lg:min-h-[400px]">
          <TopProductsChart />
        </div>
        <div className="lg:col-span-3 min-h-[300px] lg:min-h-[400px]">
          <ActivityFeed />
        </div>
      </div>

      {/* SECTIONS 5, 6, 7, 8: Data Lists */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {/* Low Stock */}
        <DataListWidget title="Stock Presque Épuisé" linkText="Voir tout" linkTo="/stock">
          {localLowStock.length > 0 ? (
            localLowStock.map((item, i) => (
              <div key={i} className="flex items-center gap-2 sm:gap-3 py-1 border-b border-slate-50 last:border-0 pb-2">
                <img src={item.img} alt={item.name} className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] sm:text-[13px] font-bold text-slate-800 truncate">{item.name}</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">{item.desc}</p>
                </div>
                <span className={`text-[11px] sm:text-[13px] font-bold flex-shrink-0 ${item.isCritical ? 'text-danger-550 text-red-600' : 'text-slate-700'}`}>
                  {item.qty}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-xs text-slate-400">Aucun produit sous le seuil d'alerte</div>
          )}
        </DataListWidget>

        {/* Pending Quotes */}
        <DataListWidget title="Devis en Attente" linkText="Voir tout" linkTo="/ventes">
          {localPendingQuotes.length > 0 ? (
            localPendingQuotes.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-1 border-b border-slate-50 last:border-0 pb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <p className="text-[11px] sm:text-[13px] font-bold text-slate-800">{item.ref}</p>
                    <p className="text-[11px] sm:text-[13px] font-bold text-slate-800">{item.amount}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate pr-2">{item.client}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono">{item.date}</p>
                  </div>
                  <div className="mt-1">
                    <span className="bg-accent-500/10 text-accent-600 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded">
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-xs text-slate-400">Aucun devis en attente</div>
          )}
        </DataListWidget>

        {/* Unpaid Invoices */}
        <DataListWidget title="Factures Impayées" linkText="Voir tout" linkTo="/ventes">
          {localUnpaidInvoices.length > 0 ? (
            localUnpaidInvoices.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-1 border-b border-slate-50 last:border-0 pb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <p className="text-[11px] sm:text-[13px] font-bold text-slate-800">{item.ref}</p>
                    <p className="text-[11px] sm:text-[13px] font-bold text-slate-800">{item.amount}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate pr-2">{item.client}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono">{item.date}</p>
                  </div>
                  <div className="mt-1">
                    <span className={`text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      item.status === 'Partiel' ? 'bg-amber-500/10 text-amber-600' : 'bg-red-500/10 text-red-650'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-xs text-slate-400">Aucune facture impayée</div>
          )}
        </DataListWidget>

        {/* Reminders & Alerts */}
        <DataListWidget title="Rappels & Alertes" linkText="Voir tout" linkTo="/caisse">
          <div className="flex items-start gap-2 sm:gap-3 py-1">
            <div className="bg-red-500/10 p-1.5 sm:p-2 rounded-lg mt-0.5 flex-shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-[13px] font-bold text-slate-800 leading-snug">Seuils bas de stock</p>
              <Link to="/stock" className="text-[10px] sm:text-[11px] text-slate-500 hover:text-accent-500 underline mt-0.5 block">Vérifier le stock</Link>
            </div>
          </div>
          
          <div className="flex items-start gap-2 sm:gap-3 py-1">
            <div className="bg-red-500/10 p-1.5 sm:p-2 rounded-lg mt-0.5 flex-shrink-0">
              <Receipt className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-550" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-[13px] font-bold text-slate-800 leading-snug">Factures en retard</p>
              <Link to="/clients" className="text-[10px] sm:text-[11px] text-slate-500 hover:text-accent-500 underline mt-0.5 block">Relancer les clients</Link>
            </div>
          </div>
          
          <div className="flex items-start gap-2 sm:gap-3 py-1">
            <div className="bg-blue-500/10 p-1.5 sm:p-2 rounded-lg mt-0.5 flex-shrink-0">
              <CalendarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-550" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-[13px] font-bold text-slate-800 leading-snug">Chantiers planifiés</p>
              <Link to="/chantiers" className="text-[10px] sm:text-[11px] text-slate-500 hover:text-accent-500 underline mt-0.5 block">Voir le calendrier</Link>
            </div>
          </div>
          
          <div className="flex items-start gap-2 sm:gap-3 py-1">
            <div className="bg-success-500/10 p-1.5 sm:p-2 rounded-lg mt-0.5 flex-shrink-0">
              <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success-500 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-[13px] font-bold text-slate-800 leading-snug">Maintenance Débiteuse</p>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Demain matin à 09:00</p>
            </div>
          </div>
        </DataListWidget>
      </div>

      {/* SECTION 9: Slab Gallery */}
      <SlabGallery />
    </div>
  );
}
