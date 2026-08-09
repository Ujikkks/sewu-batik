import React, { useState } from 'react';
import { QUIZ_QUESTIONS, BATIK_MOTIFS } from '../data/batikData';
import { RefreshCw, Ticket, CheckCircle, ArrowRight } from 'lucide-react';

export default function BatikQuiz({ onOpenTicketModal }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);

  const handleSelectOption = (motifId) => {
    const newAnswers = [...userAnswers, motifId];
    setUserAnswers(newAnswers);

    if (currentStep + 1 < QUIZ_QUESTIONS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      const counts = {};
      newAnswers.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
      });
      let resultMotifId = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, newAnswers[0]);
      
      const foundMotif = BATIK_MOTIFS.find(m => m.id === resultMotifId) || BATIK_MOTIFS[0];
      setQuizResult(foundMotif);
    }
  };

  const handleResetQuiz = () => {
    setCurrentStep(0);
    setUserAnswers([]);
    setQuizResult(null);
  };

  return (
    <section id="quiz" className="py-20 bg-[#07090f] border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2">
            QUIZ KEPRIBADIAN BATIK
          </span>
          <h2 className="text-3xl font-bold text-slate-100 font-serif-heading mb-2">
            Cari Motif Batik yang Cocok Untukmu
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Jawab 3 pertanyaan singkat untuk mendapatkan rekomendasi motif batik nusantara.
          </p>
        </div>

        {/* Quiz Container */}
        <div className="card-minimal p-6 sm:p-8 rounded-2xl border border-white/10">
          
          {!quizResult ? (
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/5 text-xs text-slate-400">
                <span className="font-semibold text-amber-400 uppercase tracking-wider">
                  PERTANYAAN {currentStep + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <div className="flex gap-1.5">
                  {QUIZ_QUESTIONS.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentStep ? 'w-6 bg-amber-400' : 'w-2 bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-lg font-semibold text-slate-100 mb-6">
                {QUIZ_QUESTIONS[currentStep].question}
              </h3>

              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentStep].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt.motifId)}
                    className="w-full text-left p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-amber-400/50 transition-all flex items-center justify-between group"
                  >
                    <span className="text-slate-300 text-xs sm:text-sm font-medium group-hover:text-amber-300">
                      {opt.text}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-amber-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-2 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Rekomendasi Motif Anda</span>
              </span>

              <div className="flex flex-col sm:flex-row items-center gap-5 text-left bg-slate-950/60 p-4 rounded-xl border border-white/5">
                <img src={quizResult.image} alt={quizResult.name} className="w-full sm:w-40 h-32 object-cover rounded-lg" />
                <div>
                  <span className="text-[10px] text-amber-400 font-bold uppercase">{quizResult.province}</span>
                  <h4 className="text-xl font-bold text-slate-100 font-serif-heading mb-1">{quizResult.name}</h4>
                  <p className="text-slate-400 text-xs line-clamp-2">{quizResult.meaning}</p>
                  <div className="mt-2 text-xs text-amber-300 font-mono">Voucher: SEWUBATIK-MATCH10</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <button
                  onClick={() => onOpenTicketModal(null)}
                  className="gold-btn-minimal px-6 py-2.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Klaim Tiket dengan Voucher</span>
                </button>
                <button
                  onClick={handleResetQuiz}
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-slate-300 border border-white/10 text-xs flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ulangi Quiz</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
