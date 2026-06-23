import React from 'react';

const slabs = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
    name: "Marbre Statuario",
    lot: "L-2024-032",
    epaisseur: "2 cm",
    dimensions: "280x180",
    surface: "5.04 m²",
    prix: "850 DT/m²",
    status: "En stock"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1596401057633-54a20b72a8cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
    name: "Granit Noir Absolu",
    lot: "L-2024-031",
    epaisseur: "3 cm",
    dimensions: "300x190",
    surface: "5.70 m²",
    prix: "780 DT/m²",
    status: "En stock"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1596401057864-168aeb1d7405?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
    name: "Quartz Calacatta",
    lot: "L-2024-030",
    epaisseur: "2 cm",
    dimensions: "320x160",
    surface: "5.12 m²",
    prix: "950 DT/m²",
    status: "En stock"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1588623696230-fba841b55928?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
    name: "Marbre Beige Royal",
    lot: "L-2024-029",
    epaisseur: "2 cm",
    dimensions: "280x170",
    surface: "4.76 m²",
    prix: "620 DT/m²",
    status: "En stock"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", // using statuario as placeholder for marquina
    name: "Marbre Noir Marquina",
    lot: "L-2024-028",
    epaisseur: "2 cm",
    dimensions: "290x160",
    surface: "4.64 m²",
    prix: "680 DT/m²",
    status: "En stock"
  }
];

export default function SlabGallery() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200/60">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <h3 className="text-sm sm:text-base font-bold text-slate-800">Stock Slabs Récemment Ajoutés</h3>
        <button className="text-[11px] sm:text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors">
          Voir toute la galerie
        </button>
      </div>
      
      <div className="flex gap-3 sm:gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {slabs.map((slab) => (
          <div key={slab.id} className="min-w-[260px] sm:min-w-[300px] border border-slate-200 rounded-xl overflow-hidden group hover:border-accent-500/50 transition-colors bg-white flex-shrink-0">
            <div className="h-32 sm:h-40 overflow-hidden relative">
              <img 
                src={slab.image} 
                alt={slab.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-6 h-6 sm:w-8 sm:h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                {/* Simulated QR Code */}
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-black" style={{ maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Crect width=\'5\' height=\'5\' x=\'3\' y=\'3\' rx=\'1\'/%3E%3Crect width=\'5\' height=\'5\' x=\'16\' y=\'3\' rx=\'1\'/%3E%3Crect width=\'5\' height=\'5\' x=\'3\' y=\'16\' rx=\'1\'/%3E%3Cpath d=\'M21 16h-3a2 2 0 0 0-2 2v3\'/%3E%3Cpath d=\'M21 21v.01\'/%3E%3Cpath d=\'M12 7v3a2 2 0 0 1-2 2H7\'/%3E%3Cpath d=\'M3 12h.01\'/%3E%3Cpath d=\'M12 3h.01\'/%3E%3Cpath d=\'M12 16v.01\'/%3E%3Cpath d=\'M16 12h1\'/%3E%3Cpath d=\'M21 12v.01\'/%3E%3Cpath d=\'M12 21v-1\'/%3E%3C/svg%3E")', maskSize: 'cover', maskPosition: 'center', backgroundColor: '#334155' }}></div>
              </div>
            </div>
            <div className="p-3 sm:p-4">
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-1">{slab.name}</h4>
              <p className="text-[10px] sm:text-xs text-slate-500 mb-2 sm:mb-3">Lot : {slab.lot}</p>
              
              <div className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4 text-[10px] sm:text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Épaisseur :</span>
                  <span className="font-medium text-slate-800">{slab.epaisseur}</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimensions :</span>
                  <span className="font-medium text-slate-800">{slab.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span>Surface :</span>
                  <span className="font-medium text-slate-800">{slab.surface}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-100">
                  <span className="font-semibold">Prix :</span>
                  <span className="font-bold text-slate-900">{slab.prix}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="bg-success-500/10 text-success-500 text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                  {slab.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
