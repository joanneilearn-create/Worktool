import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Check, Bolt, Edit3, FileText, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FocusView() {
  const [timeLeft, setTimeLeft] = useState(42 * 60 + 15); // 42:15 from screenshot
  const [isActive, setIsActive] = useState(false);
  const [priorities, setPriorities] = useState([
    { id: 1, text: '重構內核 I/O 調度程序', category: '硬體', completed: false },
    { id: 2, text: '驗證 FPGA 邏輯門', completed: false },
    { id: 3, text: '更新架構圖', completed: false },
  ]);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const togglePriority = (id: number) => {
    setPriorities(priorities.map(p => p.id === id ? { ...p, completed: !p.completed } : p));
  };

  const progress = (timeLeft / (50 * 60)) * 100; // Assuming 50 min session
  const dashOffset = 1181 - (1181 * (100 - progress)) / 100;

  return (
    <div className="flex flex-col items-center gap-12 pb-24">
      {/* Timer Section */}
      <div className="relative w-80 h-80 md:w-96 md:h-96 flex flex-col items-center justify-center mt-8">
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-surface-container-high shadow-[0_0_60px_rgba(78,96,84,0.08)]" />
        
        {/* Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <motion.circle
            cx="50%"
            cy="50%"
            r="48%"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary"
            strokeDasharray="1181"
            initial={{ strokeDashoffset: 1181 }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>

        <div className="flex flex-col items-center text-center z-10">
          <span className="text-[10px] tracking-[0.3em] font-medium text-on-surface-variant uppercase mb-2">深度專注</span>
          <h2 className="font-display text-7xl md:text-8xl font-light text-on-surface tracking-tight">
            {formatTime(timeLeft)}
          </h2>
          
          <div className="flex gap-4 mt-8">
            <button 
              onClick={() => setIsActive(!isActive)}
              className="px-6 py-2 rounded-full font-medium bg-primary text-on-primary hover:opacity-90 active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              {isActive ? <Pause size={18} /> : <Play size={18} />}
              {isActive ? '暫停' : '繼續'}
            </button>
            <button 
              onClick={() => { setTimeLeft(50 * 60); setIsActive(false); }}
              className="px-6 py-2 rounded-full font-medium border border-outline-variant text-on-surface hover:bg-surface-container active:scale-95 transition-all"
            >
              重置
            </button>
          </div>
        </div>
      </div>

      {/* Priorities Section */}
      <div className="w-full max-w-md px-6">
        <div className="bg-surface-container-low/50 rounded-2xl p-6 border border-white/40 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl font-medium flex items-center gap-2">
              <Bolt className="text-primary" size={20} />
              核心優先事項
            </h3>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <FileText size={18} />
            </button>
          </div>
          
          <div className="space-y-4">
            {priorities.map((item) => (
              <div 
                key={item.id} 
                className={cn(
                  "flex items-start gap-4 p-4 rounded-xl transition-all border border-transparent hover:border-outline-variant/30",
                  item.id === 1 && "bg-surface-container-high/40 border-l-4 border-l-primary"
                )}
              >
                <button 
                  onClick={() => togglePriority(item.id)}
                  className={cn(
                    "mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                    item.completed ? "bg-primary border-primary text-white" : "border-outline-variant hover:border-primary"
                  )}
                >
                  {item.completed && <Check size={14} />}
                </button>
                <div className="flex-grow">
                  <p className={cn("text-body-md transition-all", item.completed && "line-through opacity-50")}>
                    {item.text}
                  </p>
                  {item.category && (
                    <span className="mt-1 inline-block px-2 py-0.5 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded tracking-wider uppercase">
                      {item.category}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current State Indicator */}
      <div className="w-full max-w-md px-6">
        <div className="bg-surface-container-low/30 rounded-xl p-4 flex items-center justify-between border border-outline-variant/10">
          <span className="text-label-sm uppercase tracking-widest opacity-60">目前狀態</span>
          <div className="flex items-center gap-2 bg-white/60 px-3 py-1 rounded-full border border-outline-variant/20 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-on-surface-variant">系統穩定</span>
          </div>
        </div>
      </div>

      {/* Thinking Space */}
      <div className="w-full max-w-md px-6 mt-4">
        <div className="frosted-glass rounded-2xl border border-white/60 shadow-lg overflow-hidden flex flex-col min-h-[300px]">
          <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/10">
            <div className="flex items-center gap-3">
              <Edit3 size={18} className="text-primary" />
              <h3 className="font-display text-lg font-medium">思考空間</h3>
            </div>
            <span className="text-[10px] text-on-surface-variant opacity-60">2分鐘前自動保存</span>
          </div>
          <textarea 
            className="flex-grow w-full p-6 bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline-variant/30 resize-none"
            placeholder="在此繪製架構流程或記錄瞬態邏輯錯誤..."
          />
          <div className="px-6 py-4 border-t border-outline-variant/10 flex flex-col gap-4">
            <div className="flex items-center gap-4 p-3 bg-surface-container-low/50 rounded-xl border border-outline-variant/10">
              <div className="w-16 h-12 bg-white/80 rounded border border-outline-variant/20 flex items-center justify-center p-1">
                <div className="w-full h-full bg-surface-container overflow-hidden rounded-sm opacity-60">
                  {/* Mock schematic preview */}
                  <div className="w-full h-px bg-on-surface/10 mt-2" />
                  <div className="w-full h-px bg-on-surface/10 mt-2" />
                  <div className="flex gap-1 mt-2 mx-2">
                    <div className="w-2 h-2 rounded-full border border-on-surface/10" />
                    <div className="w-full h-px bg-on-surface/10 mt-1" />
                  </div>
                </div>
              </div>
              <div className="flex-grow">
                <p className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant opacity-60 leading-none mb-1">參考文檔已附加</p>
                <p className="text-xs font-medium text-on-surface">L1 快取映射策略.pdf</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
