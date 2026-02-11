
import React from 'react';
import { SubscriptionTier } from '../types';

interface SubscriptionProps {
  currentTier: SubscriptionTier;
  onUpgrade: (tier: SubscriptionTier) => void;
}

const Subscription: React.FC<SubscriptionProps> = ({ currentTier, onUpgrade }) => {
  const tiers = [
    {
      id: SubscriptionTier.FREE,
      name: 'Free',
      price: 'Ksh 0',
      features: ['24-hour recall (6 meals/day)', 'Basal Metabolic Rate (BMR)', 'Basic macros', 'BMI Interpretation'],
      color: 'gray'
    },
    {
      id: SubscriptionTier.PRO_LITE,
      name: 'Pro Lite',
      price: 'Ksh 149/mo',
      features: ['7-day Food Frequency', 'Dietary Diversity Score (IDDS)', '7-Day Frequency Analysis', '24h Recall + 6 Day Log'],
      color: 'blue'
    },
    {
      id: SubscriptionTier.PREMIUM,
      name: 'Premium',
      price: 'Ksh 299/mo',
      features: ['90-day Food Diary', 'Micronutrient tracking', 'AI behavior analysis', 'Exportable PDF reports'],
      color: 'indigo'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="transition-all duration-500">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-600 hover:to-blue-600">Your Subscription</h2>
        <p className="text-sm text-slate-500 font-medium mt-2 transition-colors duration-300 hover:text-slate-700">Choose the best plan for your nutrition goals.</p>
      </header>

      <div className="space-y-4 transition-all duration-500">
        {tiers.map((tier, idx) => (
          <div
            key={tier.id}
            className={`p-6 rounded-3xl border-2 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1 animate-in fade-in slide-in-from-left-4 duration-500 backdrop-blur-sm ${currentTier === tier.id
              ? `border-${tier.color}-300 bg-gradient-to-br from-${tier.color}-50/80 to-${tier.color}-100/40 shadow-xl shadow-${tier.color}-200/30`
              : `border-white/50 bg-white/60 hover:border-${tier.color}-200/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]`
              }`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex justify-between items-start mb-4 transition-all duration-300">
              <div className="transition-all duration-300 group-hover:scale-105">
                <h3 className="font-black text-2xl text-slate-800 transition-all duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600">{tier.name}</h3>
                <p className={`text-2xl font-black text-${tier.color}-600 mt-1 transition-all duration-300`}>{tier.price}</p>
              </div>
              {currentTier === tier.id && (
                <span className={`bg-gradient-to-r from-${tier.color}-500 to-${tier.color}-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-${tier.color}-200/50 animate-pulse`}>
                  Active
                </span>
              )}
            </div>

            <ul className="space-y-3 mb-6 transition-all duration-300">
              {tier.features.map((f, i) => (
                <li key={i} className={`flex items-center gap-3 text-sm font-medium transition-all duration-300 hover:translate-x-1 ${currentTier === tier.id ? `text-${tier.color}-700` : 'text-slate-600'
                  }`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 bg-${tier.color}-100/50 group-hover:scale-110`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 text-${tier.color}-600 font-black`} viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {f}
                </li>
              ))}
            </ul>

            {currentTier !== tier.id && (
              <button
                onClick={() => onUpgrade(tier.id)}
                className={`w-full py-4 rounded-2xl font-black transition-all duration-500 text-sm tracking-widest uppercase transform hover:scale-[1.02] hover:shadow-lg active:scale-95 ${tier.id === SubscriptionTier.PREMIUM
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-200/50 hover:shadow-indigo-400/50'
                  : tier.id === SubscriptionTier.PRO_LITE
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-200/50 hover:shadow-blue-400/50'
                    : 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 shadow-sm hover:shadow-slate-300/50'
                  }`}
              >
                {tier.id === SubscriptionTier.FREE ? 'Switch to Free' : 'Upgrade via M-Pesa'}
              </button>
            )}
            {currentTier === tier.id && (
              <div className="w-full py-4 px-4 rounded-2xl bg-white/40 backdrop-blur-sm text-center font-black text-[10px] text-slate-600 uppercase tracking-widest border-2 border-white/50 transition-all duration-300">
                Your Current Plan
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-slate-100/50 to-indigo-100/30 p-6 rounded-3xl flex items-center gap-4 border border-indigo-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-lg hover:border-indigo-300/50 group">
        <div className="w-16 h-16 rounded-2xl bg-white/70 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-all duration-300 border border-indigo-100">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <div className="transition-all duration-300">
          <p className="text-xs font-black text-slate-800 uppercase tracking-widest transition-colors duration-300">M-Pesa Integration</p>
          <p className="text-[10px] text-slate-600 leading-tight mt-1 transition-colors duration-300">Pay securely using STK Push. Automated tier activation after payment confirmation.</p>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
