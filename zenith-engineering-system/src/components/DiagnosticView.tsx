import { useState } from 'react';
import { motion } from 'motion/react';
import { Stethoscope, Upload, FileText, Cpu, AlertCircle, CheckCircle2, Search, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DiagnosticView() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [dumpPath, setDumpPath] = useState('');

  const handleStartAnalysis = async () => {
    setIsAnalyzing(true);
    setAiSuggestion(null);
    try {
      const response = await fetch('/api/analysis/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_path: dumpPath, platform: 'AMD' }),
      });
      const data = await response.json();
      
      // Polling for results
      const poll = setInterval(async () => {
        const res = await fetch(`/api/analysis/${data.id}`);
        const task = await res.json();
        if (task.bugcheck_code) {
          setAnalysisResult(task);
          setIsAnalyzing(false);
          clearInterval(poll);
        }
      }, 2000);
    } catch (error) {
      console.error('Analysis failed', error);
      setIsAnalyzing(false);
    }
  };

  const handleGetAiSuggestion = async () => {
    if (!analysisResult) return;
    setIsAiLoading(true);
    try {
      const response = await fetch(`/api/analysis/ai-suggest?task_id=${analysisResult.id}`, {
        method: 'POST'
      });
      const data = await response.json();
      setAiSuggestion(data.suggestion);
    } catch (error) {
      console.error('AI suggestion failed', error);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 pb-28 pt-4 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="space-y-1">
        <p className="text-[10px] tracking-[0.2em] font-semibold text-on-surface-variant uppercase opacity-60">系統診斷工具</p>
        <h2 className="font-display text-4xl text-on-surface font-light">硬體失效分析</h2>
      </div>

      {/* Analysis Configuration */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <h3 className="font-display text-xl font-medium">任務設定</h3>
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase">本地模式</span>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant opacity-60 uppercase tracking-wider">Dump 檔案路徑</label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={dumpPath}
                onChange={(e) => setDumpPath(e.target.value)}
                placeholder="C:\Windows\Minidump\051826-12345-01.dmp"
                className="flex-grow bg-white/80 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <button 
                onClick={handleStartAnalysis}
                disabled={isAnalyzing || !dumpPath}
                className={cn(
                  "px-8 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
                  isAnalyzing ? "bg-surface-container-highest text-on-surface-variant cursor-not-allowed" : "bg-primary text-on-primary hover:opacity-90 active:scale-95 shadow-lg shadow-primary/20"
                )}
              >
                {isAnalyzing ? <div className="w-4 h-4 border-2 border-on-surface-variant border-t-transparent rounded-full animate-spin" /> : <Search size={18} />}
                {isAnalyzing ? '分析中...' : '開始分析'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Bugcheck Info */}
            <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
              <h3 className="font-display text-xl font-medium mb-6">錯誤摘要</h3>
              <div className="space-y-4">
                <div className="p-4 bg-error-container/20 rounded-2xl border border-error/10">
                  <p className="text-[10px] font-bold text-error uppercase tracking-widest mb-1">Bugcheck Code</p>
                  <p className="text-3xl font-display font-light text-on-surface">0x{analysisResult.bugcheck_code}</p>
                </div>
                <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-on-surface-variant opacity-60 uppercase tracking-widest mb-1">可能原因</p>
                  <p className="text-lg font-medium text-on-surface">{analysisResult.possible_cause || '未知'}</p>
                </div>
              </div>
            </div>

            {/* Platform Info */}
            <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
              <h3 className="font-display text-xl font-medium mb-6">平台資訊</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white/80 rounded-2xl border border-outline-variant/10">
                    <div className="p-3 bg-secondary-container text-secondary rounded-xl">
                      <Cpu size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-on-surface-variant opacity-60 uppercase tracking-widest leading-none mb-1">硬體架構</p>
                      <p className="font-semibold text-on-surface">{analysisResult.platform}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white/80 rounded-2xl border border-outline-variant/10 opacity-50">
                    <div className="p-3 bg-primary-container text-primary rounded-xl">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-on-surface-variant opacity-60 uppercase tracking-widest leading-none mb-1">符號表狀態</p>
                      <p className="font-semibold text-on-surface">已載入</p>
                    </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Suggestion Area */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-primary/5 rounded-3xl p-8 border border-primary/20 shadow-sm"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <Brain size={24} className="text-primary" />
                <h3 className="font-display text-xl font-medium">AI 專家建議</h3>
              </div>
              {!aiSuggestion && (
                <button 
                  onClick={handleGetAiSuggestion}
                  disabled={isAiLoading}
                  className="px-6 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold hover:opacity-90 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isAiLoading && <div className="w-3 h-3 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />}
                  獲取 AI 分析
                </button>
              )}
            </div>

            {aiSuggestion ? (
              <div className="prose prose-sm max-w-none text-on-surface-variant leading-relaxed whitespace-pre-wrap font-sans bg-white/50 p-6 rounded-2xl border border-outline-variant/10">
                {aiSuggestion}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant opacity-60 italic">點擊按鈕啟動 gemma-4-31b-it 模型進行深度解析...</p>
            )}
          </motion.div>
        </div>
      )}

      {/* Timeline Placeholder */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-display text-xl font-medium">暫存器解碼器</h3>
            <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">MCA / MCE</span>
          </div>
          
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="輸入暫存器 16 進位值 (如: 0xBE00000000800400)"
              className="w-full bg-white/80 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              onKeyDown={async (e) => {
                if (e.key === 'Enter') {
                  const val = (e.target as HTMLInputElement).value;
                  const res = await fetch('/api/decode', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ value: val, platform: 'amd' })
                  });
                  const decoded = await res.json();
                  alert(JSON.stringify(decoded, null, 2));
                }
              }}
            />
            <p className="text-[10px] text-on-surface-variant opacity-60">按下 Enter 進行即時解碼</p>
          </div>
        </div>

        <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-display text-xl font-medium">事件時間軸</h3>
            <div className="flex gap-2">
               <button className="p-2 rounded-lg bg-white/80 border border-outline-variant/10 text-on-surface-variant"><FileText size={18} /></button>
            </div>
          </div>
          
          <div className="h-48 flex items-center justify-center border-2 border-dashed border-outline-variant/20 rounded-2xl text-on-surface-variant opacity-40">
             <p className="text-sm font-medium">請載入 BIOS 日誌以對齊時間軸</p>
          </div>
        </div>
      </div>
    </div>
  );
}
