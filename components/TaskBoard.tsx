
import React, { useState } from 'react';
import { Task, TaskStatus, TeamMember, TaskPriority } from '../types';
import { 
  Trash2, 
  Calendar, 
  AlertCircle,
  GripVertical,
  UserPlus
} from 'lucide-react';

interface Props {
  tasks: Task[];
  team: TeamMember[];
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  onUpdateAssignee: (id: string, assigneeId: string) => void;
  onDelete: (id: string) => void;
}

const TaskBoard: React.FC<Props> = ({ tasks, team, onUpdateStatus, onUpdateAssignee, onDelete }) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const columns = [
    { id: TaskStatus.TODO, label: 'Open Ticket', color: 'border-amber-400', dot: 'bg-amber-400' },
    { id: TaskStatus.IN_PROGRESS, label: 'In Progress', color: 'border-blue-500', dot: 'bg-blue-500' },
    { id: TaskStatus.REVIEW, label: 'Under Review', color: 'border-indigo-500', dot: 'bg-indigo-500' },
    { id: TaskStatus.DONE, label: 'Closed', color: 'border-emerald-500', dot: 'bg-emerald-500' },
  ];

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    if (dragOverColumn !== status) setDragOverColumn(status);
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) onUpdateStatus(taskId, status);
    setDragOverColumn(null);
    setDraggedTaskId(null);
  };

  return (
    <div className="flex gap-6 h-full min-h-[calc(100vh-14rem)] overflow-x-auto pb-4 custom-scrollbar">
      {columns.map(col => (
        <div 
          key={col.id} 
          onDragOver={(e) => handleDragOver(e, col.id)}
          onDrop={(e) => handleDrop(e, col.id)}
          className={`flex flex-col flex-shrink-0 w-80 h-full rounded-3xl p-4 transition-all duration-200 border-2 ${
            dragOverColumn === col.id ? 'bg-indigo-50/50 border-indigo-200 border-dashed' : 'bg-slate-100/50 border-transparent'
          }`}
        >
          <div className="mb-6 flex justify-between items-center px-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${col.dot}`} />
              <h3 className="font-bold text-slate-700 text-[11px] uppercase tracking-widest">{col.label}</h3>
            </div>
            <span className="text-[10px] font-black bg-white text-slate-500 px-2 py-0.5 rounded-full shadow-sm border border-slate-200">
              {tasks.filter(t => t.status === col.id).length}
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar">
            {tasks.filter(t => t.status === col.id).map(task => {
              const assignee = team.find(m => m.id === task.assigneeId);
              return (
                <div 
                  key={task.id} 
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  onDragEnd={handleDragEnd}
                  className={`bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all cursor-grab active:cursor-grabbing group relative ${
                    draggedTaskId === task.id ? 'opacity-40 scale-95' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-lg border ${
                      task.priority === TaskPriority.HIGH ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      task.priority === TaskPriority.MEDIUM ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {task.priority}
                    </span>
                    <button 
                      onClick={() => onDelete(task.id)} 
                      className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <h4 className="font-bold text-slate-800 text-sm mb-2 group-hover:text-indigo-600 transition-colors leading-tight">
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium mb-5 line-clamp-2">
                    {task.description}
                  </p>

                  <div className="pt-4 border-t border-slate-50 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar size={12} />
                        <span className="text-[10px] font-bold uppercase">{task.endDate || 'No Date'}</span>
                      </div>
                      {task.riskScore > 7 && (
                        <div title={task.riskReason} className="text-amber-500 animate-pulse">
                          <AlertCircle size={14} />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <UserPlus size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" />
                        <select 
                          value={task.assigneeId || ''}
                          onChange={(e) => onUpdateAssignee(task.id, e.target.value)}
                          className="w-full pl-7 pr-2 py-1.5 bg-slate-50 border border-transparent rounded-xl text-[10px] font-bold text-slate-600 focus:bg-white focus:border-indigo-200 outline-none appearance-none cursor-pointer"
                        >
                          <option value="">Unassigned</option>
                          {team.map(m => <option key={m.id} value={m.id}>{m.name.split(' ')[0]}</option>)}
                        </select>
                      </div>
                      {assignee && (
                        <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                          {assignee.name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="absolute right-2 top-4 opacity-0 group-hover:opacity-10 text-slate-900 pointer-events-none transition-opacity">
                    <GripVertical size={20} />
                  </div>
                </div>
              );
            })}
            
            {tasks.filter(t => t.status === col.id).length === 0 && (
              <div className="h-32 border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center text-slate-300 text-[10px] font-black uppercase tracking-widest">
                No Tickets
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;
