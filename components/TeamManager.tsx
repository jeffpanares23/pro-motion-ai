
import React, { useState } from 'react';
import { TeamMember } from '../types';
import { Plus, Trash2, Shield, Settings } from 'lucide-react';

interface Props {
  team: TeamMember[];
  onUpdateTeam: (team: TeamMember[]) => void;
}

const TeamManager: React.FC<Props> = ({ team, onUpdateTeam }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const addMember = () => {
    if (!newName || !newRole) return;
    const nextMember: TeamMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: newName,
      role: newRole,
      skills: []
    };
    onUpdateTeam([...team, nextMember]);
    setNewName('');
    setNewRole('');
    setShowAdd(false);
  };

  const removeMember = (id: string) => {
    onUpdateTeam(team.filter(m => m.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-8 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Team Space</h2>
          <p className="text-slate-500">Manage participants for AI-assisted smart assignments.</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          Invite Member
        </button>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(member => (
            <div key={member.id} className="p-6 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-white hover:border-indigo-200 hover:shadow-lg transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <button 
                  onClick={() => removeMember(member.id)}
                  className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <h3 className="font-bold text-slate-800 text-lg">{member.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{member.role}</p>
              
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill, i) => (
                  <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {showAdd && (
            <div className="p-6 border-2 border-dashed border-indigo-200 rounded-2xl bg-indigo-50/20 flex flex-col justify-between">
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                />
                <input 
                  type="text" 
                  placeholder="Role (e.g. Designer)" 
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                />
              </div>
              <div className="flex gap-2 mt-6">
                <button onClick={addMember} className="flex-1 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg">Add</button>
                <button onClick={() => setShowAdd(false)} className="flex-1 py-2 bg-slate-200 text-slate-600 text-xs font-bold rounded-lg">Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamManager;
