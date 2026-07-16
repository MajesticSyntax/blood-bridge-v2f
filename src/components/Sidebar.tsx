import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Droplet, 
  Bell, 
  Bookmark, 
  FileText, 
  LayoutDashboard,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAppContext } from '../context/AppContext';

const NAV_ITEMS = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Communities', icon: Users, path: '/communities' },
  { name: 'Blood Requests', icon: Droplet, path: '/requests' },
  { name: 'Notifications', icon: Bell, path: '/notifications', badge: 3 },
  { name: 'Saved', icon: Bookmark, path: '/saved' },
  { name: 'My Requests', icon: FileText, path: '/my-requests' },
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
];

export function Sidebar({ onOpenRequestModal }: { onOpenRequestModal: () => void }) {
  return (
    <aside className="w-64 flex-shrink-0 bg-white rounded-3xl border border-slate-200 shadow-sm h-full flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-200 shrink-0">
          <Droplet className="w-6 h-6 fill-current" />
        </div>
        <span className="text-xl font-black tracking-tighter text-slate-800">BLOOD<span className="text-red-600">BRIDGE</span></span>
      </div>

      <nav className="flex-1 px-4 space-y-3 overflow-y-auto no-scrollbar">
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4 px-2">Navigation</h3>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-bold transition-colors border",
              isActive 
                ? "bg-red-50 text-red-600 border-red-100" 
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-100"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-4 h-4" />
              {item.name}
            </div>
            {item.badge && (
              <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 mt-auto">
        <button onClick={onOpenRequestModal} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]">
          <Droplet className="w-5 h-5 fill-current text-red-500" />
          NEW REQUEST
        </button>
        <p className="text-[10px] font-bold text-slate-400 mt-4 text-center tracking-widest uppercase">© 2026 BloodBridge</p>
      </div>
    </aside>
  );
}
