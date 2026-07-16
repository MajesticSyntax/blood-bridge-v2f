import React from 'react';
import { Phone, Share2, Bookmark } from 'lucide-react';
import { BloodRequest, Hospital } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface RequestCardProps {
  request: BloodRequest;
  hospital: Hospital;
}

export function RequestCard({ request, hospital }: RequestCardProps) {
  const isUrgent = request.urgency === 'Very Urgent' || request.urgency === 'Urgent';
  
  let neededWithinText = 'Soon';
  try {
     const date = new Date(request.neededDate);
     neededWithinText = formatDistanceToNow(date, { addSuffix: false });
  } catch(e) {
     neededWithinText = request.neededDate;
  }

  return (
    <div className={`p-5 rounded-2xl border flex items-start gap-4 relative overflow-hidden transition-colors ${isUrgent ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-200'}`}>
      {request.urgency === 'Very Urgent' && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black uppercase rounded-bl-xl z-10">
          Very Urgent
        </div>
      )}
      {request.urgency === 'Urgent' && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-orange-100 text-orange-600 text-[10px] font-black uppercase rounded-bl-xl z-10">
          Urgent
        </div>
      )}
      
      <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center border-2 shrink-0 ${
        isUrgent ? 'bg-white border-red-600 text-red-600 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-800'
      }`}>
        <span className="text-lg font-black">{request.bloodGroup}</span>
        <span className="text-[8px] font-black uppercase leading-none">Blood</span>
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-sm font-black truncate text-slate-900">Patient: {request.guardianName}</h4>
          <span className="text-[10px] text-slate-400 shrink-0 font-bold">• {neededWithinText}</span>
        </div>
        <p className="text-xs text-slate-600 font-medium line-clamp-1 mb-4">
          {hospital?.name} • {request.units} {request.units > 1 ? 'Bags' : 'Bag'} Needed
        </p>
        <div className="flex gap-2 mt-auto">
          <button className={`px-4 py-2 rounded-xl text-[10px] font-bold shadow-md transition-colors ${
            isUrgent ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}>
            CALL NOW
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-[10px] font-bold transition-colors">
            FOLLOW
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-[10px] font-bold transition-colors">
            SHARE
          </button>
        </div>
      </div>
    </div>
  );
}
