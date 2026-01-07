
import React, { useState, useEffect } from 'react';
import { AppState, RoadmapTask, SkillLevel, AssessmentResult } from '../types';
import { SKILLS } from '../constants';
import { generateRoadmap } from '../services/geminiService';

interface RoadmapProps {
  state: AppState;
  updateRoadmap: (skillId: string, tasks: RoadmapTask[]) => void;
  toggleTask: (skillId: string, taskId: string) => void;
}

const Roadmap: React.FC<RoadmapProps> = ({ state, updateRoadmap, toggleTask }) => {
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [roadmaps, setRoadmaps] = useState<Record<string, RoadmapTask[]>>({});

  const skillAssessments = Object.values(state.assessments) as AssessmentResult[];

  useEffect(() => {
    if (skillAssessments.length > 0 && !activeSkillId) {
      const firstSkill = SKILLS.find(s => s.name === skillAssessments[0].skillName);
      if (firstSkill) setActiveSkillId(firstSkill.id);
    }
  }, [skillAssessments, activeSkillId]);

  const loadRoadmap = async (skillId: string) => {
    const skill = SKILLS.find(s => s.id === skillId);
    const assessment = skillAssessments.find(a => a.skillName === skill?.name);
    
    if (!skill || !assessment) return;

    setLoading(true);
    
    // Improved Personalization: Pass context to AI
    const userContext = `User has completed ${state.user?.githubProjects || 0} GitHub projects, solved ${state.user?.leetcodeSolved || 0} LeetCode problems, and has ${state.user?.clientsCompleted || 0} freelance clients experience. ${state.user?.freelancingPlatforms?.length ? 'Platforms used: ' + state.user.freelancingPlatforms.join(', ') : ''}`;
    
    const tasks = await generateRoadmap(skill.name, assessment.skillLevel, assessment.finalScore, userContext);
    setRoadmaps(prev => ({ ...prev, [skillId]: tasks }));
    updateRoadmap(skillId, tasks);
    setLoading(false);
  };

  useEffect(() => {
    if (activeSkillId && !roadmaps[activeSkillId]) {
      loadRoadmap(activeSkillId);
    }
  }, [activeSkillId]);

  if (skillAssessments.length === 0) {
    return (
      <div className="text-center py-32 glass rounded-[3rem] border-2 border-dashed border-indigo-500/20 max-w-4xl mx-auto shadow-2xl">
        <i className="fa-solid fa-route text-8xl text-indigo-100 dark:text-indigo-900/30 mb-8 block animate-bounce"></i>
        <h2 className="text-4xl font-black dark:text-white tracking-tighter">Roadmap Locked</h2>
        <p className="text-xl font-bold text-slate-500 dark:text-slate-400 mt-4 max-w-lg mx-auto leading-relaxed">
          Complete your first technical assessment to generate a custom-tailored learning trajectory powered by Gemini.
        </p>
      </div>
    );
  }

  const currentTasks = roadmaps[activeSkillId || ''] || [];
  const completedIds = state.completedTasks[activeSkillId || ''] || [];
  const progress = currentTasks.length > 0 ? (completedIds.length / currentTasks.length) * 100 : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Skill Tabs */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-6 scrollbar-hide no-scrollbar">
        {skillAssessments.map(res => {
          const skill = SKILLS.find(s => s.name === res.skillName);
          if (!skill) return null;
          return (
            <button
              key={skill.id}
              onClick={() => setActiveSkillId(skill.id)}
              className={`flex-shrink-0 px-8 py-4 rounded-2xl font-black transition-all uppercase tracking-widest text-xs border-2 ${
                activeSkillId === skill.id
                  ? 'bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-transparent shadow-xl shadow-indigo-500/30 scale-105'
                  : 'glass text-slate-500 dark:text-slate-400 border-white/20 hover:border-indigo-500/50'
              }`}
            >
              <i className={`fa-solid ${skill.icon} mr-3 text-lg`}></i>
              {skill.name}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 glass rounded-[3rem] animate-pulse">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">Architecting your path...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4 glass p-6 rounded-3xl border-2 border-indigo-500/10">
              <div>
                <h3 className="text-2xl font-black dark:text-white tracking-tighter">Your Journey Progress</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Latest Assessment Score: {Math.round(skillAssessments.find(a => SKILLS.find(s => s.id === activeSkillId)?.name === a.skillName)?.finalScore || 0)}%
                </p>
              </div>
              <div className="flex items-center">
                <div className="text-xl font-black text-indigo-600 mr-4">{Math.round(progress)}%</div>
                <div className="w-32 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            </div>
            
            <div className="relative space-y-8 before:absolute before:left-[31px] before:top-4 before:bottom-4 before:w-1 before:bg-indigo-100 dark:before:bg-slate-800">
              {currentTasks.map((task, i) => {
                const isCompleted = completedIds.includes(task.id);
                return (
                  <div key={task.id} className="relative pl-20 group">
                    <div 
                      onClick={() => toggleTask(activeSkillId!, task.id)}
                      className={`absolute left-0 top-1 w-16 h-16 rounded-[1.5rem] border-4 flex items-center justify-center cursor-pointer transition-all z-10 shadow-xl ${
                        isCompleted 
                          ? 'bg-gradient-to-br from-indigo-600 to-violet-600 border-white text-white rotate-[360deg]' 
                          : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-300 group-hover:border-indigo-400 hover:scale-110'
                      }`}
                    >
                      {isCompleted ? <i className="fa-solid fa-check text-2xl"></i> : <span className="text-lg font-black">{i + 1}</span>}
                    </div>
                    <div className={`p-8 rounded-[2.5rem] glass border-2 transition-all card-vibrant ${isCompleted ? 'opacity-70 grayscale-[0.5]' : 'border-indigo-500/5'}`}>
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                          <span className={`text-[10px] uppercase font-black px-3 py-1 rounded-lg tracking-[0.2em] shadow-sm ${
                            task.type === 'Project' ? 'bg-orange-100 text-orange-600' : 
                            task.type === 'Task' ? 'bg-blue-100 text-blue-600' : 
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {task.type}
                          </span>
                        </div>
                        {task.url && (
                          <a href={task.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-md">
                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                          </a>
                        )}
                      </div>
                      <h4 className={`text-2xl font-black dark:text-white tracking-tight mb-2 ${isCompleted ? 'line-through opacity-50' : ''}`}>{task.title}</h4>
                      <p className={`text-sm font-bold leading-relaxed ${isCompleted ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>{task.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden border border-white/10">
              <h4 className="font-black text-xl mb-4 tracking-tighter">Why this path?</h4>
              <p className="text-slate-400 text-sm font-bold leading-relaxed">
                Gemini analyzed your score of {Math.round(skillAssessments.find(a => SKILLS.find(s => s.id === activeSkillId)?.name === a.skillName)?.finalScore || 0)}% and your background with {state.user?.githubProjects || 0} projects. This roadmap is optimized for your trajectory.
              </p>
              <div className="mt-8 pt-8 border-t border-white/10">
                 <div className="flex items-center space-x-3 mb-4">
                    <i className="fa-solid fa-circle-nodes text-indigo-500"></i>
                    <span className="text-xs font-black uppercase tracking-widest">Skill Mapping Active</span>
                 </div>
                 <button onClick={() => loadRoadmap(activeSkillId!)} className="w-full py-3 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-50 transition-colors">
                    Refresh Intelligence
                 </button>
              </div>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800">
              <h4 className="font-black text-lg dark:text-white mb-6 tracking-tight">Resource Highlights</h4>
              <div className="space-y-4">
                {[
                  { name: 'YouTube Learning', icon: 'fa-youtube', color: 'rose' },
                  { name: 'freeCodeCamp', icon: 'fa-fire', color: 'emerald' },
                  { name: 'W3Schools', icon: 'fa-code', color: 'blue' }
                ].map(r => (
                  <div key={r.name} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group">
                    <div className={`w-10 h-10 rounded-xl bg-${r.color}-50 dark:bg-${r.color}-950/20 text-${r.color}-600 flex items-center justify-center`}>
                      <i className={`fa-solid ${r.icon}`}></i>
                    </div>
                    <span className="font-bold dark:text-slate-300 group-hover:text-indigo-600 transition-colors">{r.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roadmap;
