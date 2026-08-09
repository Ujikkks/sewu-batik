import React, { useState } from 'react';
import { TICKET_PACKAGES } from '../data/batikData';
import { X, Ticket, Check, ShieldCheck, QrCode } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TicketModal({ isOpen, onClose, initialPackageId }) {
  const [selectedPackage, setSelectedPackage] = useState(
    TICKET_PACKAGES.find(p => p.id === initialPackageId) || TICKET_PACKAGES[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', visitDate: '2026-11-20' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketCode, setTicketCode] = useState('');

  if (!isOpen) return null;

  const totalPrice = selectedPackage.price * quantity;

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    const generatedCode = 'SB26-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setTicketCode(generatedCode);
    setIsSuccess(true);

    try {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    } catch (err) {
      console.log(err);
    }
  };

  const handleResetModal = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-2xl bg-[#0d111c] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="text-center mb-6">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">PEMESANAN TIKET RESMI</span>
              <h2 className="text-2xl font-bold text-slate-100 font-serif-heading">Tiket SewuBatik 2026</h2>
            </div>

            {/* Packages */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {TICKET_PACKAGES.map((pkg) => {
                const isSelected = selectedPackage.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-3.5 rounded-xl cursor-pointer transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-950 border-amber-400'
                        : 'bg-slate-900/40 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-100 mb-1">{pkg.title}</h4>
                      <p className="text-lg font-bold text-amber-400 font-serif-heading mb-2">
                        Rp {pkg.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="text-[10px] text-slate-400">{pkg.period}</div>
                  </div>
                );
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitBooking} className="space-y-3.5 bg-slate-950/60 p-4 rounded-xl border border-white/5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Fauzi Achmad"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-slate-100 focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="fauzi@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-slate-100 focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="08123456789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-slate-100 focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tanggal Kunjungan</label>
                  <select
                    value={formData.visitDate}
                    onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-slate-100 focus:border-amber-400"
                  >
                    <option value="2026-11-20">20 Nov 2026</option>
                    <option value="2026-11-21">21 Nov 2026</option>
                    <option value="2026-11-22">22 Nov 2026</option>
                    <option value="2026-11-23">23 Nov 2026</option>
                    <option value="2026-11-24">24 Nov 2026</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Jumlah</label>
                  <div className="flex items-center gap-1 bg-slate-900 border border-white/10 rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-200 font-bold"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-bold text-slate-100">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-200 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Total:</span>
                  <span className="text-xl font-bold text-amber-400 font-serif-heading">
                    Rp {totalPrice.toLocaleString('id-ID')}
                  </span>
                </div>

                <button
                  type="submit"
                  className="gold-btn-minimal px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Konfirmasi Pembayaran
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4 text-xs">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tiket Diterbitkan</span>
            </span>

            <h3 className="text-xl font-bold text-slate-100 font-serif-heading">E-Ticket SewuBatik Semarang</h3>

            <div className="max-w-sm mx-auto bg-slate-950 p-5 rounded-xl border border-white/10 text-left space-y-2">
              <div className="flex justify-between text-slate-300 pb-2 border-b border-white/5 font-semibold">
                <span>{formData.name}</span>
                <span className="text-amber-400">{quantity} Tiket</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                <span>Kode Tiket:</span>
                <span className="font-mono text-amber-300 font-bold">{ticketCode}</span>
              </div>
              <div className="pt-3 flex justify-center">
                <div className="p-2 bg-white rounded-lg">
                  <QrCode className="w-16 h-16 text-slate-950" />
                </div>
              </div>
            </div>

            <button
              onClick={handleResetModal}
              className="gold-btn-minimal px-6 py-2.5 rounded-full text-xs font-bold"
            >
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
