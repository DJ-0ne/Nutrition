import React, { useState } from 'react';
import { MEAL_TYPES, ICONS } from '../constants';

interface RecallItem {
    id: string;
    food: string;
    finished: boolean;
}

interface IDDSGroup {
    id: number;
    name: string;
    examples: string;
}

const IDDS_GROUPS: IDDSGroup[] = [
    { id: 1, name: 'Cereals/Grains', examples: 'Rice, maize, wheat, bread, porridge, noodles' },
    { id: 2, name: 'Vitamin A-Rich Veg/Tubers', examples: 'Carrots, pumpkin, sweet potatoes (orange), dark leafy greens' },
    { id: 3, name: 'White Tubers/Roots', examples: 'Potatoes, cassava, white yams' },
    { id: 4, name: 'Other Vegetables', examples: 'Tomato, onion, cucumber, cabbage' },
    { id: 5, name: 'Other Fruits', examples: 'Banana, apple, mango, citrus' },
    { id: 6, name: 'Meat, Poultry, Offal', examples: 'Beef, chicken, goat, liver, kidney' },
    { id: 7, name: 'Eggs', examples: 'Chicken, duck, or other eggs' },
    { id: 8, name: 'Fish & Seafood', examples: 'Fresh or dried fish, shellfish' },
    { id: 9, name: 'Pulses, Legumes, Nuts', examples: 'Beans, lentils, peanuts, soy, cashew' },
    { id: 10, name: 'Milk & Milk Products', examples: 'Fresh milk, yogurt, cheese' },
    { id: 11, name: 'Oils & Fats', examples: 'Butter, oil, ghee' },
    { id: 12, name: 'Sweets/Sugar', examples: 'Sugar, honey, candy, sugary drinks' },
    { id: 13, name: 'Condiments/Spices', examples: 'Spices, tea, coffee, sauces' },
];

const ModuleRecall: React.FC = () => {
    const [recallData, setRecallData] = useState<Record<string, Record<string, RecallItem[]>>>({}); // Date -> Meal -> Items
    const [currentInput, setCurrentInput] = useState<Record<string, string>>({});
    const [selectedDate, setSelectedDate] = useState<string>(new Date(Date.now() - 86400000).toISOString().split('T')[0]); // Default yesterday
    const [iddsScores, setIddsScores] = useState<Record<string, Record<number, boolean>>>({}); // Date -> GroupId -> bool

    const handleAddItem = (mealValue: string) => {
        if (!currentInput[mealValue]?.trim()) return;

        const newItem: RecallItem = {
            id: Date.now().toString(),
            food: currentInput[mealValue],
            finished: true // Default to true
        };

        setRecallData(prev => ({
            ...prev,
            [selectedDate]: {
                ...(prev[selectedDate] || {}),
                [mealValue]: [...(prev[selectedDate]?.[mealValue] || []), newItem]
            }
        }));
        setCurrentInput(prev => ({ ...prev, [mealValue]: '' }));
    };

    const toggleFinished = (mealValue: string, itemId: string) => {
        setRecallData(prev => ({
            ...prev,
            [selectedDate]: {
                ...(prev[selectedDate] || {}),
                [mealValue]: (prev[selectedDate]?.[mealValue] || []).map(item =>
                    item.id === itemId ? { ...item, finished: !item.finished } : item
                )
            }
        }));
    };

    const removeItem = (mealValue: string, itemId: string) => {
        setRecallData(prev => ({
            ...prev,
            [selectedDate]: {
                ...(prev[selectedDate] || {}),
                [mealValue]: (prev[selectedDate]?.[mealValue] || []).filter(item => item.id !== itemId)
            }
        }));
    };

    const currentDayData = recallData[selectedDate] || {};

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <header className="flex flex-col lg:flex-row justify-between items-end gap-4 text-center lg:text-left">
                <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">24-Hour Recall</h2>
                    <p className="text-sm text-slate-500 font-medium mt-2">Reconstruct your nutritional intake. Please specify if you finished each portion.</p>
                </div>
                <div className="flex flex-col items-end">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Select Date</label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="bg-white/80 backdrop-blur border border-indigo-100 rounded-xl px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                </div>
            </header>

            <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white/50 space-y-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Timeline for {new Date(selectedDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

                {MEAL_TYPES.map((meal) => (
                    <div key={meal.value} className="space-y-4 group">
                        <div className="flex items-center gap-4">
                            <div className="h-px flex-1 bg-indigo-100"></div>
                            <label className="text-[10px] font-black text-indigo-500 uppercase tracking-widest group-hover:text-indigo-600 transition-colors">{meal.label}</label>
                            <div className="h-px flex-1 bg-indigo-100"></div>
                        </div>

                        {/* List Existing Items */}
                        <div className="space-y-2">
                            {(currentDayData[meal.value] || []).map(item => (
                                <div key={item.id} className="flex items-center justify-between p-3 bg-white/60 rounded-xl border border-indigo-50 shadow-sm transition-all hover:shadow-md hover:scale-[1.01]">
                                    <span className="font-bold text-slate-700 text-sm">{item.food}</span>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => toggleFinished(meal.value, item.id)}
                                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all ${item.finished
                                                ? 'bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200'
                                                : 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200'
                                                }`}
                                        >
                                            {item.finished ? 'Finished: Yes' : 'Finished: No'}
                                        </button>
                                        <button
                                            onClick={() => removeItem(meal.value, item.id)}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 text-red-400 hover:bg-red-100 hover:text-red-600 transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                className="flex-1 bg-indigo-50/30 border-2 border-indigo-50 focus:border-indigo-500 focus:bg-white rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition-all outline-none shadow-sm focus:shadow-lg placeholder:text-slate-300"
                                placeholder={`Add food to ${meal.label.toLowerCase()}...`}
                                value={currentInput[meal.value] || ''}
                                onChange={(e) => setCurrentInput({ ...currentInput, [meal.value]: e.target.value })}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddItem(meal.value)}
                            />
                            <button
                                onClick={() => handleAddItem(meal.value)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200/50 hover:bg-indigo-700 transition-all active:scale-95"
                            >
                                <ICONS.Plus />
                            </button>
                        </div>
                    </div>
                ))}

                {/* IDDS Section */}
                <div className="pt-8 border-t border-indigo-100">
                    <header className="mb-6">
                        <h3 className="text-xl font-black text-slate-800 tracking-tight">Individual Dietary Diversity Score (IDDS)</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">
                            Did you consume any of the following food groups yesterday?
                            <span className="block text-xs text-indigo-400 mt-1 font-bold uppercase tracking-wide">Strictly based on the last 24 hours</span>
                        </p>
                    </header>

                    <div className="bg-white/60 rounded-2xl border border-indigo-50 overflow-hidden overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead className="bg-indigo-50/50 border-b border-indigo-50">
                                <tr>
                                    <th className="text-left py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest w-16">#</th>
                                    <th className="text-left py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Food Group & Examples</th>
                                    <th className="text-center py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest w-32">Consumed?</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {IDDS_GROUPS.map((group) => {
                                    const isChecked = iddsScores[selectedDate]?.[group.id] || false;
                                    return (
                                        <tr key={group.id} className="hover:bg-white/80 transition-colors group">
                                            <td className="py-4 px-6 text-sm font-bold text-slate-400">{group.id}</td>
                                            <td className="py-4 px-6">
                                                <p className="font-bold text-slate-700">{group.name}</p>
                                                <p className="text-xs text-slate-400 mt-0.5 font-medium">{group.examples}</p>
                                            </td>
                                            <td className="py-4 px-6 text-center">
                                                <button
                                                    onClick={() => setIddsScores(prev => ({
                                                        ...prev,
                                                        [selectedDate]: {
                                                            ...(prev[selectedDate] || {}),
                                                            [group.id]: !isChecked
                                                        }
                                                    }))}
                                                    className={`w-full py-2 rounded-lg text-xs font-black uppercase tracking-wider border-2 transition-all duration-300 ${isChecked
                                                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200/50'
                                                        : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-indigo-200 hover:text-indigo-400'
                                                        }`}
                                                >
                                                    {isChecked ? 'YES (1)' : 'NO (0)'}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            <tfoot className="bg-slate-50/80 border-t border-indigo-50">
                                <tr>
                                    <td colSpan={2} className="py-4 px-6 text-right text-xs font-black text-slate-500 uppercase tracking-widest">Total Score (0-13)</td>
                                    <td className="py-4 px-6 text-center">
                                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white font-black text-lg shadow-lg shadow-indigo-300/50">
                                            {Object.values(iddsScores[selectedDate] || {}).filter(Boolean).length}
                                        </div>
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                <button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-200/50 hover:shadow-2xl hover:scale-[1.01] transition-all transform mt-8">
                    SAVE RECALL ENTRY FOR {new Date(selectedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </button>
            </div>
        </div>
    );
};

export default ModuleRecall;
