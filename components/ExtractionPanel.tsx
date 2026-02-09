
import React, { useState } from 'react';
// Fixed: Added Zap and FileText to imports
import { Sparkles, Loader2, Check, AlertCircle, Trash2, UserPlus, Calendar, Zap, FileText } from 'lucide-react';
import { TeamMember, Task, TaskPriority, TaskStatus, StagedTask } from '../types';
import { gemini } from '../services/geminiService';

interface Props {
  team: TeamMember[];
  onApprove: (tasks: Task[]) => void;
}

const ExtractionPanel: React.FC<Props> = ({ team, onApprove }) => {
  const [inputText, setInputText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [stagedTasks, setStagedTasks] = useState<StagedTask[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = async () => {
    if (!inputText.trim()) return;
    setIsExtracting(true);
    setError(null);
    try {
      const results = await gemini.extractTasks(inputText, team);
      const tasksWithIds = results.map((t: any) => ({
        ...t,
        tempId: Math.random().toString(36).substr(2, 9),
        status: TaskStatus.TODO,
        assigneeId: team.find(m => m.name.toLowerCase().includes((t.suggestedAssignee || '').toLowerCase()))?.id
      }));
      setStagedTasks(tasksWithIds);
    } catch (err) {
      setError("Failed to extract tasks. Please try again.");
    } finally {
      setIsExtracting(false);
    }
  };

  const removeStaged = (tempId: string) => {
    setStagedTasks(prev => prev.filter(t => t.tempId !== tempId));
  };

  const updateStaged = (tempId: string, updates: Partial<StagedTask>) => {
    setStagedTasks(prev => prev.map(t => t.tempId === tempId ? { ...t, ...updates } : t));
  };

  const commitTasks = () => {
    const finalTasks: Task[] = stagedTasks.map(st => ({
      id: Math.random().toString(36).substr(2, 9),
      title: st.title || 'Untitled Task',
      description: st.description || '',
      status: TaskStatus.TODO,
      priority: (st.priority as TaskPriority) || TaskPriority.MEDIUM,
      assigneeId: st.assigneeId,
      riskScore: st.riskScore || 0,
      riskReason: st.riskReason || '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + (st.estimatedDays || 1) * 86400000).toISOString().split('T')[0],
    }));
    onApprove(finalTasks);
    setStagedTasks([]);
    setInputText('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full animate-in fade-in zoom-in-95 duration-300">
      {/* Input Side */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-800">New Extraction</h2>
            <p className="text-sm text-slate-500">Paste your meeting notes or plans below</p>
          </div>
        </div>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g. In the meeting today with Alex, we decided to launch the new hiring portal by Friday. Sam needs to review the wireframes first, and Casey should handle the IT procurement..."
          className="flex-1 min-h-[400px] p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none font-sans text-slate-700 leading-relaxed"
        />

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleExtract}
            disabled={isExtracting || !inputText.trim()}
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center gap-3"
          >
            {isExtracting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Zap size={20} />
                Extract Tasks
              </>
            )}
          </button>
        </div>
      </div>

      {/* Review Side */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-slate-800">Review Suggestions</h2>
            <p className="text-sm text-slate-500">{stagedTasks.length} tasks identified</p>
          </div>
          {stagedTasks.length > 0 && (
            <button
              onClick={commitTasks}
              className="px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 transition-all flex items-center gap-2"
            >
              <Check size={18} />
              Approve All
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {stagedTasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 opacity-60">
              <div className="p-6 bg-slate-50 rounded-full">
                <FileText size={48} />
              </div>
              <p className="text-center px-12 italic">AI suggestions will appear here once you run an extraction.</p>
            </div>
          ) : (
            stagedTasks.map((task) => (
              <div key={task.tempId} className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors group">
                <div className="flex justify-between items-start mb-3">
                  <input
                    type="text"
                    value={task.title}
                    onChange={(e) => updateStaged(task.tempId, { title: e.target.value })}
                    className="flex-1 font-bold text-slate-800 bg-transparent border-none focus:ring-0 p-0"
                  />
                  <button onClick={() => removeStaged(task.tempId)} className="text-slate-400 hover:text-rose-600 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <textarea
                  value={task.description}
                  onChange={(e) => updateStaged(task.tempId, { description: e.target.value })}
                  className="w-full text-sm text-slate-600 bg-transparent border-none focus:ring-0 p-0 resize-none h-12 mb-3 leading-relaxed"
                />

                <div className="flex flex-wrap items-center gap-3">
                  {/* Assignee Select */}
                  <div className="flex items-center gap-2 px-2 py-1 bg-white border border-slate-200 rounded text-xs font-medium text-slate-600">
                    <UserPlus size={12} />
                    <select
                      value={task.assigneeId || ''}
                      onChange={(e) => updateStaged(task.tempId, { assigneeId: e.target.value })}
                      className="bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
                    >
                      <option value="">Unassigned</option>
                      {team.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                  </div>

                  {/* Priority Select */}
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    task.priority === 'high' ? 'bg-rose-100 text-rose-700' :
                    task.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    <select
                      value={task.priority}
                      onChange={(e) => updateStaged(task.tempId, { priority: e.target.value as TaskPriority })}
                      className="bg-transparent border-none p-0 focus:ring-0 cursor-pointer uppercase"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  {/* Risk Badge */}
                  {task.riskScore !== undefined && task.riskScore > 0 && (
                    <div title={task.riskReason} className={`px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 cursor-help ${
                      task.riskScore >= 7 ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <AlertCircle size={10} />
                      Risk: {task.riskScore}/10
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ExtractionPanel;
