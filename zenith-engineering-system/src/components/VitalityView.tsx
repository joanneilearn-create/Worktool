import { motion } from 'motion/react';
import { Heart, Wind, Zap, Moon, Sun, Settings, Brain, Activity, Circle, Pencil, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { cn } from '@/lib/utils';

export default function VitalityView() {
  const sleepData = [
    { day: 'M', value: 82 },
    { day: 'T', value: 75 },
    { day: 'W', value: 92 },
    { day: 'T', value: 68 },
    { day: 'F', value: 85 },
    { day: 'S', value: 95 },
    { day: 'S', value: 88 },
  ];

  return (
    <div className="flex flex-col gap-10 pb-28 pt-4 px-6 md:px-12 max-w-2xl mx-auto">
      <div className="space-y-1">
        <h2 className="font-display text-4xl text-on-surface font-light">Vitality</h2>
        <p className="text-body-md text-on-surface-variant leading-relaxed opacity-80">
          Your biological resonance is stabilizing. Recovery is optimized for deep focus today.
        </p>
      </div>

      {/* System Recovery Section */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
        <div className="flex justify-between items-start mb-10">
          <div>
            <span className="px-4 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-bold tracking-widest uppercase">Muted Sage: Stable</span>
            <h3 className="font-display text-4xl text-on-surface font-light mt-4 leading-none">System <br/> Recovery</h3>
          </div>
          <div className="text-right">
             <p className="text-6xl font-display text-on-surface leading-none">94%</p>
             <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60 mt-2">Optimum Readiness</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: Activity, label: 'HRV', value: '72', unit: 'ms' },
            { icon: Heart, label: 'Resting Heart', value: '52', unit: 'bpm' },
            { icon: Wind, label: 'Breath', value: '14', unit: '/min' },
          ].map((stat, i) => (
            <div key={i} className="p-4 bg-white/80 border border-outline-variant/10 rounded-2xl space-y-3 shadow-sm hover:translate-y-[-2px] transition-transform">
               <div className="text-on-surface-variant opacity-40"><stat.icon size={18} /></div>
               <div>
                  <p className="text-[9px] font-bold uppercase tracking-tight text-on-surface-variant opacity-50 mb-1">{stat.label}</p>
                  <p className="text-2xl font-display text-on-surface">{stat.value}</p>
                  <p className="text-[10px] font-medium text-on-surface-variant opacity-60">{stat.unit}</p>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emotional Flow */}
      <div className="bg-white/40 rounded-3xl p-12 border border-outline-variant/20 shadow-sm flex flex-col items-center gap-8 text-center group">
         <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-24 h-24 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-lg relative"
          >
            <Brain size={32} />
            <div className="absolute inset-[-8px] rounded-full border border-secondary/20 animate-ping opacity-20" />
         </motion.div>
         <div className="space-y-4 max-w-[280px]">
            <h3 className="font-display text-2xl font-light text-on-surface">Emotional Flow</h3>
            <p className="text-sm text-on-surface-variant opacity-80 leading-relaxed">
              High coherence detected. Ideal for collaborative architecture reviews.
            </p>
         </div>
         {/* Coherence Meter */}
         <div className="w-full max-w-sm h-1.5 bg-surface-container rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              className="h-full bg-secondary"
            />
         </div>
      </div>

      {/* Sleep Quality */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
        <div className="flex justify-between items-center mb-8">
           <h3 className="font-display text-xl font-medium">Sleep Quality</h3>
           <Moon className="text-on-surface-variant opacity-40" size={20} />
        </div>

        <div className="flex items-end gap-6 mb-10">
           <div className="flex-grow">
              <h4 className="text-4xl font-display font-light text-on-surface">8h 12m</h4>
              <p className="text-xs text-on-surface-variant font-medium opacity-60 mt-1">Efficiency 92%</p>
           </div>
           <div className="w-32 h-20">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={sleepData}>
                    <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                       {sleepData.map((entry, index) => (
                          <Cell key={index} fill={entry.value > 80 ? '#4e6054' : '#c3c8c2'} opacity={index === sleepData.length - 1 ? 1 : 0.4} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/10">
           <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">Deep Sleep</p>
              <p className="text-lg font-display text-on-surface">2h 15m</p>
           </div>
           <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">REM</p>
              <p className="text-lg font-display text-on-surface">1h 58m</p>
           </div>
        </div>
      </div>

      {/* Cycle Status */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm space-y-12">
        <div className="flex justify-between items-center">
           <h3 className="font-display text-xl font-medium">Cycle Status</h3>
           <Settings className="text-on-surface-variant opacity-40" size={20} />
        </div>

        <div className="flex justify-center">
           <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Progress Ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                 <circle cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="1" className="text-outline-variant/20" />
                 <motion.circle 
                    cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="3" className="text-on-surface-variant"
                    strokeDasharray="100 100" strokeDashoffset="14" strokeLinecap="round"
                 />
              </svg>
              <div className="text-center">
                 <h4 className="text-6xl font-display font-light text-on-surface">Day 14</h4>
                 <p className="text-xs text-on-surface-variant font-medium opacity-60 tracking-wider">Follicular Phase</p>
              </div>
              <div className="absolute top-1/2 left-[98%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-on-surface rounded-full shadow-lg" />
           </div>
        </div>

        <div className="bg-tertiary-container/10 p-6 rounded-2xl flex items-start gap-4 border border-tertiary/20">
           <div className="p-2 rounded-lg bg-white text-tertiary shadow-sm shrink-0"><Sun size={18} /></div>
           <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
             Oestrogen levels rising. Peak cognitive window for hardware design sprints.
           </p>
        </div>
      </div>

      {/* Floating Action Button for Logs */}
      <div className="fixed bottom-32 right-6 md:right-12 z-40 flex flex-col items-end gap-4 cursor-pointer">
         <button className="flex items-center gap-3 px-8 py-4 bg-primary text-on-primary rounded-full shadow-2xl font-bold tracking-widest text-xs hover:scale-105 active:scale-95 transition-all">
            <Plus size={20} />
            LOG MORNING RITUAL
         </button>
         <button className="w-16 h-16 bg-[#4c544e] text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
            <Pencil size={24} />
         </button>
      </div>
    </div>
  );
}
