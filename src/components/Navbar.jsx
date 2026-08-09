import React, { useState, useEffect } from 'react';
import { Ticket, Volume2, VolumeX, Menu, X } from 'lucide-react';
import { gamelanAudio } from '../utils/gamelanAudio';

export default function Navbar({ onOpenTicketModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    if (isPlayingAudio) {
      gamelanAudio.stop();
      setIsPlayingAudio(false);
    } else {
      gamelanAudio.start();
      setIsPlayingAudio(true);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#07090f]/90 backdrop-blur-md py-3.5 border-b border-white/10 shadow-lg' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo - Clean Minimalist */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="text-lg">🪡</span>
            <div>
              <span className="font-serif-heading font-bold text-lg tracking-widest text-slate-100 uppercase">
                SEWU<span className="text-amber-400">BATIK</span>
              </span>
              <span className="text-[9px] text-slate-400 tracking-widest uppercase block -mt-1 font-medium">
                LAWANG SEWU • SEMARANG
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide text-slate-300 uppercase">
            <a href="#hero" className="hover:text-amber-400 transition-colors">Beranda</a>
            <a href="#nusantara" className="hover:text-amber-400 transition-colors">Batik Nusantara</a>
            <a href="#venue" className="hover:text-amber-400 transition-colors">Lawang Sewu</a>
            <a href="#schedule" className="hover:text-amber-400 transition-colors">Jadwal</a>
            <a href="#quiz" className="hover:text-amber-400 transition-colors">Quiz</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Audio Button */}
            <button 
              onClick={toggleAudio}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all flex items-center gap-2 ${
                isPlayingAudio 
                  ? 'bg-amber-400/10 border-amber-400/50 text-amber-300' 
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{isPlayingAudio ? 'Gamelan On' : 'Musik Ambient'}</span>
            </button>

            {/* Ticket CTA Button */}
            <button
              onClick={() => onOpenTicketModal(null)}
              className="gold-btn-minimal px-4 py-2 rounded-full text-xs uppercase tracking-wider flex items-center gap-1.5"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Beli Tiket</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={toggleAudio}
              className={`p-2 rounded-full border text-xs ${
                isPlayingAudio ? 'bg-amber-400/10 border-amber-400 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-4 pb-6 border-t border-slate-800 bg-[#0d111c] rounded-2xl p-4 space-y-3 text-xs uppercase tracking-wider">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-amber-400 py-1.5">Beranda</a>
            <a href="#nusantara" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-amber-400 py-1.5">Batik Nusantara</a>
            <a href="#venue" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-amber-400 py-1.5">Lawang Sewu Venue</a>
            <a href="#schedule" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-amber-400 py-1.5">Jadwal Acara</a>
            <a href="#quiz" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-amber-400 py-1.5">Quiz Motif</a>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTicketModal(null); }}
              className="w-full gold-btn-minimal py-2.5 rounded-full text-center mt-2 flex items-center justify-center gap-2"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Beli Tiket Exhibition</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
