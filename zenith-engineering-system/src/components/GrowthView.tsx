import { motion } from 'motion/react';
import { Check, Zap, Cpu, BookOpen, Brain, LayoutDashboard, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GrowthView() {
  const steps = [
    { 
      id: 1, 
      title: '神經網絡基礎架構', 
      desc: '已完成：Transformer 自注意力機制與編解碼器範式。', 
      completed: true,
      icon: Check
    },
    { 
      id: 2, 
      title: '高級 LLM 編排', 
      desc: '目前焦點：多智能體系統、RAG 優化以及研發數據集的向量數據庫擴充。', 
      active: true,
      progress: 65,
      eta: '剩餘 12 小時',
      icon: Brain
    },
    { 
      id: 3, 
      title: '邊緣 AI 與自定義矽邏輯', 
      desc: '即將推出：在定制 TPU 架構上部署量化模型。', 
      upcoming: true,
      icon: Zap
    },
  ];

  return (
    <div className="flex flex-col gap-10 pb-28 pt-4 px-6 md:px-12 max-w-2xl mx-auto">
      <div className="space-y-1">
        <h2 className="font-display text-4xl text-on-surface font-light">成長系統</h2>
        <p className="text-body-md text-on-surface-variant leading-relaxed opacity-80">
          現代 CTO 的戰略進化。在單一認知聖殿中策劃高複雜度的硬體知識與領導力造詣。
        </p>
      </div>

      {/* AI Learning Roadmap */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <h3 className="font-display text-xl font-medium">AI 學習路線圖</h3>
          <span className="px-3 py-1 rounded-full bg-secondary-container text-secondary text-[10px] font-bold tracking-widest uppercase">活動旅程</span>
        </div>

        <div className="space-y-12 relative px-4">
          {/* Timeline Link */}
          <div className="absolute left-10 top-0 bottom-0 w-px bg-outline-variant/30" />

          {steps.map((step) => (
            <div key={step.id} className="relative flex gap-10 group">
              {/* Node */}
              <div className={cn(
                "z-10 w-12 h-12 rounded-full shrink-0 flex items-center justify-center transition-all shadow-sm ring-8 ring-surface-bright",
                step.completed ? "bg-primary text-on-primary" : step.active ? "bg-white border-4 border-primary text-primary" : "bg-surface-container-highest/20 text-on-surface-variant border border-outline-variant"
              )}>
                <step.icon size={20} />
              </div>

              {/* Content */}
              <div className={cn(
                "flex-grow pb-2",
                step.active && "bg-white/80 p-6 rounded-2xl border border-outline-variant/20 shadow-lg -mt-4 transition-transform hover:scale-[1.02]"
              )}>
                <h4 className={cn("font-display font-semibold transition-colors", step.active ? "text-primary text-lg" : "text-on-surface group-hover:text-primary")}>
                  {step.title}
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-medium">
                  {step.desc}
                </p>

                {step.active && (
                  <div className="mt-6 space-y-3">
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${step.progress}%` }}
                        className="h-full bg-primary"
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-on-surface-variant opacity-60">
                      <span>{step.progress}% 進度</span>
                      <span>預計 {step.eta}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Knowledge Graph Preview */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm overflow-hidden">
        <h3 className="font-display text-xl font-medium mb-6">知識圖譜</h3>
        <div className="relative h-64 flex items-center justify-center">
          {/* Abstract circles */}
          <div className="absolute w-40 h-40 rounded-full border border-outline-variant/10 bg-surface-container-low/30 mix-blend-multiply flex items-center justify-center -translate-x-12 -translate-y-4">
             <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">團隊</span>
          </div>
          <div className="absolute w-48 h-48 rounded-full border border-outline-variant/20 bg-white shadow-xl flex items-center justify-center z-10">
             <span className="text-[10px] font-bold text-on-surface font-bold uppercase tracking-widest">硬體</span>
          </div>
          <div className="absolute w-36 h-36 rounded-full border border-outline-variant/10 bg-surface-container-high/40 mix-blend-multiply flex items-center justify-center translate-x-16 -translate-y-12">
             <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">AI</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-outline-variant/10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">總結點數</p>
            <p className="text-lg font-display text-on-surface">1,284</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-50 mb-1">新連接 (7天)</p>
            <p className="text-lg font-display text-primary">+42</p>
          </div>
        </div>
      </div>

      {/* Leadership Shelf */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm space-y-6">
        <h3 className="font-display text-xl font-medium">領導力書架</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-16 h-24 bg-surface-container rounded shadow-sm overflow-hidden group-hover:scale-105 transition-transform flex-shrink-0 relative">
               <div className="absolute inset-0 bg-primary opacity-20" />
               <div className="p-2 text-[8px] font-bold text-primary-container leading-tight">THE HARD THING ABOUT HARD THINGS</div>
            </div>
            <div className="flex-grow py-1">
              <h4 className="text-sm font-semibold text-on-surface">難搞的事沒有簡單解法</h4>
              <p className="text-[10px] text-on-surface-variant font-medium opacity-60 mb-3">班 · 霍羅維茲 (Ben Horowitz)</p>
              <div className="h-1 w-full bg-surface-container rounded-full mb-1">
                <div className="h-full bg-primary/40 w-[80%]" />
              </div>
              <p className="text-[8px] font-bold text-right text-on-surface-variant opacity-40">80%</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-2xl bg-surface-container-low/50 border border-outline-variant/10">
            <div className="w-16 h-24 bg-surface-container rounded shadow-sm overflow-hidden flex-shrink-0 relative">
               <div className="absolute inset-0 bg-secondary opacity-20" />
               <div className="p-2 text-[8px] font-bold text-secondary-container leading-tight uppercase">High Output Management</div>
            </div>
            <div className="flex-grow py-1 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-semibold text-on-surface">高效能管理</h4>
                <p className="text-[10px] text-on-surface-variant font-medium opacity-60">安迪 · 葛洛夫 (Andrew S. Grove)</p>
              </div>
              <span className="px-3 py-1 self-start rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">稍後閱讀</span>
            </div>
          </div>
        </div>
        <button className="w-full py-4 border border-outline-variant/30 rounded-2xl text-on-surface font-semibold text-sm hover:bg-white transition-colors">
          訪問閱讀筆記
        </button>
      </div>

      {/* Hardware Architecture Section */}
      <div className="space-y-4 pt-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-display text-xl font-medium">硬體架構</h3>
          <LayoutDashboard className="text-on-surface-variant opacity-40" size={20} />
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-6 bg-white border border-outline-variant/10 rounded-2xl shadow-sm space-y-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-tight text-on-surface-variant opacity-50 mb-1">ASIC 設計流程</p>
                <h4 className="text-2xl font-display font-light">中級</h4>
              </div>
              <div className="text-[10px] font-bold text-on-surface-variant">
                 <p className="opacity-40 uppercase tracking-tighter mb-1">階段：</p>
                 <p>綜合與時序</p>
              </div>
           </div>
           <div className="p-6 bg-white border border-outline-variant/10 rounded-2xl shadow-sm space-y-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-tight text-on-surface-variant opacity-50 mb-1">RISC-V 實現</p>
                <h4 className="text-2xl font-display font-light">高級</h4>
              </div>
              <div className="text-[10px] font-bold text-on-surface-variant">
                 <p className="opacity-40 uppercase tracking-tighter mb-1">狀態：</p>
                 <p>測試管道</p>
              </div>
           </div>
        </div>
        <div className="p-6 bg-primary-container/10 border border-primary/20 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-primary/5 transition-colors">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-xl text-primary shadow-sm group-hover:scale-110 transition-transform">
                 <Cpu size={24} />
              </div>
              <div>
                 <h4 className="font-semibold text-on-surface text-sm">FPGA 原型設計認證</h4>
                 <p className="text-[10px] text-on-surface-variant font-medium opacity-60">最終驗證階段進行中</p>
              </div>
           </div>
           <ArrowRight size={20} className="text-on-surface-variant opacity-40 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Persistence Info */}
      <div className="py-12 border-t border-outline-variant/10 flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-40">
         <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            系統已同步
         </div>
         <div>最後更新：2分鐘前</div>
      </div>
    </div>
  );
}
