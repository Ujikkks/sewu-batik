import React, { useState } from 'react';
import { EVENT_SCHEDULE } from '../data/batikData';
import { Clock, MapPin, Tag, CheckCircle2, Calendar } from 'lucide-react';

export default function ScheduleSection() {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [remindedItems, setRemindedItems] = useState([]);

  const currentDayData = EVENT_SCHEDULE[selectedDayIndex];

  const handleToggleReminder = (title) => {
    if (remindedItems.includes(title)) {
      setRemindedItems(remindedItems.filter(item => item !== title));
    } else {
      setRemindedItems([...remindedItems, title]);
    }
  };

  return (
    <section id="schedule" className="py-20 bg-[#07090f] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest block mb-2">
            RUNDOWN 5 HARI PAMERAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 font-serif-heading mb-3">
            Jadwal Acara SewuBatik
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Peragaan busana malam, seminar internasional UNESCO, masterclass canting tulis, dan hiburan musik gamelan.
          </p>
        </div>

        {/* Day Pills */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {EVENT_SCHEDULE.map((dayItem, index) => {
            const isActive = selectedDayIndex === index;
            return (
              <button
                key={index}
                onClick={() => setSelectedDayIndex(index)}
                className={`px-5 py-2 rounded-full text-xs transition-all border whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-bold border-amber-400'
                    : 'bg-slate-900/60 text-slate-400 border-white/5 hover:border-white/20'
                }`}
              >
                <span>{dayItem.day} • {dayItem.date.split(',')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Day Header */}
        <div className="card-minimal p-5 rounded-2xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest block">{currentDayData.day} • {currentDayData.date}</span>
            <h3 className="text-xl font-bold text-slate-100 font-serif-heading">{currentDayData.title}</h3>
          </div>
          <span className="text-xs text-slate-400">{currentDayData.activities.length} Kegiatan Sesi</span>
        </div>

        {/* Activities List */}
        <div className="space-y-3">
          {currentDayData.activities.map((act, idx) => {
            const isReminded = remindedItems.includes(act.title);
            return (
              <div
                key={idx}
                className="card-minimal p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className="text-xs font-bold text-amber-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-white/5 whitespace-nowrap">
                    <Clock className="w-3 h-3 inline-block mr-1" />
                    {act.time}
                  </span>

                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">{act.title}</h4>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        {act.zone}
                      </span>
                      <span>•</span>
                      <span className="text-amber-300 font-medium">{act.category}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleToggleReminder(act.title)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center justify-center gap-1.5 border whitespace-nowrap ${
                    isReminded
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-900 text-slate-400 border-white/10 hover:text-slate-200'
                  }`}
                >
                  {isReminded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Calendar className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{isReminded ? 'Diingatkan' : 'Ingatkan Saya'}</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
