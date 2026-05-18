/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, LayoutDashboard, Zap, Brain, Activity, Compass, Settings, Search, Bell, Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

// Views
import FocusView from './components/FocusView';
import BuildView from './components/BuildView';
import GrowthView from './components/GrowthView';
import VitalityView from './components/VitalityView';
import SpiritView from './components/SpiritView';
import DiagnosticView from './components/DiagnosticView';

type Tab = 'build' | 'focus' | 'growth' | 'vitality' | 'spirit' | 'diagnostic';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('focus');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'build', label: '建置', icon: LayoutDashboard },
    { id: 'diagnostic', label: '診斷', icon: Stethoscope },
    { id: 'focus', label: '專注', icon: Zap },
    { id: 'growth', label: '成長', icon: Brain },
    { id: 'vitality', label: '生命力', icon: Activity },
    { id: 'spirit', label: '靈魂', icon: Compass },
  ];

  const renderView = () => {
    switch (currentTab) {
      case 'build': return <BuildView />;
      case 'diagnostic': return <DiagnosticView />;
      case 'focus': return <FocusView />;
      case 'growth': return <GrowthView />;
      case 'vitality': return <VitalityView />;
      case 'spirit': return <SpiritView />;
      default: return <FocusView />;
    }
  };

  return (
    <div className={cn("min-h-screen bg-surface transition-colors duration-500", isDarkMode && "dark")}>
      {/* Top Header */}
      <header className="fixed top-0 inset-x-0 h-20 z-50 px-6 md:px-12 flex items-center justify-between bg-surface/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-display text-xl font-medium tracking-tight">Sovereign OS</h1>
        </div>
        
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden md:flex items-center gap-2 bg-surface-container-low/50 px-4 py-2 rounded-full border border-outline-variant/10">
            <Search size={16} className="text-on-surface-variant opacity-40" />
            <input 
              type="text" 
              placeholder="系統搜索..." 
              className="bg-transparent border-none focus:ring-0 text-xs w-32"
            />
          </div>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
            <Bell size={20} />
          </button>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-24 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 h-24 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/20 flex items-center justify-around px-4 md:px-32 z-50 pb-safe">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className="flex flex-col items-center gap-1 group relative py-2"
          >
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 mb-1",
              currentTab === tab.id ? "bg-primary text-on-primary shadow-lg shadow-primary/20 scale-105" : "text-on-surface-variant opacity-40 group-hover:opacity-80 group-hover:bg-surface-container-high"
            )}>
              <tab.icon size={22} strokeWidth={currentTab === tab.id ? 2 : 1.5} />
            </div>
            <span className={cn(
              "text-[10px] font-bold tracking-widest uppercase transition-all",
              currentTab === tab.id ? "text-primary opacity-100" : "text-on-surface-variant opacity-40"
            )}>
              {tab.label}
            </span>
            
            {currentTab === tab.id && (
              <motion.div 
                layoutId="nav-dot"
                className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-primary"
              />
            )}
          </button>
        ))}
      </nav>

      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
