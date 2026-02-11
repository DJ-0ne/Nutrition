import React, { useState } from 'react';
import { ffqData } from '../data/ffqData';
import { FREQUENCY_OPTIONS, FrequencyOption } from '../types';

const ModuleFrequency: React.FC = () => {
    const [responses, setResponses] = useState<Record<string, FrequencyOption>>({});

    const handleOptionChange = (itemId: string, option: FrequencyOption) => {
        setResponses(prev => ({
            ...prev,
            [itemId]: option
        }));
    };

    const handleSave = () => {
        console.log('FFQ Responses:', responses);
        // Here you would typically save to backend or local storage
        alert('Frequency questionnaire saved!');
    };

    // Calculate progress
    const totalItems = ffqData.reduce((acc, section) => acc + section.items.length, 0);
    const answeredItems = Object.keys(responses).length;
    const progress = Math.round((answeredItems / totalItems) * 100);

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <header className="text-center lg:text-left space-y-4">
                <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                        Food Frequency Questionnaire
                    </h2>
                    <p className="text-sm text-slate-500 font-medium mt-2 max-w-3xl">
                        This questionnaire allows us to estimate your usual eating pattern over the past year.
                        For each food listed, please check the box indicating how often you usually ate the specified amount.
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-sm max-w-md">
                    <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                        <span>COMPLETION STATUS</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </header>

            <div className="space-y-8">
                {ffqData.map((section) => (
                    <div key={section.id} className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-white/50 overflow-hidden">
                        <div className="bg-teal-50/50 border-b border-teal-100/50 p-6">
                            <h3 className="text-xl font-bold text-teal-900">{section.title}</h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1000px]">
                                <thead>
                                    <tr className="bg-slate-50/50">
                                        <th className="text-left text-[10px] font-black uppercase text-slate-400 tracking-widest p-4 w-64 sticky left-0 bg-slate-50 shadow-[2px_0_5px_rgba(0,0,0,0.02)] z-10">Food Item</th>
                                        {FREQUENCY_OPTIONS.map((opt) => (
                                            <th key={opt.value} className="text-center text-[10px] font-black uppercase text-slate-400 tracking-widest p-2 w-24">
                                                {opt.label}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {section.items.map((item) => (
                                        <tr key={item.id} className="group hover:bg-emerald-50/30 transition-colors">
                                            <td className="p-4 text-sm font-bold text-slate-700 sticky left-0 bg-white/70 group-hover:bg-emerald-50/30 transition-colors z-10 border-r border-slate-100">
                                                {item.name}
                                            </td>
                                            {FREQUENCY_OPTIONS.map((opt) => (
                                                <td key={opt.value} className="p-2 text-center">
                                                    <label className="cursor-pointer block w-full h-full py-2">
                                                        <input
                                                            type="radio"
                                                            name={item.id}
                                                            value={opt.value}
                                                            checked={responses[item.id] === opt.value}
                                                            onChange={() => handleOptionChange(item.id, opt.value)}
                                                            className="peer sr-only"
                                                        />
                                                        <div className="w-6 h-6 mx-auto rounded-full border-2 border-slate-200 peer-checked:border-emerald-500 peer-checked:bg-emerald-500 transition-all relative">
                                                            <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                                                        </div>
                                                    </label>
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>

            <div className="sticky bottom-4 z-40 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/50 flex justify-end">
                <button
                    onClick={handleSave}
                    className="bg-teal-600 text-white font-black px-8 py-3 rounded-2xl shadow-xl shadow-teal-200/50 hover:bg-teal-700 transition-all transform hover:scale-[1.02] active:scale-95"
                >
                    SAVE QUESTIONNAIRE
                </button>
            </div>
        </div>
    );
};

export default ModuleFrequency;
