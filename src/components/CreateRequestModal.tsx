import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { BloodGroup, UrgencyLevel } from '../types';

interface CreateRequestModalProps {
  onClose: () => void;
}

export function CreateRequestModal({ onClose }: CreateRequestModalProps) {
  const { hospitals, addRequest } = useAppContext();
  const [step, setStep] = useState(1);
  const [aiText, setAiText] = useState('');
  
  const [formData, setFormData] = useState({
    bloodGroup: '' as BloodGroup | '',
    units: 1,
    urgency: 'Normal' as UrgencyLevel,
    hospitalId: hospitals[0]?.id || '',
    neededDate: '',
    guardianName: '',
    contactNumber: ''
  });

  const [isExtracting, setIsExtracting] = useState(false);

  const handleAiExtract = async () => {
     if (!aiText.trim()) return;
     
     setIsExtracting(true);
     try {
       const response = await fetch('/api/extract-request', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ text: aiText })
       });
       
       if (response.ok) {
         const data = await response.json();
         setFormData(prev => ({
           ...prev,
           bloodGroup: data.bloodGroup || prev.bloodGroup,
           units: data.units || prev.units,
           urgency: data.urgency || prev.urgency,
           guardianName: data.guardianName || prev.guardianName,
           contactNumber: data.contactNumber || prev.contactNumber
         }));
       }
     } catch (e) {
       console.error("AI extraction failed", e);
     } finally {
       setIsExtracting(false);
       setStep(2);
     }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bloodGroup || !formData.hospitalId) return;
    
    addRequest({
      bloodGroup: formData.bloodGroup as BloodGroup,
      units: formData.units,
      urgency: formData.urgency,
      hospitalId: formData.hospitalId,
      neededDate: formData.neededDate || new Date().toISOString(),
      guardianName: formData.guardianName,
      contactNumber: formData.contactNumber,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            {step === 1 ? 'AI Assist' : 'Blood Request'}
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {step === 1 ? (
            <div className="space-y-6">
               <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm mb-6 border border-blue-100">
                 <p className="font-semibold mb-1 flex items-center gap-2">
                   <Sparkles className="w-4 h-4" /> Smart Auto-fill
                 </p>
                 <p>Paste a Facebook post or SMS below, and our AI will extract all the details for you.</p>
               </div>
               
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Paste Request Text</label>
                 <textarea 
                   value={aiText}
                   onChange={e => setAiText(e.target.value)}
                   placeholder="e.g. Need B+ blood urgently at Dhaka Medical College. Contact 017..."
                   className="w-full h-32 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-100 focus:border-red-400 outline-none resize-none transition-all"
                 />
               </div>
               
               <div className="flex gap-3">
                 <button 
                   onClick={() => setStep(2)}
                   className="flex-1 py-3 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                 >
                   Skip, enter manually
                 </button>
                 <button 
                   onClick={handleAiExtract}
                   disabled={isExtracting || !aiText.trim()}
                   className="flex-1 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-colors flex items-center justify-center gap-2"
                 >
                   <Sparkles className={`w-4 h-4 ${isExtracting ? 'animate-spin' : ''}`} /> 
                   {isExtracting ? 'Extracting...' : 'Extract'}
                 </button>
               </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Blood Group</label>
                  <select 
                    required
                    value={formData.bloodGroup}
                    onChange={e => setFormData({...formData, bloodGroup: e.target.value as BloodGroup})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-400"
                  >
                    <option value="" disabled>Select group</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Units Needed</label>
                  <select 
                    value={formData.units}
                    onChange={e => setFormData({...formData, units: Number(e.target.value)})}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-400"
                  >
                    {[1, 2, 3, 4, 5, 6].map(n => (
                      <option key={n} value={n}>{n} {n > 1 ? 'Units' : 'Unit'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                 <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Urgency Level</label>
                 <div className="grid grid-cols-3 gap-2">
                   {['Normal', 'Urgent', 'Very Urgent'].map(level => (
                     <button
                       key={level}
                       type="button"
                       onClick={() => setFormData({...formData, urgency: level as UrgencyLevel})}
                       className={`py-2 text-xs font-semibold rounded-lg border transition-colors ${
                         formData.urgency === level 
                          ? level === 'Very Urgent' ? 'bg-red-50 border-red-200 text-red-700'
                          : level === 'Urgent' ? 'bg-orange-50 border-orange-200 text-orange-700'
                          : 'bg-green-50 border-green-200 text-green-700'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                       }`}
                     >
                       {level}
                     </button>
                   ))}
                 </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Hospital</label>
                <select 
                  required
                  value={formData.hospitalId}
                  onChange={e => setFormData({...formData, hospitalId: e.target.value})}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-400"
                >
                  {hospitals.map(h => (
                    <option key={h.id} value={h.id}>{h.name} - {h.district}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Guardian Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.guardianName}
                  onChange={e => setFormData({...formData, guardianName: e.target.value})}
                  placeholder="Patient's guardian name"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Contact Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.contactNumber}
                  onChange={e => setFormData({...formData, contactNumber: e.target.value})}
                  placeholder="e.g. 017XXXXXX"
                  className="w-full p-2.5 bg-red-50 border border-red-200 rounded-lg text-sm outline-none focus:border-red-400 text-red-900 placeholder:text-red-300"
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-colors shadow-md shadow-red-200"
                >
                  Publish Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
