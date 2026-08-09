import React, { useState } from 'react';
import { LAWANG_SEWU_ZONES } from '../data/batikData';
import { MapPin, Landmark, ArrowRight } from 'lucide-react';

export default function LawangSewuVenue({ onOpenTicketModal }) {
  const [activeZone, setActiveZone] = useState(LAWANG_SEWU_ZONES[0]);

  return (
    <section id="venue" className="py-20 bg-[#07090f] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2">
            LOKASI BERSEJARAH
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 font-serif-heading mb-3">
            Lawang Sewu Semarang
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Menghidupkan selasar bersejarah abad ke-19 menjadi tempat pertemuaan karya seni batik terbaik se-Indonesia.
          </p>
        </div>

        {/* Venue Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Image */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/10 card-minimal">
            <div className="h-[380px] w-full relative">
              <img
                src="/images/venue.png"
                alt="Lawang Sewu Venue Exhibition"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090f] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 bg-[#0d111c]/90 p-4 rounded-xl border border-white/10">
                <span className="text-[10px] text-amber-400 font-bold uppercase block mb-0.5">{activeZone.code} • {activeZone.subTitle}</span>
                <h4 className="text-base font-bold text-slate-100 font-serif-heading mb-1">{activeZone.title}</h4>
                <p className="text-slate-400 text-xs">{activeZone.description}</p>
              </div>
            </div>
          </div>

          {/* Zones */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              4 ZONA UTAMA PAMERAN
            </span>

            {LAWANG_SEWU_ZONES.map((zone) => {
              const isSelected = activeZone.id === zone.id;
              return (
                <div
                  key={zone.id}
                  onClick={() => setActiveZone(zone)}
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-[#0d111c] border-amber-400/50'
                      : 'bg-slate-900/40 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-slate-400'}`}>
                      {zone.code}
                    </span>
                    <span className="text-[10px] text-slate-500">{zone.badge}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-200">{zone.title}</h4>
                </div>
              );
            })}
          </div>

        </div>

        {/* Masterclass CTA Strip */}
        <div className="card-minimal p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-widest block mb-1">
              WORKSHOP CANTING TULIS
            </span>
            <h3 className="text-xl font-bold text-slate-100 font-serif-heading mb-1">
              Pelajari Teknik Canting Tulis Khas Semarang
            </h3>
            <p className="text-slate-400 text-xs">
              Mencanting langsung di atas kain sutra bersama maestro batik di koridor Lawang Sewu.
            </p>
          </div>

          <button
            onClick={() => onOpenTicketModal('ticket-masterclass')}
            className="gold-btn-minimal px-6 py-2.5 rounded-full text-xs uppercase tracking-wider whitespace-nowrap flex items-center gap-1.5"
          >
            <span>Daftar Masterclass</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
