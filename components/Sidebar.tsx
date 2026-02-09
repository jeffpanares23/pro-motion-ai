
import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Layers, 
  Zap,
  Briefcase
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Overview', color: 'bg-blue-500' },
    { id: 'extract', icon: Zap, label: 'AI Extract', color: 'bg-indigo-500' },
    { id: 'tasks', icon: Layers, label: 'My Tasks', color: 'bg-green-500' },
    { id: 'templates', icon: FileText, label: 'Templates', color: 'bg-rose-500' },
    { id: 'team', icon: Users, label: 'Team Space', color: 'bg-orange-500' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3 mb-4">
        <div className="p-1.5 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-600/20">
          <Briefcase className="text-white" size={20} />
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tight italic">ProMotion Ai</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-sm font-bold relative group ${
                isActive 
                  ? 'bg-slate-50 text-indigo-600' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-600 rounded-r-full" />
              )}
              <div className={`p-1.5 rounded-lg text-white shadow-sm transition-transform group-hover:scale-110 ${item.color}`}>
                <Icon size={16} />
              </div>
              <span className="uppercase tracking-wider text-[11px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-100">
        <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">System Health</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200"></div>
            <span className="text-[10px] font-black text-slate-700 uppercase">LocalStorage Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
