
import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  BarChart3,
  ArrowUpRight,
  Target
} from 'lucide-react';
import { AppState, TaskStatus, TaskPriority } from '../types';

interface DashboardProps {
  state: AppState;
  onUpdateTask: (id: string, status: TaskStatus) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onUpdateTask }) => {
  const { tasks } = state;
  const completed = tasks.filter(t => t.status === TaskStatus.DONE).length;
  const inProgress = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length;
  const highRisk = tasks.filter(t => t.riskScore >= 7).length;
  const total = tasks.length;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    { label: 'Total Tasks', value: total, icon: BarChart3, color: 'text-indigo-600', bg: 'bg-[#F1F0FF]', border: 'border-indigo-100' },
    { label: 'High Risk Items', value: highRisk, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-[#FFF4E5]', border: 'border-amber-100' },
    { label: 'Active Tasks', value: inProgress, icon: Clock, color: 'text-blue-600', bg: 'bg-[#E3F2FD]', border: 'border-blue-100' },
    { label: 'Completion Rate', value: `${progress}%`, icon: Target, color: 'text-emerald-600', bg: 'bg-[#F1F8E9]', border: 'border-emerald-100' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight uppercase text-[12px]">Task Overview</h2>
      </div>

      {/* Metrics Row - Matching the reference pastel style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className={`${stat.bg} ${stat.border} border p-8 rounded-3xl shadow-sm flex flex-col items-center justify-center text-center group hover:scale-[1.02] transition-transform duration-300`}>
            <h3 className={`text-4xl font-black mb-1 ${stat.color}`}>{stat.value}</h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent High Priority Tasks */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
            <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Critical Tasks</h2>
            <button className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase">View All</button>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px]">
            {tasks.filter(t => t.priority === TaskPriority.HIGH && t.status !== TaskStatus.DONE).length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <CheckCircle2 className="mx-auto mb-3 opacity-20 text-indigo-200" size={48} />
                <p className="text-sm font-medium">No critical tasks currently active.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {tasks.filter(t => t.priority === TaskPriority.HIGH && t.status !== TaskStatus.DONE).map(task => (
                  <div key={task.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={`w-1.5 h-12 rounded-full ${task.riskScore > 7 ? 'bg-amber-400' : 'bg-blue-400'}`}></div>
                      <div>
                        <p className="font-bold text-slate-800">{task.title}</p>
                        <p className="text-xs text-slate-400 font-medium line-clamp-1">{task.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg bg-slate-100 text-slate-500">
                        {task.status.replace('_', ' ')}
                      </span>
                      <button 
                        onClick={() => onUpdateTask(task.id, TaskStatus.DONE)}
                        className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all border border-transparent hover:border-emerald-100"
                      >
                        <CheckCircle2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Team Overview - Reference workload style */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-8">Workload Distribution</h2>
          <div className="space-y-6">
            {state.team.map(member => {
              const count = tasks.filter(t => t.assigneeId === member.id && t.status !== TaskStatus.DONE).length;
              const loadPercent = Math.min(100, (count / 5) * 100);
              return (
                <div key={member.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-indigo-600 shadow-sm">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 leading-none mb-1">{member.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{member.role}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${count > 4 ? 'bg-amber-100 text-amber-600' : 'bg-indigo-50 text-indigo-600'}`}>
                      {count} ACTIVE
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${count > 4 ? 'bg-amber-400' : 'bg-indigo-500'}`} 
                      style={{ width: `${loadPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
