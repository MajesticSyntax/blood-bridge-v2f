import React from 'react';
import { Search, Bell } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function Topbar({ onOpenRequestModal }: { onOpenRequestModal: () => void }) {
  const { user } = useAppContext();

  return (
    <header className="h-20 bg-white rounded-3xl border border-slate-200 shadow-sm shrink-0 px-6 flex items-center justify-between">
      <div className="flex-1 max-w-xl">
        <div className="flex items-center bg-slate-100 rounded-2xl px-4 py-2 border border-slate-200 w-full lg:w-96">
          <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
          <input 
            type="text" 
            placeholder="Search hospitals, blood groups..." 
            className="bg-transparent text-sm font-medium text-slate-700 placeholder:text-slate-400 outline-none w-full"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer">
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 border-2 border-white rounded-full"></div>
          <Bell className="w-6 h-6 text-slate-600 hover:text-slate-900 transition-colors" />
        </div>
        
        <div className="flex items-center gap-3 pl-6 border-l border-slate-200 cursor-pointer group">
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold text-slate-800">{user.name}</p>
            <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Reputation: 1,420</p>
          </div>
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-10 h-10 rounded-full object-cover border-2 border-slate-200 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
}
