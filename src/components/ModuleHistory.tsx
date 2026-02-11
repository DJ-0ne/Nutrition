import React, { useMemo } from 'react';
import { FoodLog } from '../types';

interface ModuleHistoryProps {
    logs: FoodLog[];
}

const ModuleHistory: React.FC<ModuleHistoryProps> = ({ logs }) => {
    // Process logs to get last 90 days of real data
    const historyData = useMemo(() => {
        const dailyCalories = new Map<string, number>();

        logs.forEach(log => {
            // Ensure we parse the date consistently
            const dateStr = new Date(log.date).toISOString().split('T')[0];
            const current = dailyCalories.get(dateStr) || 0;
            dailyCalories.set(dateStr, current + log.nutrients.calories);
        });

        return Array.from({ length: 90 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            return {
                date: d,
                dateStr,
                calories: dailyCalories.get(dateStr) || 0
            };
        }).reverse(); // Show oldest to newest
    }, [logs]);

    const averageCalories = useMemo(() => {
        const daysWithData = historyData.filter(d => d.calories > 0);
        if (daysWithData.length === 0) return 0;
        const total = daysWithData.reduce((acc, d) => acc + d.calories, 0);
        return Math.round(total / daysWithData.length);
    }, [historyData]);

    // Helper to determine day of week for the first item to align grid if needed
    // However, a simple 7-col grid works well if we just list them. 
    // Ideally, we align the first day to its correct column. 
    // Let's create empty placeholders for the start if we want perfect alignment.
    // Monday = 0, Sunday = 6 in our array ['Sun', 'Mon'...] if we follow Date.getDay() (0=Sun)

    const gridItems = useMemo(() => {
        const firstDay = historyData[0].date.getDay(); // 0 (Sun) to 6 (Sat)
        // Create empty slots for days before the first date in the 90-day range
        const blanks = Array.from({ length: firstDay }, (_, i) => ({ blank: true, key: `blank-${i}` }));
        return [...blanks, ...historyData];
    }, [historyData]);

    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
            <header className="flex flex-col md:flex-row justify-between items-end gap-6 text-center md:text-left border-b border-slate-100 pb-8">
                <div>
                    <h2 className="text-4xl font-black text-slate-800 tracking-tighter bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">90-Day History</h2>
                    <p className="text-slate-500 font-medium mt-2 text-lg">Your long-term caloric journey.</p>
                </div>
                <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-emerald-100 shadow-xl shadow-emerald-100/50 transition-all hover:scale-105">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600/70 mb-1">90-Day Daily Average</p>
                    <p className="text-3xl font-black text-slate-800 tracking-tight">
                        {averageCalories > 0 ? averageCalories.toLocaleString() : '--'}
                        <span className="text-sm text-slate-400 font-bold ml-1">kcal</span>
                    </p>
                </div>
            </header>

            <div className="bg-white/80 backdrop-blur-2xl p-6 md:p-10 rounded-[2.5rem] shadow-[0_20px_60px_rgba(16,185,129,0.08)] border border-white/60 relative overflow-hidden">
                {/* Decorative blob */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                <div className="grid grid-cols-7 gap-1 sm:gap-3 md:gap-4 relative z-10">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-[10px] sm:text-[11px] font-black uppercase text-slate-400 tracking-widest py-2 md:py-4">
                            {day}
                        </div>
                    ))}
                    {gridItems.map((item: any, idx) => {
                        if (item.blank) {
                            return <div key={item.key} className="aspect-square rounded-2xl bg-slate-50/30 border border-slate-50/50"></div>;
                        }

                        const day = item as { date: Date, calories: number };

                        let intensityClass = 'bg-slate-50 border-slate-100/50 text-slate-300';
                        let shadowClass = '';

                        if (day.calories > 0) {
                            if (day.calories > 2400) {
                                // High: Vibrant Rose/Pink Gradient
                                intensityClass = 'bg-gradient-to-br from-rose-500 to-pink-600 border-transparent text-white shadow-lg shadow-rose-200/50';
                                shadowClass = 'hover:shadow-rose-400/50 hover:-translate-y-1';
                            } else if (day.calories < 1200) {
                                // Low: Vibrant Amber/Orange Gradient
                                intensityClass = 'bg-gradient-to-br from-amber-400 to-orange-500 border-transparent text-white shadow-lg shadow-orange-200/50';
                                shadowClass = 'hover:shadow-orange-400/50 hover:-translate-y-1';
                            } else {
                                // Optimal: Vibrant Emerald/Teal Gradient
                                intensityClass = 'bg-gradient-to-br from-emerald-400 to-teal-500 border-transparent text-white shadow-lg shadow-emerald-200/50';
                                shadowClass = 'hover:shadow-emerald-400/50 hover:-translate-y-1';
                            }
                        } else {
                            // Empty: Subtle but clearer date
                            intensityClass = 'bg-slate-50 border-slate-100 text-slate-400';
                            shadowClass = 'hover:border-slate-300 hover:shadow-sm';
                        }

                        return (
                            <div
                                key={idx}
                                className={`
                                aspect-square rounded-2xl flex flex-col items-center justify-center border transition-all duration-300 cursor-pointer group relative z-10 
                                ${intensityClass} ${shadowClass}
                            `}
                            >
                                <span className={`text-[10px] sm:text-xs font-bold mb-0.5 ${day.calories > 0 ? 'opacity-90 mix-blend-screen' : 'opacity-50'}`}>{day.date.getDate()}</span>
                                {day.calories > 0 && (
                                    <span className="text-[9px] sm:text-[10px] font-black tracking-tight leading-3 opacity-100 drop-shadow-sm">
                                        {(day.calories / 1000).toFixed(1)}k
                                    </span>
                                )}

                                {/* Tooltip */}
                                <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-2 bg-slate-900/95 backdrop-blur-md text-white text-xs py-2 px-3 rounded-xl pointer-events-none transition-all transform translate-y-2 group-hover:translate-y-0 shadow-2xl whitespace-nowrap z-50 font-medium">
                                    <span className="block text-[8px] text-slate-400 uppercase tracking-widest mb-0.5">{day.date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                                    <span className={`font-black tracking-wide text-sm ${day.calories > 2400 ? 'text-rose-400' : day.calories < 1200 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                        {day.calories.toLocaleString()} kcal
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-8 md:mt-12 flex flex-wrap gap-4 md:gap-8 justify-center border-t border-slate-100 pt-8">
                    <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-slate-100 shadow-sm">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md"></div>
                        <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Optimal</span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-slate-100 shadow-sm">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-md"></div>
                        <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Low</span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-slate-100 shadow-sm">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 shadow-md"></div>
                        <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">High</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModuleHistory;
