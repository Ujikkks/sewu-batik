import React, { useState, useEffect } from 'react';
import { ArrowRight, Ticket, Calendar, MapPin } from 'lucide-react';

export default function Hero({ onOpenTicketModal }) {
  const [timeLeft, setTimeLeft] = useState({ days: 102, hours: 14, minutes: 35, seconds: 22 });

  useEffect(() => {
    const targetDate = new Date('2026-11-20T09:00:00+07:00').getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#07090f]">
      
      {/* Dark Subtle Overlay Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero.png" 
          alt="Lawang Sewu Batik Background" 
          className="w-full h-full object-cover opacity-20 filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090f] via-[#07090f]/80 to-[#07090f]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Minimal Event Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/30 text-amber-300 text-xs tracking-widest uppercase mb-8">
          <span>PAMERAN BATIK NUSANTARA</span>
          <span className="w-1 h-1 rounded-full bg-amber-400"></span>
          <span>LAWANG SEWU SEMARANG</span>
        </div>

        {/* Clean Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-slate-100 font-serif-heading tracking-tight leading-tight mb-6">
          SEWU<span className="text-amber-400">BATIK</span> <br />
          <span className="font-playfair font-normal italic text-slate-300 text-2xl sm:text-4xl md:text-5xl block mt-2">
            Mahakarya Nusantara di Landsekap Pintu Seribu
          </span>
        </h1>

        {/* Minimal Subtitle */}
        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base font-light leading-relaxed mb-10">
          Mempersembahkan ratusan mahakarya batik tulis & cap dari pengrajin master se-Indonesia di koridor arsitektur bersejarah Lawang Sewu, Semarang.
        </p>

        {/* Minimal CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => onOpenTicketModal(null)}
            className="w-full sm:w-auto gold-btn-minimal px-7 py-3.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2.5"
          >
            <Ticket className="w-4 h-4" />
            <span>Pesan Tiket Exhibition</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#nusantara"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold text-slate-300 border border-white/10 hover:border-amber-400/40 transition-colors"
          >
            Jelajahi Motif Batik
          </a>
        </div>

        {/* Minimalist Countdown Bar */}
        <div className="max-w-3xl mx-auto card-minimal p-6 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 uppercase tracking-widest text-amber-400 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              20 - 24 November 2026
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Lawang Sewu, Kota Semarang
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="block text-2xl sm:text-3xl font-bold font-serif-heading text-slate-100">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 block">Hari</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="block text-2xl sm:text-3xl font-bold font-serif-heading text-slate-100">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 block">Jam</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="block text-2xl sm:text-3xl font-bold font-serif-heading text-slate-100">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 block">Menit</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <span className="block text-2xl sm:text-3xl font-bold font-serif-heading text-slate-100">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 block">Detik</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
