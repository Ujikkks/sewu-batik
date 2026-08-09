import React, { useState } from 'react';
import { REGIONS, BATIK_MOTIFS } from '../data/batikData';
import { Search, Info, X, MapPin } from 'lucide-react';

export default function BatikCatalog() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMotifModal, setActiveMotifModal] = useState(null);

  const filteredMotifs = BATIK_MOTIFS.filter(motif => {
    const matchesRegion = selectedRegion === 'all' || motif.regionId === selectedRegion;
    const matchesSearch = motif.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          motif.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          motif.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <section id="nusantara" className="py-20 bg-[#07090f] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2">
            KATALOG BATIK PUSAKA & MODERN
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 font-serif-heading mb-3">
            Ragam Batik Nusantara
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Menampilkan kekayaan corak, makna filosofi luhur, serta teknik pewarnaan otentik dari tiap penjuru daerah di Indonesia.
          </p>
        </div>

        {/* Search & Region Filter Bar */}
        <div className="mb-10 space-y-5">
          
          {/* Search Input */}
          <div className="max-w-sm mx-auto relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari motif batik (contoh: Semarangan, Parang)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-slate-900/80 border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400 text-xs transition-all"
            />
          </div>

          {/* Region Filter Pills */}
          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {REGIONS.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`px-4 py-2 rounded-full text-xs transition-all whitespace-nowrap border ${
                  selectedRegion === region.id
                    ? 'bg-amber-400 text-slate-950 font-semibold border-amber-400'
                    : 'bg-slate-900/60 text-slate-400 border-white/5 hover:border-amber-400/40 hover:text-slate-200'
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>

        {/* Motifs Grid */}
        {filteredMotifs.length === 0 ? (
          <div className="text-center py-12 card-minimal rounded-2xl">
            <p className="text-slate-400 text-sm">Tidak ada motif batik yang sesuai dengan filter.</p>
            <button
              onClick={() => { setSelectedRegion('all'); setSearchQuery(''); }}
              className="mt-3 px-4 py-1.5 rounded-full bg-slate-800 text-amber-300 text-xs hover:bg-slate-700"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMotifs.map((motif) => (
              <div
                key={motif.id}
                className="card-minimal rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative h-56 bg-slate-900 overflow-hidden">
                  <img
                    src={motif.image}
                    alt={motif.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  
                  {/* Badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-[#07090f]/90 text-amber-400 border border-white/10">
                    {motif.badge}
                  </span>

                  {/* Location Tag */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] text-slate-300 bg-[#07090f]/80 px-2.5 py-1 rounded-md border border-white/10">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{motif.province}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 font-serif-heading mb-1">
                      {motif.name}
                    </h3>
                    <p className="text-amber-400 text-xs italic mb-2">"{motif.tagline}"</p>
                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {motif.meaning}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveMotifModal(motif)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-white/10 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5 text-amber-400" />
                    <span>Lihat Filosofi Lengkap</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Minimal Modal Preview */}
        {activeMotifModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
            <div 
              className="relative w-full max-w-xl bg-[#0d111c] border border-white/10 rounded-2xl p-6 shadow-2xl overflow-y-auto max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveMotifModal(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                {activeMotifModal.province}
              </span>
              
              <h3 className="text-2xl font-bold text-slate-100 font-serif-heading mb-1">
                {activeMotifModal.name}
              </h3>
              <p className="text-amber-300 italic text-xs mb-4">"{activeMotifModal.tagline}"</p>

              <div className="h-52 rounded-xl overflow-hidden mb-4 border border-white/10">
                <img src={activeMotifModal.image} alt={activeMotifModal.name} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-3 text-slate-300 text-xs leading-relaxed mb-6">
                <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
                  <h4 className="font-bold text-amber-400 uppercase tracking-wider mb-1 text-[10px]">Sejarah & Asal Usul</h4>
                  <p>{activeMotifModal.history}</p>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
                  <h4 className="font-bold text-amber-400 uppercase tracking-wider mb-1 text-[10px]">Makna Simbolis</h4>
                  <p>{activeMotifModal.meaning}</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveMotifModal(null)}
                  className="gold-btn-minimal px-5 py-2 rounded-full text-xs font-semibold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
