
import React from 'react';
import { AppState, AssessmentResult } from '../types';
import { SKILLS } from '../constants';

interface DashboardProps {
  state: AppState;
  onNavigate: (tab: string) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onNavigate, onLogout }) => {
  const assessmentList = Object.values(state.assessments) as AssessmentResult[];
  
  const getLevelBadge = (level: string) => {
    const colors = {
      'Advanced': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      'Intermediate': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'Beginner': 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
    };
    return colors[level] || colors.Beginner;
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="hidden lg:flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img src={state.user?.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="font-bold dark:text-white">{state.user?.name}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">{state.user?.email}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate('profile')}
            className="p-2 text-slate-500 hover:text-indigo-600 transition-colors"
            title="Profile Settings"
          >
            <i className="fa-solid fa-cog"></i>
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-xl text-sm font-bold hover:bg-rose-100 transition-colors"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-indigo-600 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl shadow-indigo-600/20">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {state.user?.name}!</h1>
            <p className="text-indigo-100 opacity-90">Continue your journey towards becoming a professional freelancer.</p>
          </div>
          <div className="mt-8 flex space-x-4">
            <button onClick={() => onNavigate('assessment')} className="bg-white text-indigo-600 px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-50 transition-colors shadow-lg">Take New Assessment</button>
            <button onClick={() => onNavigate('roadmap')} className="bg-indigo-500 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-indigo-400 transition-colors">View Roadmap</button>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
          <h3 className="text-lg font-bold mb-4 dark:text-white">Professional Velocity</h3>
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full w-3/4 rounded-full"></div>
            </div>
            <span className="font-bold text-slate-600 dark:text-slate-400">75%</span>
          </div>
          <p className="text-sm text-slate-500 mb-4 leading-relaxed">Complete your GitHub and LeetCode profiles to boost your credibility.</p>
          <div className="flex flex-col space-y-2">
            <button onClick={() => onNavigate('profile')} className="w-full py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Update Profile</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: 'fa-certificate', val: state.user?.certifications.length || 0, label: 'Certifications' },
          { icon: 'fa-brands fa-github', val: state.user?.githubProjects || 0, label: 'GH Projects' },
          { icon: 'fa-solid fa-code', val: state.user?.leetcodeSolved || 0, label: 'Problems Solved' },
          { icon: 'fa-solid fa-users', val: state.user?.clientsCompleted || 0, label: 'Clients' }
        ].map((stat, i) => (
          <div key={i} className="glass p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center space-x-3 mb-2">
              <i className={`fa-solid ${stat.icon} text-indigo-600`}></i>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold dark:text-white">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold dark:text-white tracking-tight">Technical Mastery Matrix</h2>
            <p className="text-sm text-slate-500">Your latest performance metrics across tracked skills.</p>
          </div>
          <button onClick={() => onNavigate('assessment')} className="text-sm font-bold text-indigo-600 hover:underline">
            Test New Skill
          </button>
        </div>

        {assessmentList.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800/50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-brain text-2xl"></i>
            </div>
            <p className="text-slate-500 font-medium">No technical benchmarks completed yet.</p>
            <button onClick={() => onNavigate('assessment')} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20">Start Evaluation</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assessmentList.sort((a,b) => b.timestamp - a.timestamp).map((res, i) => (
              <div key={i} className="group p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all hover:shadow-xl hover:shadow-indigo-500/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner">
                       <i className={`fa-solid ${SKILLS.find(s => s.name === res.skillName)?.icon || 'fa-code'} text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold dark:text-white leading-tight">{res.skillName}</h4>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{formatDate(res.timestamp)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-indigo-600">{Math.round(res.finalScore)}%</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Proficiency</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/50">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${getLevelBadge(res.skillLevel)}`}>
                    {res.skillLevel}
                  </span>
                  {res.projectContent && (
                    <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400">
                      <i className="fa-solid fa-circle-check text-[10px]"></i>
                      <span className="text-[10px] font-black uppercase tracking-widest">Project Verified</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
