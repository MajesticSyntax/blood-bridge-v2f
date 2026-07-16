import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { RequestCard } from '../components/RequestCard';
import { useAppContext } from '../context/AppContext';

export function Dashboard({ onOpenRequestModal }: { onOpenRequestModal: () => void }) {
  const { requests, hospitals } = useAppContext();
  
  // Show active requests, sorted by urgency
  const activeRequests = requests
    .filter(r => r.status === 'Active')
    .sort((a, b) => {
       const uA = a.urgency === 'Very Urgent' ? 3 : a.urgency === 'Urgent' ? 2 : 1;
       const uB = b.urgency === 'Very Urgent' ? 3 : b.urgency === 'Urgent' ? 2 : 1;
       return uB - uA;
    });

  return (
    <div className="flex flex-col gap-6 pb-6 h-full">
      <Hero onOpenRequestModal={onOpenRequestModal} />
      <Stats />
      
      <section className="bg-white rounded-3xl border border-slate-200 flex flex-col shadow-sm flex-1">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between rounded-t-3xl shrink-0">
          <div className="flex gap-4">
            <button className="text-sm font-black text-red-600 border-b-2 border-red-600 pb-1">EMERGENCY</button>
            <button className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">ACTIVE</button>
            <button className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors hidden sm:block">DONOR FOUND</button>
          </div>
          <div className="flex gap-2 items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-widest">Sort By: Urgency</span>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto no-scrollbar">
          {activeRequests.map(request => {
            const hospital = hospitals.find(h => h.id === request.hospitalId);
            return (
              <RequestCard 
                key={request.id} 
                request={request} 
                hospital={hospital!} 
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
