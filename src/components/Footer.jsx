import React, { useState } from 'react';
import { MapPin, Mail, Phone, Instagram, Facebook, Youtube, Send, Check } from 'lucide-react';

export default function Footer({ onOpenTicketModal }) {
  const [emailSub, setEmailSub] = useState('');
  const [subDone, setSubDone] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailSub) return;
    setSubDone(true);
    setTimeout(() => setSubDone(false), 4000);
    setEmailSub('');
  };

  return (
    <footer className="bg-[#05070c] text-slate-400 border-t border-white/5 pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/5 text-xs">
          
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-base">🪡</span>
              <span className="font-serif-heading font-bold text-lg text-slate-100 uppercase tracking-widest">
                SEWU<span className="text-amber-400">BATIK</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              Pameran Batik Nasional persembahan Kota Semarang di ikon arsitektur sejarah Lawang Sewu. 20 - 24 November 2026.
            </p>

            <div className="flex gap-2 pt-1">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-white/10 hover:border-amber-400 flex items-center justify-center transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-white/10 hover:border-amber-400 flex items-center justify-center transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-white/10 hover:border-amber-400 flex items-center justify-center transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-slate-200 font-bold font-serif-heading text-xs uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">Beranda</a></li>
              <li><a href="#nusantara" className="hover:text-amber-400 transition-colors">Katalog Batik</a></li>
              <li><a href="#venue" className="hover:text-amber-400 transition-colors">Lawang Sewu</a></li>
              <li><a href="#schedule" className="hover:text-amber-400 transition-colors">Jadwal Acara</a></li>
              <li><a href="#quiz" className="hover:text-amber-400 transition-colors">Quiz Batik</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-slate-200 font-bold font-serif-heading text-xs uppercase tracking-wider">Lokasi Venue</h4>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>Gedung Lawang Sewu, Tugu Muda, Kota Semarang, Jawa Tengah</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>info@sewubatiksemarang.id</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-slate-200 font-bold font-serif-heading text-xs uppercase tracking-wider">Buletin Pameran</h4>
            <p className="text-slate-400">Dapatkan update jadwal desainer & tiket masterclass.</p>

            <form onSubmit={handleSubscribe} className="relative pt-1">
              <input
                type="email"
                required
                placeholder="Email Anda..."
                value={emailSub}
                onChange={(e) => setEmailSub(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 pr-9"
              />
              <button
                type="submit"
                className="absolute right-1 top-2 bottom-1 px-2.5 bg-amber-400 text-slate-950 rounded flex items-center justify-center"
              >
                {subDone ? <Check className="w-3 h-3" /> : <Send className="w-3 h-3" />}
              </button>
            </form>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <p>© 2026 SewuBatik Semarang. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-slate-400">Kebijakan Privasi</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
