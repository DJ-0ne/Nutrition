
import React, { useState, useEffect } from 'react';
import { UserProfile, SubscriptionTier, AnthropometricData, FoodLog } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ModuleA from './components/ModuleA';
import ModuleD from './components/ModuleD';
import ModuleHistory from './components/ModuleHistory';
import ModuleRecall from './components/ModuleRecall';
import ModuleFrequency from './components/ModuleFrequency';
import Subscription from './components/Subscription';

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'moduleA' | 'moduleD' | 'settings' | 'history' | 'recall' | 'frequency'>('dashboard');
  const [user, setUser] = useState<UserProfile>({
    id: 'user-1',
    name: 'Brian',
    tier: SubscriptionTier.FREE
  });

  const [anthroData, setAnthroData] = useState<AnthropometricData | null>(() => {
    const saved = localStorage.getItem('anthro_data');
    return saved ? JSON.parse(saved) : null;
  });

  const [logs, setLogs] = useState<FoodLog[]>(() => {
    const saved = localStorage.getItem('food_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (anthroData) localStorage.setItem('anthro_data', JSON.stringify(anthroData));

    // Enforce Mandatory Profile & Conditions
    if (!anthroData || !anthroData.conditions || anthroData.conditions.length === 0) {
      if (view !== 'moduleA') {
        setView('moduleA');
      }
    }
  }, [anthroData, view]);

  useEffect(() => {
    localStorage.setItem('food_logs', JSON.stringify(logs));
  }, [logs]);

  const handleLogFood = (log: FoodLog) => {
    // FREE tier restriction: Only 1 log for 24h recall (relaxed for demo, maybe remove restriction?)
    if (user.tier === SubscriptionTier.FREE && logs.length >= 50) {
      alert("Free tier log limit reached. Upgrade for unlimited tracking!");
      return;
    }
    setLogs(prev => [...prev, log]);
  };

  const updateTier = (newTier: SubscriptionTier) => {
    setUser(prev => ({ ...prev, tier: newTier }));
  };

  return (
    <Layout currentView={view} setView={setView} user={user}>
      {view === 'dashboard' && (
        <Dashboard
          user={user}
          anthroData={anthroData}
          logs={logs}
          onNavigate={setView}
        />
      )}
      {view === 'moduleA' && (
        <ModuleA
          data={anthroData}
          onSave={(data) => {
            setAnthroData(data);
            setView('dashboard');
          }}
        />
      )}
      {view === 'moduleD' && (
        <ModuleD
          logs={logs}
          userTier={user.tier}
          onLog={handleLogFood}
          onClear={() => setLogs([])}
          anthroData={anthroData}
        />
      )}
      {view === 'history' && (
        <ModuleHistory logs={logs} />
      )}
      {view === 'recall' && (
        <ModuleRecall />
      )}
      {view === 'frequency' && (
        <ModuleFrequency />
      )}
      {view === 'settings' && (
        <Subscription currentTier={user.tier} onUpgrade={updateTier} />
      )}
    </Layout>
  );
};

export default App;
