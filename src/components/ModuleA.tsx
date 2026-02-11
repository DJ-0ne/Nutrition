
import React, { useState, useEffect } from 'react';
import { AnthropometricData } from '../types';
import { COMMON_CONDITIONS } from '../constants';

interface ModuleAProps {
  data: AnthropometricData | null;
  onSave: (data: AnthropometricData) => void;
}

const ModuleA: React.FC<ModuleAProps> = ({ data, onSave }) => {
  const [formData, setFormData] = useState<Partial<AnthropometricData>>(data || {
    heightCm: 170,
    weightKg: 70,
    age: 25,
    sex: 'male',
    waistCm: undefined,
    conditions: [],
    conditionsOnly: ''
  });

  const [showManualInput, setShowManualInput] = useState(false);

  useEffect(() => {
    if (data) {
      setFormData(data);
      if (data.conditions?.includes('Other (Specify)')) {
        setShowManualInput(true);
      }
    }
  }, [data]);


  const toggleCondition = (condition: string) => {
    let current = formData.conditions || [];

    if (condition === 'None / Not Applicable') {
      // If selecting None, clear everything else
      if (!current.includes('None / Not Applicable')) {
        setFormData({ ...formData, conditions: ['None / Not Applicable'], conditionsOnly: '' });
        setShowManualInput(false);
      } else {
        // If unselecting None, just clear it
        setFormData({ ...formData, conditions: [] });
      }
      return;
    }

    // If selecting something else, remove None
    if (current.includes('None / Not Applicable')) {
      current = [];
    }

    if (current.includes(condition)) {
      setFormData({ ...formData, conditions: current.filter(c => c !== condition) });
    } else {
      setFormData({ ...formData, conditions: [...current, condition] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validation: Must select at least one condition (or None)
    if (!formData.conditions || formData.conditions.length === 0) {
      alert("Please indicate your underlying health conditions. Select 'None / Not Applicable' if you have none.");
      return;
    }

    if (formData.heightCm && formData.weightKg && formData.age && formData.sex) {
      onSave({
        ...formData as AnthropometricData,
        date: new Date().toISOString()
      });
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="text-center lg:text-left transition-all duration-500">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">User Profile & Health</h2>
        <p className="text-sm text-slate-500 font-medium mt-2">Clinical baselines and medical context for personalized insights.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8 transition-all duration-500">
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white/50 space-y-8 relative overflow-hidden group hover:shadow-[0_30px_60px_rgba(168,85,247,0.1)] hover:border-purple-200/50 transition-all duration-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-all duration-700"></div>

          {/* Section 1: Basic Anthro */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Height (cm)</label>
              <input
                type="number"
                value={formData.heightCm || ''}
                onChange={e => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                className="w-full bg-slate-50/50 border-2 border-slate-100 focus:border-purple-500 focus:bg-white rounded-2xl p-4 text-xl font-black text-slate-800 transition-all duration-300 outline-none shadow-sm focus:shadow-lg focus:shadow-purple-200/50 placeholder:text-slate-300"
                placeholder="170"
                required
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Weight (kg)</label>
              <input
                type="number"
                value={formData.weightKg || ''}
                onChange={e => setFormData({ ...formData, weightKg: Number(e.target.value) })}
                className="w-full bg-slate-50/50 border-2 border-slate-100 focus:border-purple-500 focus:bg-white rounded-2xl p-4 text-xl font-black text-slate-800 transition-all duration-300 outline-none shadow-sm focus:shadow-lg focus:shadow-purple-200/50 placeholder:text-slate-300"
                placeholder="70"
                required
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Age</label>
              <input
                type="number"
                value={formData.age || ''}
                onChange={e => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full bg-slate-50/50 border-2 border-slate-100 focus:border-purple-500 focus:bg-white rounded-2xl p-4 text-xl font-black text-slate-800 transition-all duration-300 outline-none shadow-sm focus:shadow-lg focus:shadow-purple-200/50 placeholder:text-slate-300"
                placeholder="25"
                required
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sex</label>
              <div className="grid grid-cols-2 gap-2 bg-slate-50/50 p-2 rounded-2xl border-2 border-slate-100">
                <button type="button" onClick={() => setFormData({ ...formData, sex: 'male' })} className={`py-3 rounded-xl text-xs font-black transition-all duration-300 ${formData.sex === 'male' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-200/50' : 'text-slate-400 hover:text-slate-600'}`}>MALE</button>
                <button type="button" onClick={() => setFormData({ ...formData, sex: 'female' })} className={`py-3 rounded-xl text-xs font-black transition-all duration-300 ${formData.sex === 'female' ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-200/50' : 'text-slate-400 hover:text-slate-600'}`}>FEMALE</button>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

          {/* Section 2: Health Conditions */}
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                Medical Profile <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-md text-[9px] font-bold">REQUIRED</span>
              </label>
              <div className="text-[10px] text-slate-400 font-medium italic">Select all that apply</div>
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {COMMON_CONDITIONS.map((cond) => {
                const isActive = formData.conditions?.includes(cond);
                const isNone = cond === 'None / Not Applicable';
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => toggleCondition(cond)}
                    className={`w-full text-left px-5 py-4 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center justify-between group ${isActive
                        ? isNone
                          ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-500 shadow-lg shadow-emerald-100/50'
                          : 'bg-purple-50 text-purple-700 border-2 border-purple-500 shadow-lg shadow-purple-100/50'
                        : 'bg-white border-2 border-slate-100 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                  >
                    <span>{cond}</span>
                    {isActive && (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${isNone ? 'bg-emerald-500' : 'bg-purple-500'}`}>
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Manual Entry for "Other" */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="manual_condition"
                  checked={showManualInput}
                  onChange={(e) => {
                    setShowManualInput(e.target.checked);
                    if (!e.target.checked) setFormData(prev => ({ ...prev, conditionsOnly: '' }));
                  }}
                  className="w-5 h-5 rounded-md border-slate-300 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="manual_condition" className="text-sm font-bold text-slate-600 select-none cursor-pointer">Other Condition (Not Listed)</label>
              </div>

              {showManualInput && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <input
                    type="text"
                    value={formData.conditionsOnly || ''}
                    onChange={e => setFormData({ ...formData, conditionsOnly: e.target.value })}
                    className="w-full bg-white border-2 border-purple-100 focus:border-purple-500 rounded-2xl p-4 text-sm font-medium text-slate-800 transition-all duration-300 outline-none shadow-sm focus:shadow-lg placeholder:text-slate-300"
                    placeholder="e.g., PCOS, Hypothyroidism..."
                  />
                </div>
              )}
            </div>

          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-black text-white font-black py-6 rounded-3xl shadow-2xl shadow-slate-400/20 transition-all duration-500 transform hover:scale-[1.01] active:scale-[0.99] tracking-widest uppercase flex items-center justify-center gap-3 group"
        >
          <span>Save Profile</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </form>
    </div>
  );
};
export default ModuleA;
