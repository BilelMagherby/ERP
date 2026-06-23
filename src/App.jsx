import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Stock from './pages/Stock';
import Gallery from './pages/Gallery';
import Ventes from './pages/Ventes';
import POS from './pages/POS';
import Caisse from './pages/Caisse';
import Achats from './pages/Achats';
import Production from './pages/Production';
import Chantiers from './pages/Chantiers';
import Livraisons from './pages/Livraisons';
import Compta from './pages/Compta';
import RH from './pages/RH';
import Documents from './pages/Documents';
import Rapports from './pages/Rapports';
import Notifications from './pages/Notifications';
import Parametres from './pages/Parametres';
import GenericPage from './pages/GenericPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        {/* Render the main Dashboard for the index route */}
        <Route index element={<Dashboard />} />
        
        {/* Specific content pages */}
        <Route path="clients" element={<CRM />} />
        <Route path="stock" element={<Stock />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="ventes" element={<Ventes />} />
        <Route path="pos" element={<POS />} />
        <Route path="caisse" element={<Caisse />} />
        <Route path="achats" element={<Achats />} />
        <Route path="production" element={<Production />} />
        <Route path="chantiers" element={<Chantiers />} />
        <Route path="livraisons" element={<Livraisons />} />
        <Route path="compta" element={<Compta />} />
        <Route path="rh" element={<RH />} />
        <Route path="documents" element={<Documents />} />
        <Route path="rapports" element={<Rapports />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="parametres" element={<Parametres />} />
        
        {/* Catch-all route to avoid any blank pages */}
        <Route path="*" element={<GenericPage title="Introuvable" description="Cette page n'existe pas ou a été déplacée." />} />
      </Route>
    </Routes>
  );
}

export default App;
