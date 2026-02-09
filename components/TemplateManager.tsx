
import React, { useState } from 'react';
import { TaskTemplate, Task, TaskStatus, TaskPriority, TeamMember } from '../types';
import { Bookmark, Zap, UserPlus } from 'lucide-react';

interface Props {
  templates: TaskTemplate[];
  team: TeamMember[];
  onApply: (tasks: Task[]) => void;
}

const TemplateManager: React.FC<Props> = ({ templates, team, onApply }) => {
  const [selectedAssignees, setSelectedAssignees] = useState<Record<string, string>>({});

  const handleAssigneeChange = (templateId: string, assigneeId: string) => {
    setSelectedAssignees(prev => ({ ...prev, [templateId]: assigneeId }));
  };

  const applyTemplate = (template: TaskTemplate) => {
    const assigneeId = selectedAssignees[template.id];
    const newTasks: Task[] = template.tasks.map(t => ({
      id: Math.random().toString(36).substr(2, 9),
      title: t.title || 'Untitled',
      description: t.description || '',
      status: TaskStatus.TODO,
      priority: t.priority || TaskPriority.MEDIUM,
      riskScore: 0,
      assigneeId: assigneeId || undefined,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    }));
    onApply(newTasks);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Workflow Templates</h2>
          <p className="text-slate-500">Jumpstart projects with pre-configured task sequences.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map(tpl => (
          <div key={tpl.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Bookmark size={24} />
              </div>
              <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full uppercase">
                {tpl.tasks.length} Stages
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">{tpl.name}</h3>
            <p className="text-sm text-slate-500 mb-6 flex-1 leading-relaxed">{tpl.description}</p>
            
            <div className="space-y-2 mb-6 p-4 bg-slate-50 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Default Assignee</p>
              <div className="relative">
                <UserPlus size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={selectedAssignees[tpl.id] || ''}
                  onChange={(e) => handleAssigneeChange(tpl.id, e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                >
                  <option value="">Unassigned</option>
                  {team.map(member => (
                    <option key={member.id} value={member.id}>{member.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <button 
              onClick={() => applyTemplate(tpl)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
            >
              <Zap size={18} />
              Apply to Workspace
            </button>
          </div>
        ))}

        <button className="border-2 border-dashed border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 hover:bg-indigo-50/20 transition-all">
          <div className="p-3 bg-slate-50 rounded-full">
            <Zap size={32} />
          </div>
          <span className="font-bold">Create Workflow</span>
        </button>
      </div>
    </div>
  );
};

export default TemplateManager;
