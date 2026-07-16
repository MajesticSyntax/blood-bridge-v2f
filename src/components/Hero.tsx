import React from 'react';
import { Sparkles } from 'lucide-react';

export function Hero({ onOpenRequestModal }: { onOpenRequestModal: () => void }) {
  return (
    <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-sm">
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-bold tracking-widest uppercase">AI Assistant v1.0</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black leading-tight mb-3">
          Instant Blood Request<br/>via Smart Extraction
        </h2>
        <p className="text-white/80 text-sm max-w-sm mb-6 font-medium">
          Paste a Facebook post or upload a prescription. Gemini AI will autofill the form instantly.
        </p>
        <div className="flex gap-3">
          <button 
            onClick={onOpenRequestModal}
            className="px-6 py-3 bg-white text-red-600 font-bold rounded-2xl text-sm shadow-lg flex items-center gap-2 hover:bg-slate-50 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Try AI Assist
          </button>
          <button 
            onClick={onOpenRequestModal}
            className="px-6 py-3 bg-black/30 backdrop-blur-md text-white font-bold rounded-2xl text-sm border border-white/20 hover:bg-black/40 transition-colors"
          >
            Manual Entry
          </button>
        </div>
      </div>
      
      {/* Abstract shapes for decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-40 h-40 bg-red-900/20 rounded-full blur-2xl pointer-events-none"></div>
    </div>
  );
}
