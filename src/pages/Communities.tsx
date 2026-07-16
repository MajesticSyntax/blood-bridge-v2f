import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { RequestCard } from '../components/RequestCard';
import { Building2, Users } from 'lucide-react';

export function Communities() {
  const { hospitals, requests, user, toggleJoinCommunity } = useAppContext();
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | null>(hospitals[0]?.id || null);

  const selectedHospital = hospitals.find(h => h.id === selectedHospitalId);
  const isJoined = selectedHospital ? user.joinedCommunities.includes(selectedHospital.id) : false;

  const communityRequests = requests.filter(r => r.hospitalId === selectedHospitalId);

  return (
    <div className="h-full pb-6">
      <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-sm h-full overflow-y-auto no-scrollbar">
        {selectedHospital ? (
          <div className="flex flex-col min-h-full">
            <div className="shrink-0">
              <div className="relative h-48 md:h-64 bg-slate-200">
                <img 
                  src={selectedHospital.image} 
                  alt={selectedHospital.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <div className="px-8 py-6 bg-white border-b border-slate-100">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">{selectedHospital.name}</h2>
                    <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {selectedHospital.district}, {selectedHospital.division}
                    </p>
                  </div>
                  <button 
                    onClick={() => toggleJoinCommunity(selectedHospital.id)}
                    className={`px-8 py-3 rounded-xl text-sm font-bold transition-colors shadow-sm shrink-0 ${
                      isJoined 
                        ? 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200' 
                        : 'bg-[#E11D48] text-white hover:bg-red-700 shadow-red-200'
                    }`}
                  >
                    {isJoined ? 'Leave Community' : 'Join Community'}
                  </button>
                </div>
                
                <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Users className="w-5 h-5 text-slate-400" />
                    <span className="font-bold text-sm">{(selectedHospital.membersCount / 1000).toFixed(1)}k <span className="font-medium text-slate-500">Members</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <svg className="w-5 h-5 text-[#E11D48]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    <span className="font-bold text-sm">5,200+ <span className="font-medium text-slate-500">Donations</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    <span className="font-bold text-sm tracking-wide">VERIFIED HOSPITAL</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-8 px-8 border-b border-slate-200 bg-white">
                <button className="py-4 text-[#E11D48] border-b-2 border-[#E11D48] font-bold text-sm flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  Community Feed
                </button>
                <button className="py-4 text-slate-500 font-medium text-sm flex items-center gap-2 hover:text-slate-800 transition-colors">
                  <Users className="w-5 h-5" />
                  Members
                </button>
              </div>
            </div>

            <div className="flex-1 p-8 bg-slate-50 flex gap-6">
              <div className="flex-1">
                {!isJoined ? (
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Users className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-black text-slate-800 mb-2">Join to view feed</h3>
                    <p className="text-sm text-slate-500 font-medium max-w-sm">
                      You need to be a member of this hospital's community to view its active blood requests.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <button className="px-4 py-1.5 rounded border border-green-200 bg-green-50 text-green-700 text-xs font-bold tracking-wide">ACTIVE REQUESTS</button>
                      <button className="px-4 py-1.5 rounded border border-slate-200 bg-white text-slate-600 text-xs font-bold tracking-wide hover:bg-slate-50 transition-colors">CRITICAL</button>
                      <button className="px-4 py-1.5 rounded border border-slate-200 bg-white text-slate-600 text-xs font-bold tracking-wide hover:bg-slate-50 transition-colors">DONOR FOUND</button>
                    </div>
                    <div className="space-y-4">
                      {communityRequests.length > 0 ? (
                        communityRequests.map(request => (
                          <RequestCard 
                            key={request.id} 
                            request={request} 
                            hospital={selectedHospital} 
                          />
                        ))
                      ) : (
                        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
                          <p className="text-slate-500 font-medium">No active blood requests in this community right now.</p>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
              
              {isJoined && (
                <div className="w-72 shrink-0">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center sticky top-0">
                    <h3 className="font-black text-slate-900 mb-2">Need Blood?</h3>
                    <p className="text-sm text-slate-500 font-medium mb-6">Request blood quickly within this community.</p>
                    <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-colors text-sm">
                      Create Request
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 font-medium">
            Select a community to view its details
          </div>
        )}
      </div>
    </div>
  );
}
