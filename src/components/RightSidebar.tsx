import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export function RightSidebar() {
  const { hospitals, successStories } = useAppContext();
  
  return (
    <aside className="w-80 flex-shrink-0 flex flex-col gap-6 hidden lg:flex h-full overflow-y-auto no-scrollbar">
      
      <div className="bg-slate-900 rounded-3xl p-6 text-white flex flex-col shadow-sm relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xs font-black uppercase text-slate-500 tracking-widest mb-4">Live Map (5km Radius)</h3>
          <div className="h-40 bg-slate-800 rounded-2xl border border-white/10 flex items-center justify-center relative mt-2">
            <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="white"><circle cx="50" cy="50" r="20" /><circle cx="50" cy="50" r="40" /></svg>
            </div>
            <span className="absolute bottom-3 text-[10px] font-bold text-slate-500 uppercase">3 Nearby Donors Active</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">My Communities</h3>
        <div className="space-y-3">
          {hospitals.slice(0, 3).map((hospital, idx) => (
            <div key={hospital.id} className={`flex items-center gap-3 p-3 rounded-2xl border transition-colors ${
              idx === 0 ? 'bg-red-50 border-red-100' : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
            }`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                idx === 0 ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'
              }`}>
                {hospital.name.substring(0, 4).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate text-slate-900">{hospital.name}</p>
                <p className={`text-[10px] font-medium ${idx === 0 ? 'text-red-500' : 'text-slate-500'}`}>
                  {hospital.membersCount} Members
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1">
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Donation History</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></svg>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">14 Oct 2025</p>
              <p className="text-xs font-bold text-slate-800">Saved a life at CMH</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></svg>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">02 Jul 2025</p>
              <p className="text-xs font-bold text-slate-800">Responded to DMCH</p>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
}
