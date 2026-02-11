
import React, { useState, useMemo } from 'react';
import { FoodLog, FoodItem, PortionOption, SubscriptionTier, AnthropometricData } from '../types';
import { MOCK_FOODS } from '../data/mockFoods';
import { ICONS, MEAL_TYPES } from '../constants';
import { getDietaryInsights } from '../services/geminiService';

interface ModuleDProps {
  logs: FoodLog[];
  userTier: SubscriptionTier;
  anthroData: AnthropometricData | null;
  onLog: (log: FoodLog) => void;
  onClear: () => void;
}

const ModuleD: React.FC<ModuleDProps> = ({ logs, userTier, onLog, onClear, anthroData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [selectedPortion, setSelectedPortion] = useState<PortionOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [mealType, setMealType] = useState<FoodLog['mealType']>('breakfast');
  const [showInsights, setShowInsights] = useState(false);
  const [insightText, setInsightText] = useState<string | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [finished, setFinished] = useState(true);

  const filteredFoods = useMemo(() => {
    if (!searchTerm) return [];
    const lower = searchTerm.toLowerCase();
    return MOCK_FOODS.filter(f =>
      f.englishName.toLowerCase().includes(lower) ||
      f.swahiliName.toLowerCase().includes(lower) ||
      f.localNames?.some(n => n.toLowerCase().includes(lower))
    );
  }, [searchTerm]);

  const handleLog = () => {
    if (selectedFood && selectedPortion) {
      const grams = selectedPortion.gramEquivalent * quantity;
      const nutrients = Object.entries(selectedFood.nutrientsPer100g).reduce((acc, [key, val]) => {
        // @ts-ignore
        acc[key] = (val * grams) / 100;
        return acc;
      }, {} as any);

      onLog({
        id: Math.random().toString(36).substr(2, 9),
        foodId: selectedFood.id,
        foodName: selectedFood.englishName,
        portionId: selectedPortion.id,
        portionName: selectedPortion.name,
        grams,
        mealType,
        date: new Date().toISOString(),
        nutrients,
        finished
      });

      setSelectedFood(null);
      setSelectedPortion(null);
      setSearchTerm('');
    }
  };

  const handleGenerateInsights = async () => {
    if (!anthroData) {
      alert("Please set up your profile in Anthropometric (Module A) first.");
      return;
    }
    setLoadingInsights(true);
    // Explicitly passing anthroData which now includes conditions
    const insights = await getDietaryInsights(logs, anthroData);
    setInsightText(insights);
    setLoadingInsights(false);
    setShowInsights(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Left Workspace: Logging Interface */}
      <div className="lg:col-span-7 space-y-6">
        <header className="flex justify-between items-center transition-all duration-500 hover:translate-y-[-2px]">
          <div className="transition-all duration-300">
            <h2 className="text-2xl font-black text-slate-800 transition-all duration-300 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Dietary Workspace</h2>
            <p className="text-sm text-slate-500 font-medium transition-colors duration-300 hover:text-slate-700">Input meal data using Kenyan household measures.</p>
          </div>
          <button
            onClick={onClear}
            className="text-xs text-red-600 font-black px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-300 border border-red-100 hover:scale-105 hover:shadow-lg shadow-red-100/50"
          >
            CLEAR LOGS
          </button>
        </header>

        {/* Log Form Card */}
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white/50 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(234,88,12,0.1)] hover:border-orange-200/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-orange-500/10 transition-all duration-700 pointer-events-none"></div>

          {!selectedFood ? (
            <div className="relative transition-all duration-300 z-10">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 transition-colors duration-300">
                <ICONS.Search />
              </div>
              <input
                type="text"
                className="w-full bg-slate-50/50 border-2 border-slate-100 focus:border-orange-500 focus:bg-white rounded-2xl pl-12 p-4 text-slate-800 transition-all duration-300 font-medium placeholder:text-slate-400 shadow-sm focus:shadow-lg focus:shadow-orange-200/50 text-lg"
                placeholder="Find Kenyan food (e.g., Sukuma Wiki, Githeri...)"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              {filteredFoods.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl rounded-2xl mt-4 max-h-72 overflow-y-auto z-50 divide-y divide-slate-100 transition-all duration-300 scrollbar-hide">
                  {filteredFoods.map((f, idx) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFood(f)}
                      className="w-full text-left p-4 hover:bg-orange-50 transition-all duration-300 group flex items-center justify-between animate-in fade-in slide-in-from-left-4 duration-300"
                      style={{ animationDelay: `${idx * 30}ms` }}
                    >
                      <div className="transition-all duration-300">
                        <p className="font-bold text-slate-800 text-base transition-colors duration-300 group-hover:text-orange-700">{f.englishName}</p>
                        <p className="text-xs text-slate-400 font-medium italic transition-colors duration-300 group-hover:text-orange-600">{f.swahiliName}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 bg-gradient-to-br from-orange-600 to-red-600 text-white p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg shadow-orange-200/50">
                        <ICONS.Plus />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8 animate-in zoom-in-95 duration-300 z-10 relative">
              <div className="flex justify-between items-center bg-gradient-to-r from-orange-600 to-red-600 p-6 rounded-2xl text-white shadow-lg shadow-orange-200/50 transition-all duration-300 hover:shadow-orange-400/50 group/header">
                <div className="transition-all duration-300">
                  <p className="text-xs font-black uppercase tracking-widest opacity-80 transition-opacity duration-300">Selected Component</p>
                  <p className="text-2xl font-black transition-all duration-300 group-hover/header:text-orange-100">{selectedFood.englishName}</p>
                  <p className="text-sm font-medium opacity-90 italic transition-opacity duration-300">{selectedFood.swahiliName}</p>
                </div>
                <button
                  onClick={() => setSelectedFood(null)}
                  className="bg-white/20 hover:bg-white/40 p-2 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Portion System</label>
                  <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {selectedFood.commonPortions.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPortion(p)}
                        className={`flex items-center justify-between p-4 text-sm font-bold rounded-2xl border-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${selectedPortion?.id === p.id ? 'bg-orange-50/50 border-orange-500 text-orange-800 shadow-lg shadow-orange-100/50' : 'bg-slate-50 border-transparent text-slate-500 hover:bg-white hover:border-orange-200'}`}
                      >
                        <span className="transition-all duration-300">{p.name}</span>
                        <span className="text-[10px] opacity-60 transition-opacity duration-300 bg-white/50 px-2 py-1 rounded-md">{p.gramEquivalent}g</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantity Multiplier</label>
                    <div className="flex items-center bg-slate-50 border-2 border-slate-100 rounded-2xl p-2 focus-within:border-orange-500 transition-all duration-300 shadow-sm focus-within:shadow-lg focus-within:shadow-orange-200/50">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-orange-600 font-bold text-xl transition-all duration-300 hover:scale-110 hover:bg-white rounded-xl">-</button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={e => setQuantity(Number(e.target.value))}
                        className="flex-1 bg-transparent border-none text-center font-black text-2xl text-slate-800 focus:ring-0"
                      />
                      <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-orange-600 font-bold text-xl transition-all duration-300 hover:scale-110 hover:bg-white rounded-xl">+</button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meal Context</label>
                    <div className="relative">
                      <select
                        value={mealType}
                        onChange={e => setMealType(e.target.value as any)}
                        className="w-full bg-slate-50 border-2 border-slate-100 focus:border-orange-500 focus:bg-white rounded-2xl p-4 font-bold text-slate-700 appearance-none transition-all duration-300 shadow-sm focus:shadow-lg focus:shadow-orange-200/50 cursor-pointer"
                      >
                        {MEAL_TYPES.map(m => (
                          <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consumption Status</label>
                    <div className="flex bg-slate-50 p-1 rounded-2xl border-2 border-slate-100">
                      <button
                        onClick={() => setFinished(true)}
                        className={`flex-1 py-3 rounded-xl text-xs font-black transition-all duration-300 ${finished ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        FINISHED
                      </button>
                      <button
                        onClick={() => setFinished(false)}
                        className={`flex-1 py-3 rounded-xl text-xs font-black transition-all duration-300 ${!finished ? 'bg-white text-red-500 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        LEFTOVERS
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLog}
                disabled={!selectedPortion}
                className="w-full bg-slate-900 hover:bg-black text-white font-black py-5 rounded-2xl shadow-xl shadow-slate-400/20 disabled:opacity-50 transition-all duration-500 transform hover:scale-[1.01] active:scale-[0.99] hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                <span>COMMIT TO DIARY</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar: Totals & Insights */}
      <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
        <section className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl transition-all duration-500 hover:shadow-3xl border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/20 transition-all duration-700"></div>

          <h3 className="text-xs font-black uppercase tracking-[0.2em] opacity-50 mb-6 relative z-10">Real-Time Nutritional Snapshot</h3>
          <div className="grid grid-cols-2 gap-6 relative z-10">
            <div className="space-y-1 transition-all duration-300 hover:scale-105 origin-left">
              <p className="text-4xl font-black text-emerald-400 tracking-tighter">{logs.reduce((s, l) => s + l.nutrients.calories, 0).toFixed(0)}</p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-white">Total kCal</p>
            </div>
            <div className="space-y-1 transition-all duration-300 hover:scale-105 origin-left">
              <p className="text-3xl font-black text-blue-400 tracking-tight">{logs.reduce((s, l) => s + l.nutrients.protein, 0).toFixed(1)}<span className="text-sm ml-0.5 text-blue-300">g</span></p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-white">Protein</p>
            </div>
            <div className="space-y-1 transition-all duration-300 hover:scale-105 origin-left">
              <p className="text-3xl font-black text-amber-400 tracking-tight">{logs.reduce((s, l) => s + l.nutrients.carbs, 0).toFixed(1)}<span className="text-sm ml-0.5 text-amber-300">g</span></p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-white">Carbohydrates</p>
            </div>
            <div className="space-y-1 transition-all duration-300 hover:scale-105 origin-left">
              <p className="text-3xl font-black text-rose-400 tracking-tight">{logs.reduce((s, l) => s + l.nutrients.fat, 0).toFixed(1)}<span className="text-sm ml-0.5 text-rose-300">g</span></p>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 text-white">Fats</p>
            </div>
          </div>
        </section>

        {/* Action: Generate Insights */}
        {logs.length > 0 && (
          <div className="space-y-4 transition-all duration-500">
            {userTier === SubscriptionTier.FREE ? (
              <div className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl border border-white/50 text-center transition-all duration-500 hover:shadow-lg hover:border-orange-200/50">
                <p className="text-xs font-black text-slate-800 uppercase tracking-widest mb-2">Upgrade for AI Analysis</p>
                <button onClick={() => window.location.hash = '#settings'} className="text-orange-600 text-[10px] font-black underline hover:text-orange-700 hover:scale-105 inline-block transition-all">VIEW PRO FEATURES</button>
              </div>
            ) : (
              <button
                onClick={handleGenerateInsights}
                disabled={loadingInsights}
                className="w-full bg-white border-2 border-orange-100 text-orange-600 font-black py-4 rounded-3xl hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-[1.01] active:scale-[0.99] shadow-sm hover:shadow-orange-100"
              >
                {loadingInsights ? <div className="w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" /> : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                {loadingInsights ? 'ANALYZING PATTERNS...' : 'AI CLINICAL INSIGHTS'}
              </button>
            )}

            {showInsights && insightText && (
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-3xl border border-orange-100 animate-in slide-in-from-top-4 duration-300 shadow-sm relative">
                <div className="flex justify-between items-center mb-4 border-b border-orange-100 pb-2">
                  <h4 className="text-xs font-black text-orange-800 uppercase tracking-widest">Diagnostic Summary</h4>
                  <button onClick={() => setShowInsights(false)} className="text-orange-400 hover:text-orange-600 transition-colors duration-300 font-bold text-lg">✕</button>
                </div>
                <div className="text-sm text-slate-700 leading-relaxed font-medium markdown-prose">
                  {insightText}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Detailed Logs List */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_20px_40px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_60px_rgba(234,88,12,0.1)] hover:border-orange-200/50">
          <div className="p-4 bg-slate-50/80 backdrop-blur-sm border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Entry History</h3>
            <span className="text-[10px] font-bold text-slate-300">{logs.length} ITEMS</span>
          </div>
          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto custom-scrollbar">
            {logs.map((log, idx) => {
              const mealLabel = MEAL_TYPES.find(m => m.value === log.mealType)?.label || log.mealType;
              return (
                <div key={log.id} className="p-4 hover:bg-orange-50/30 transition-all duration-300 flex justify-between items-center group animate-in fade-in slide-in-from-left-4" style={{ animationDelay: `${idx * 30}ms` }}>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-wider text-slate-300 mb-0.5 text-orange-400/80">{mealLabel}</p>
                    <p className="font-bold text-slate-800 text-sm group-hover:text-orange-700 transition-colors">{log.foodName}</p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      {log.portionName} • {log.grams}g • <span className={log.finished ? 'text-emerald-500' : 'text-red-400'}>{log.finished ? 'Finished' : 'Leftovers'}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-700 text-xs">{log.nutrients.calories.toFixed(0)} kcal</p>
                  </div>
                </div>
              );
            })}
            {logs.length === 0 && (
              <div className="p-12 text-center text-slate-400 text-sm font-medium">
                No entries recorded today.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleD;
