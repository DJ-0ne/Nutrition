
import React from 'react';
import { ICONS } from '../constants';
import { UserProfile, SubscriptionTier } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  setView: (view: any) => void;
  user: UserProfile;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, user }) => {
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: <ICONS.Dashboard /> },
    { id: 'moduleA', label: 'Anthro/Profile', icon: <ICONS.ModuleA /> },
    { id: 'moduleD', label: 'Diet Log', icon: <ICONS.ModuleD /> },
    { id: 'recall', label: '24h Recall', icon: <ICONS.Recall /> },
    { id: 'history', label: '90-Day Diary', icon: <ICONS.History /> },
    { id: 'frequency', label: 'Frequency', icon: <ICONS.ModuleFrequency /> },
    { id: 'settings', label: 'Plan', icon: <ICONS.Settings /> },
  ];

  return (
    <div className="flex min-h-screen bg-transparent text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      {/* Sidebar - Desktop Only with Glassmorphism */}
      <aside className="hidden lg:flex flex-col w-64 bg-white/80 backdrop-blur-xl border-r border-white/50 sticky top-0 h-screen shadow-[10px_0_40px_rgba(0,0,0,0.05)] z-50 transition-all duration-500">
        <div className="p-6 flex items-center gap-3 border-b border-white/50 mb-4 group transition-all duration-300">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200/50 group-hover:shadow-emerald-400/50 group-hover:scale-110 transition-all duration-300">
            <span className="text-white font-extrabold text-sm tracking-tighter">ABC</span>
          </div>
          <div className="transition-all duration-300">
            <h1 className="font-extrabold text-slate-800 text-base leading-tight tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-teal-600 transition-all duration-300">ABCDE</h1>
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em]">Nutrition App</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-500 group relative overflow-hidden ${currentView === item.id
                ? 'bg-gradient-to-r from-emerald-50/80 to-teal-50/50 text-emerald-700 font-bold shadow-lg ring-2 ring-emerald-200/50 scale-105'
                : 'text-slate-500 hover:bg-slate-50/80 hover:text-slate-700 hover:scale-102'
                }`}
            >
              <div className={`relative z-10 transition-all duration-500 ${currentView === item.id ? 'text-emerald-600 scale-110 drop-shadow-lg' : 'text-slate-400 group-hover:text-slate-700 group-hover:scale-105'}`}>
                {item.icon}
              </div>
              <span className="relative z-10 text-sm tracking-wide transition-all duration-300">{item.label}</span>
              {currentView === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-r-full shadow-lg shadow-emerald-300/50 animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/50 bg-gradient-to-b from-transparent to-white/40 transition-all duration-300">
          <div className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl flex items-center gap-3 border border-white/60 shadow-sm transition-all duration-300 hover:shadow-xl hover:bg-white/80 hover:scale-105 cursor-pointer group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-full flex items-center justify-center text-emerald-700 font-bold border-2 border-white shadow-sm overflow-hidden ring-2 ring-emerald-50 transition-all duration-300 group-hover:ring-emerald-200">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`} alt="Avatar" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="flex-1 min-w-0 transition-all duration-300">
              <p className="text-sm font-black text-slate-800 truncate group-hover:text-emerald-700">{user.name}</p>
              <p className="text-[10px] text-slate-500 truncate capitalize font-bold tracking-wide transition-colors duration-300 group-hover:text-emerald-600">{user.tier.replace('_', ' ')} Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col relative z-0">
        {/* Mobile Header - High Polished Glass */}
        <header className="lg:hidden bg-white/80 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 px-4 py-3 flex justify-between items-center h-16 shadow-sm transition-all duration-300">
          <div className="flex items-center gap-2 transition-all duration-300 hover:scale-110">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200/50 transition-all duration-300 hover:shadow-emerald-400/50">
              <span className="text-white font-extrabold text-[10px] tracking-tight">ABC</span>
            </div>
          </div>
          <h1 className="font-extrabold text-slate-800 text-sm tracking-tight absolute left-1/2 -translate-x-1/2 transition-all duration-300 hover:text-emerald-600">
            ABCDE Nutrition App
          </h1>
          <div className="flex items-center gap-2 transition-all duration-300 hover:scale-110">
            <div className="w-9 h-9 rounded-full border-2 border-white shadow-sm overflow-hidden ring-1 ring-slate-100 transition-all duration-300 hover:ring-emerald-200">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`} alt="User" className="transition-transform duration-300 hover:scale-110 w-full h-full" />
            </div>
          </div>
        </header>

        {/* Desktop Topbar */}
        <header className="hidden lg:flex bg-transparent z-40 px-10 py-6 justify-between items-center transition-all duration-300 hover:bg-white/20">
          <div className="flex items-center gap-2 text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300">
            <span className="text-slate-300 transition-colors duration-300">Navigation</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 transition-colors duration-300 font-bold">{currentView.replace('module', 'Module ')}</span>
          </div>
          <div className="flex items-center gap-3 transition-all duration-300">
            <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.15em] border transition-all duration-300 hover:scale-105 shadow-sm backdrop-blur-sm ${user.tier === SubscriptionTier.PREMIUM ? 'bg-amber-50 text-amber-700 border-amber-100/50 hover:shadow-amber-200' :
              user.tier === SubscriptionTier.PRO_LITE ? 'bg-blue-50 text-blue-700 border-blue-100/50 hover:shadow-blue-200' : 'bg-slate-white text-slate-700 border-slate-200 hover:shadow-slate-200'
              }`}>
              {user.tier.replace('_', ' ')} Plan
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 lg:px-10 pb-28 lg:pb-12 transition-all duration-500">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Nav - Glassmorphism */}
        {/* Mobile Bottom Nav - Premium Glassmorphism */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe transition-all duration-300">
          {/* "More" Menu Overlay */}
          <div className={`absolute bottom-full left-0 right-0 p-4 transition-all duration-500 transform ${showMobileMenu ? 'translate-y-0 opacity-100 visible' : 'translate-y-10 opacity-0 invisible pointer-events-none'}`}>
            <div className="bg-white/90 backdrop-blur-2xl rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-white/50 p-6 grid grid-cols-3 gap-4">
              {navItems.filter(item => !['dashboard', 'history', 'moduleD', 'recall'].includes(item.id)).map(item => (
                <button
                  key={item.id}
                  onClick={() => { setView(item.id); setShowMobileMenu(false); }}
                  className={`flex flex-col items-center gap-3 p-3 rounded-2xl transition-all duration-300 ${currentView === item.id ? 'bg-emerald-50 text-emerald-600 shadow-inner' : 'hover:bg-slate-50 text-slate-500'}`}
                >
                  <div className="scale-110">{item.icon}</div>
                  <span className="text-[10px] font-bold text-center leading-tight">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Bar */}
          <div className="bg-white/90 backdrop-blur-3xl border-t border-emerald-100/50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] h-20 pb-2 px-6 flex justify-between items-center relative">
            <button onClick={() => setView('dashboard')} className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${currentView === 'dashboard' ? 'text-emerald-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
              <div className={currentView === 'dashboard' ? 'drop-shadow-lg' : ''}><ICONS.Dashboard /></div>
              <span className="text-[9px] font-black uppercase tracking-wide">Home</span>
              {currentView === 'dashboard' && <span className="absolute -bottom-2 w-1 h-1 bg-emerald-500 rounded-full" />}
            </button>

            <button onClick={() => setView('history')} className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${currentView === 'history' ? 'text-emerald-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
              <div className={currentView === 'history' ? 'drop-shadow-lg' : ''}><ICONS.History /></div>
              <span className="text-[9px] font-black uppercase tracking-wide">History</span>
              {currentView === 'history' && <span className="absolute -bottom-2 w-1 h-1 bg-emerald-500 rounded-full" />}
            </button>

            {/* Central FAB */}
            <button
              onClick={() => setView('moduleD')}
              className="relative -top-6 bg-gradient-to-br from-emerald-500 to-teal-600 w-16 h-16 rounded-2xl shadow-xl shadow-emerald-200/50 flex items-center justify-center text-white transform transition-all duration-300 hover:scale-110 hover:shadow-emerald-300/60 active:scale-95 border-4 border-white/20 backdrop-blur-sm"
            >
              <ICONS.Plus />
            </button>

            <button onClick={() => setView('recall')} className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${currentView === 'recall' ? 'text-emerald-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
              <div className={currentView === 'recall' ? 'drop-shadow-lg' : ''}><ICONS.Recall /></div>
              <span className="text-[9px] font-black uppercase tracking-wide">Recall</span>
              {currentView === 'recall' && <span className="absolute -bottom-2 w-1 h-1 bg-emerald-500 rounded-full" />}
            </button>

            <button onClick={() => setShowMobileMenu(!showMobileMenu)} className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${showMobileMenu ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}>
              <div className="w-6 h-6 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </div>
              <span className="text-[9px] font-black uppercase tracking-wide">More</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Layout;
