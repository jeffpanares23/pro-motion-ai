
import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  Search
} from 'lucide-react';
import { Task, TaskStatus, TeamMember, AppState, TaskPriority } from './types';
import { STORAGE_KEY, DEFAULT_TEAM, INITIAL_TEMPLATES } from './constants';

// Sub-components
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExtractionPanel from './components/ExtractionPanel';
import TaskBoard from './components/TaskBoard';
import TeamManager from './components/TeamManager';
import TemplateManager from './components/TemplateManager';
import RiskPanel from './components/RiskPanel';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'extract' | 'tasks' | 'team' | 'templates'>('dashboard');
  const [state, setState] = useState<AppState>({
    tasks: [],
    team: DEFAULT_TEAM,
    templates: INITIAL_TEMPLATES,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Corrupt local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, status } : t)
    }));
  };

  const updateTaskAssignee = (id: string, assigneeId: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, assigneeId } : t)
    }));
  };

  const deleteTask = (id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== id)
    }));
  };

  if (!isLoaded) return null;

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
        <header className="sticky top-0 z-10 h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 shrink-0">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search tasks, members..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:bg-white transition-all text-sm font-medium"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6 ml-4">
            <button 
              onClick={() => setActiveTab('extract')}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
            >
              <PlusCircle size={18} />
              <span>NEW EXTRACTION</span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
               <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Avatar" />
               </div>
               <div className="hidden sm:block">
                 <p className="text-xs font-black text-slate-900 leading-none mb-0.5">SUPER ADMIN</p>
                 <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">Verified</p>
               </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1400px] mx-auto">
          {activeTab === 'dashboard' && <Dashboard state={state} onUpdateTask={updateTaskStatus} />}
          {activeTab === 'extract' && (
            <ExtractionPanel 
              team={state.team} 
              onApprove={(tasks) => {
                setState(prev => ({ ...prev, tasks: [...prev.tasks, ...tasks] }));
                setActiveTab('tasks');
              }} 
            />
          )}
          {activeTab === 'tasks' && (
            <TaskBoard 
              tasks={state.tasks} 
              team={state.team}
              onUpdateStatus={updateTaskStatus} 
              onUpdateAssignee={updateTaskAssignee}
              onDelete={deleteTask}
            />
          )}
          {activeTab === 'team' && (
            <TeamManager 
              team={state.team} 
              onUpdateTeam={(team) => setState(prev => ({ ...prev, team }))} 
            />
          )}
          {activeTab === 'templates' && (
            <TemplateManager 
              templates={state.templates} 
              team={state.team}
              onApply={(tasks) => {
                setState(prev => ({ ...prev, tasks: [...prev.tasks, ...tasks] }));
                setActiveTab('tasks');
              }}
            />
          )}
        </div>
      </main>

      <RiskPanel tasks={state.tasks} />
    </div>
  );
};

export default App;
