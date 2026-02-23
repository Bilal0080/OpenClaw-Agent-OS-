import React, { useState, useRef, useEffect } from 'react';
import { Tier, TierConfig } from './types';
import { TIERS } from './constants';
import { TierCard } from './components/TierCard';
import { ChatInterface } from './components/ChatInterface';
import { Sidebar, View } from './components/Sidebar';
import { Integrations } from './components/Integrations';
import { AgentLab } from './components/AgentLab';
import { Security } from './components/Security';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<TierConfig>(TIERS[0]);
  const [currentView, setCurrentView] = useState<View>('workforce');
  const chatSectionRef = useRef<HTMLElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    if (currentView === 'workforce' && chatSectionRef.current) {
      chatSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTier, currentView]);

  const renderContent = () => {
    switch (currentView) {
      case 'workforce':
        return (
          <div className="max-w-7xl mx-auto space-y-12">
            {/* Tiers Section */}
            <section>
              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight mb-2">Available Tiers</h2>
                <p className="text-sm text-black/40 font-medium uppercase tracking-widest">Select an employee tier to interact with</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {TIERS.map((tier) => (
                  <TierCard
                    key={tier.id}
                    tier={tier}
                    isSelected={selectedTier.id === tier.id}
                    onSelect={setSelectedTier}
                  />
                ))}
              </div>
            </section>

            {/* Chat Section */}
            <section ref={chatSectionRef} className="h-[600px] flex flex-col pb-10">
              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight mb-2">Interaction Hub</h2>
                <p className="text-sm text-black/40 font-medium uppercase tracking-widest">Direct communication with your {selectedTier.name} AI</p>
              </div>
              <div className="flex-1 min-h-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTier.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <ChatInterface selectedTier={selectedTier.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>
          </div>
        );
      case 'integrations':
        return <Integrations />;
      case 'lab':
        return <AgentLab />;
      case 'security':
        return <Security />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-black font-sans flex">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-black/5 bg-white px-8 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-black/40">Active Project</h1>
            <p className="text-lg font-bold tracking-tight">
              {currentView === 'workforce' ? 'AI Employee Management' : 
               currentView === 'integrations' ? 'Workspace Integrations' :
               currentView === 'lab' ? 'Agent Architecture Lab' : 'Security & Isolation'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold uppercase tracking-widest">Demo User</span>
              <span className="text-[10px] font-medium text-black/40 uppercase tracking-widest">Enterprise Plan</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/5 border border-black/10 flex items-center justify-center font-bold text-xs">
              DU
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
