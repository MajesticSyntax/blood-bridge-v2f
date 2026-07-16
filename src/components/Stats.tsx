import React from 'react';
import { Building2, Users, Droplets, Heart } from 'lucide-react';

export function Stats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Requests</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-black text-slate-800 tracking-tighter">320</span>
        </div>
        <p className="text-[10px] font-bold text-red-600 mt-2 uppercase">+12 Urgent</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Lives Impacted</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-black text-slate-800 tracking-tighter">8.7k</span>
        </div>
        <p className="text-[10px] font-bold text-teal-600 mt-2 uppercase">This Month</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Hospitals</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-black text-slate-800 tracking-tighter">120</span>
        </div>
        <p className="text-[10px] font-bold text-blue-600 mt-2 uppercase">Active Communities</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Donors</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-black text-slate-800 tracking-tighter">12k</span>
        </div>
        <p className="text-[10px] font-bold text-green-600 mt-2 uppercase">Ready to Help</p>
      </div>
    </div>
  );
}
