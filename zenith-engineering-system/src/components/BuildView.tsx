import { motion } from 'motion/react';
import { Cpu, Zap, Activity, AlertCircle, CheckCircle2, ChevronDown, Plus, FileText, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BuildView() {
  const signalChain = [
    { id: 'power', label: '電源軌', status: '1.8V / 3.3V / 5V 穩定', icon: Zap, state: 'stable' },
    { id: 'bios', label: 'BIOS/UEFI', status: '握手完成', icon: Cpu, state: 'stable' },
    { id: 'ec', label: 'EC 控制器', status: '等待中斷', icon: Activity, state: 'active' },
    { id: 'kernel', label: '內核初始化', status: '就緒', icon: FileText, state: 'ready' },
  ];

  const issues = [
    { id: 1, title: '核心 0-3 發生熱調節', ticket: '#882', revision: '硬體修訂版 B', severity: '嚴重', color: 'text-error bg-error-container' },
    { id: 2, title: 'I2C 總線爭用 (觸控板)', ticket: '#885', revision: '固件補丁待處理', severity: '測試中', color: 'text-secondary bg-secondary-container' },
    { id: 3, title: '電池校準偏差日誌', ticket: '#879', revision: '監控中', severity: '穩定', color: 'text-primary bg-primary-container/20' },
  ];

  const blockers = [
    { type: '供應鏈', text: 'FPGA 模塊延遲 4 天。送實驗室預計時間：10 月 24 日。', color: 'bg-error-container/40 border-error/20' },
    { type: '技術文檔', text: '修訂版 C 的引腳圖需要架構團隊的最後驗證。', color: 'bg-tertiary-container/20 border-tertiary/20' },
  ];

  return (
    <div className="flex flex-col gap-10 pb-28 pt-4 px-6 md:px-12 max-w-2xl mx-auto">
      <div className="space-y-1">
        <p className="text-[10px] tracking-[0.2em] font-semibold text-on-surface-variant uppercase opacity-60">硬體研發界面</p>
        <h2 className="font-display text-4xl text-on-surface font-light">AI 除錯器</h2>
      </div>

      {/* Signal Chain Analysis */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <h3 className="font-display text-xl font-medium">訊號鏈分析</h3>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase">實時同步</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          {signalChain.map((node, i) => (
            <div key={node.id} className="flex flex-col items-center w-full">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className={cn(
                  "w-full p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 text-center",
                  node.state === 'active' ? "bg-secondary-container/30 border-secondary/20 shadow-md" : "bg-white/80 border-outline-variant/10 shadow-sm"
                )}
              >
                <div className={cn(
                  "p-3 rounded-xl",
                  node.state === 'active' ? "text-secondary" : "text-on-surface-variant"
                )}>
                  <node.icon size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-on-surface">{node.label}</h4>
                  <p className="text-xs text-on-surface-variant opacity-70">{node.status}</p>
                </div>
              </motion.div>
              {i < signalChain.length - 1 && (
                <div className="h-8 w-px bg-outline-variant/30 my-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Active Issues */}
      <div className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-display text-xl font-medium">待解決問題</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-on-surface text-white rounded-full text-xs font-bold transition-transform active:scale-95">
            日誌新問題
          </button>
        </div>

        <div className="space-y-px rounded-2xl overflow-hidden border border-outline-variant/20 shadow-sm bg-white">
          {issues.map((issue) => (
            <div key={issue.id} className="p-6 bg-white border-b border-outline-variant/10 last:border-0 hover:bg-surface-container-low transition-colors flex gap-4">
              <div className={cn("w-1.5 h-1.5 rounded-full mt-2 shrink-0", 
                issue.severity === '嚴重' ? "bg-error" : issue.severity === '測試中' ? "bg-secondary" : "bg-primary"
              )} />
              <div className="flex-grow">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h4 className="font-medium text-on-surface leading-tight">{issue.title}</h4>
                  <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold tracking-wider", issue.color)}>
                    {issue.severity}
                  </span>
                </div>
                <div className="flex gap-3 text-[10px] text-on-surface-variant font-medium opacity-60">
                  <span>工單 {issue.ticket}</span>
                  <span>•</span>
                  <span>{issue.revision}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blockers */}
      <div className="space-y-4">
        <h3 className="font-display text-xl font-medium px-2">阻礙因素</h3>
        <div className="grid gap-4">
          {blockers.map((blocker, i) => (
            <div key={i} className={cn("p-6 rounded-2xl border-l-8 flex flex-col gap-2 shadow-sm transition-transform hover:scale-[1.01]", blocker.color)}>
              <h4 className="text-[10px] font-bold uppercase tracking-widest leading-none opacity-60">{blocker.type}</h4>
              <p className="text-body-md text-on-surface font-medium leading-normal">{blocker.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Notes */}
      <div className="mt-4 bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm relative group overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-xl font-medium">工程筆記</h3>
          <button className="text-on-surface-variant hover:text-primary"><Share2 size={20} /></button>
        </div>
        <textarea 
          className="w-full h-32 bg-transparent border-none focus:ring-0 p-0 text-body-md text-on-surface-variant placeholder:text-outline-variant/30 resize-none font-sans"
          placeholder="在此記錄瞬態觀察結果..."
        />
        
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-outline-variant/10">
          <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">2分鐘前自動保存</span>
          <div className="p-1 px-3 rounded-full bg-surface-container-highest/20 text-on-surface-variant">
             <ChevronDown size={16} />
          </div>
        </div>
        
        <button className="absolute bottom-6 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <Plus size={28} />
        </button>
      </div>
    </div>
  );
}
