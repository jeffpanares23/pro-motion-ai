
import React, { useState, useEffect } from 'react';
import { AlertTriangle, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';
import { Task } from '../types';
import { gemini } from '../services/geminiService';

interface Props {
  tasks: Task[];
}

const RiskPanel: React.FC<Props> = ({ tasks }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const highRiskCount = tasks.filter(t => t.riskScore >= 7).length;

  const runAnalysis = async () => {
    if (tasks.length === 0) return;
    setIsLoading(true);
    try {
      const result = await gemini.analyzeRisks(tasks);
      setAnalysis(result || "Timeline looks clear based on current data.");
    } catch (e) {
      setAnalysis("Resource analysis unavailable.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && !analysis && !isLoading) {
      runAnalysis();
    }
  }, [isOpen]);

  if (tasks.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`bg-white border border-slate-200 rounded-2xl shadow-2xl transition-all duration-300 flex flex-col ${
        isOpen ? 'w-80 h-96' : 'w-56 h-14'
      }`}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-between px-4 py-4 w-full h-14 rounded-2xl ${
            highRiskCount > 0 ? 'bg-rose-50' : 'bg-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${highRiskCount > 0 ? 'bg-rose-100 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
              <AlertTriangle size={16} />
            </div>
            <span className="text-sm font-bold text-slate-700">
              {highRiskCount > 0 ? `${highRiskCount} Risk Alerts` : 'System Health'}
            </span>
          </div>
          {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>

        {isOpen && (
          <div className="flex-1 flex flex-col p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-4 px-2 py-1.5 bg-indigo-50/50 rounded-lg">
              <Sparkles size={14} className="text-indigo-500" />
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">AI Context Pulse</span>
            </div>

            <div className="flex-1 overflow-y-auto text-sm text-slate-600 leading-relaxed space-y-4 pr-2 custom-scrollbar">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{analysis}</div>
              )}
            </div>

            <button 
              onClick={runAnalysis}
              className="mt-4 w-full py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors"
            >
              Refresh Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskPanel;
