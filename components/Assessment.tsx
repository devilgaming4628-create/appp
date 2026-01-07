
import React, { useState, useEffect, useCallback } from 'react';
import { MCQQuestion, Skill, AssessmentResult, SkillLevel } from '../types';
import { MCQ_DATA, DEFAULT_QUESTIONS } from '../constants';
import { evaluateProject } from '../services/geminiService';

interface AssessmentProps {
  skill: Skill;
  onComplete: (result: AssessmentResult) => void;
  onCancel: () => void;
}

const Assessment: React.FC<AssessmentProps> = ({ skill, onComplete, onCancel }) => {
  const [step, setStep] = useState<'intro' | 'mcq' | 'project' | 'results'>('intro');
  const [questions] = useState<MCQQuestion[]>(MCQ_DATA[skill.id] || DEFAULT_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(questions.length * 60);
  
  const [hasProject, setHasProject] = useState<boolean | null>(null);
  const [projectContent, setProjectContent] = useState('');
  const [evaluating, setEvaluating] = useState(false);

  const calculateResults = useCallback(async () => {
    let mcqScore = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) mcqScore += (100 / questions.length);
    });

    let finalScore = mcqScore;
    let projectScore: number | undefined;

    if (hasProject && projectContent) {
      setEvaluating(true);
      projectScore = await evaluateProject(skill.name, projectContent);
      finalScore = (mcqScore * 0.4) + (projectScore * 0.6);
      setEvaluating(false);
    }

    let level: SkillLevel = 'Beginner';
    if (finalScore > 70) level = 'Advanced';
    else if (finalScore > 40) level = 'Intermediate';

    onComplete({
      skillName: skill.name,
      mcqScore,
      projectScore,
      projectContent: hasProject ? projectContent : undefined,
      finalScore,
      skillLevel: level,
      timestamp: Date.now()
    });
  }, [answers, questions, hasProject, projectContent, skill, onComplete]);

  useEffect(() => {
    if (step === 'mcq' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (evaluating) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-pulse">
        <div className="w-20 h-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-8 shadow-lg shadow-indigo-500/20"></div>
        <h2 className="text-4xl font-black dark:text-white mb-4 tracking-tighter">AI Deep Scan in Progress</h2>
        <p className="text-xl font-bold text-slate-600 dark:text-slate-400">Gemini is deconstructing your project architecture...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto glass rounded-[3rem] p-10 border-2 border-white/20 shadow-2xl animate-in slide-in-from-bottom-10 duration-700">
      {step === 'intro' && (
        <div className="text-center space-y-8 py-6">
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-violet-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-indigo-500/40 transform -rotate-6">
            <i className={`fa-solid ${skill.icon} text-4xl`}></i>
          </div>
          <h2 className="text-5xl font-black dark:text-white tracking-tighter">Assessment Phase: {skill.name}</h2>
          <p className="text-xl font-bold text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Validate your expertise through {questions.length} technical challenges. Unlock high-tier freelancing opportunities by achieving <span className="text-indigo-600 dark:text-indigo-400 font-black">Advanced</span> status.
          </p>
          <div className="flex justify-center gap-6 pt-10">
            <button onClick={onCancel} className="px-10 py-5 rounded-2xl font-black text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all uppercase tracking-widest text-sm">Abandon</button>
            <button onClick={() => setStep('mcq')} className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-violet-700 hover:scale-105 text-white rounded-2xl font-black shadow-2xl shadow-indigo-500/40 transition-all uppercase tracking-widest text-sm">Commence Assessment</button>
          </div>
        </div>
      )}

      {step === 'mcq' && (
        <div className="space-y-10">
          <div className="flex items-center justify-between border-b-2 border-slate-100 dark:border-slate-800 pb-8">
            <div className="flex-1">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 mb-2 block">Objective {currentIdx + 1} of {questions.length}</span>
              <h3 className="text-2xl font-black dark:text-white tracking-tight leading-snug">{questions[currentIdx].text}</h3>
            </div>
            <div className={`ml-8 px-6 py-4 rounded-[1.5rem] font-mono font-black text-xl shadow-inner ${timeLeft < 60 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 dark:text-white'}`}>
              <i className="fa-regular fa-clock mr-3"></i>{formatTime(timeLeft)}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {questions[currentIdx].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setAnswers({ ...answers, [questions[currentIdx].id]: idx })}
                className={`p-6 rounded-[2rem] text-left border-2 transition-all flex items-center group relative overflow-hidden ${
                  answers[questions[currentIdx].id] === idx
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/40 shadow-xl shadow-indigo-500/10'
                    : 'border-slate-100 dark:border-slate-800 hover:border-indigo-400 bg-white/40 dark:bg-slate-900/40'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-6 font-black text-lg transition-all ${
                  answers[questions[currentIdx].id] === idx ? 'bg-indigo-600 text-white rotate-12 scale-110 shadow-lg' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className={`text-lg font-black tracking-tight ${answers[questions[currentIdx].id] === idx ? 'text-indigo-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{option}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 py-6 justify-center bg-slate-50/50 dark:bg-slate-900/50 rounded-[2rem] p-4">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black transition-all relative ${
                  currentIdx === idx ? 'ring-4 ring-indigo-500/30 scale-110' : ''
                } ${
                  answers[questions[idx].id] !== undefined 
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg' 
                    : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {idx + 1}
                {flags[idx] && <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full shadow-md"></div>}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center pt-8 border-t-2 border-slate-100 dark:border-slate-800">
            <button 
              onClick={() => setFlags({ ...flags, [currentIdx]: !flags[currentIdx] })}
              className={`flex items-center space-x-3 px-6 py-4 rounded-2xl font-black transition-all uppercase tracking-widest text-xs ${flags[currentIdx] ? 'bg-rose-100 text-rose-600 shadow-lg' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <i className="fa-solid fa-flag text-lg"></i>
              <span>{flags[currentIdx] ? 'Flagged' : 'Review Later'}</span>
            </button>
            <div className="flex space-x-4">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(prev => prev - 1)}
                className="px-8 py-4 rounded-2xl font-black bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-30 uppercase tracking-widest text-xs"
              >
                Back
              </button>
              {currentIdx === questions.length - 1 ? (
                <button
                  onClick={() => setStep('project')}
                  className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-violet-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 uppercase tracking-widest text-xs"
                >
                  Confirm Answers
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIdx(prev => prev + 1)}
                  className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-violet-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 uppercase tracking-widest text-xs"
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {step === 'project' && (
        <div className="space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black dark:text-white tracking-tighter">Technical Portfolio Evaluation</h2>
            <p className="text-xl font-bold text-slate-500 dark:text-slate-400">Maximize your credentials. A valid project boosts your readiness level by 60%.</p>
          </div>

          {hasProject === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button 
                onClick={() => setHasProject(true)}
                className="p-10 rounded-[2.5rem] border-2 border-indigo-500/10 hover:border-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 group transition-all text-center relative overflow-hidden"
              >
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <i className="fa-solid fa-code-merge text-3xl"></i>
                </div>
                <h4 className="font-black text-2xl dark:text-white tracking-tight">Deploy Proof of Work</h4>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-2">Submit Repository or Codebase</p>
                <div className="absolute top-4 right-4 text-[10px] font-black uppercase text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">+60% Impact</div>
              </button>
              <button 
                onClick={() => setHasProject(false)}
                className="p-10 rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 hover:border-rose-600 hover:bg-rose-50/50 dark:hover:bg-rose-900/20 group transition-all text-center"
              >
                <div className="w-20 h-20 bg-rose-100 dark:bg-rose-900/30 text-rose-600 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <i className="fa-solid fa-forward-step text-3xl"></i>
                </div>
                <h4 className="font-black text-2xl dark:text-white tracking-tight">Bypass Evaluation</h4>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-2">Finalize with MCQ Only</p>
              </button>
            </div>
          ) : hasProject ? (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <label className="block text-xl font-black dark:text-white tracking-tight">GitHub Link or Project Manifest</label>
              <textarea
                value={projectContent}
                onChange={(e) => setProjectContent(e.target.value)}
                placeholder="https://github.com/user/project-repo&#10;Or paste critical logic snippets here..."
                className="w-full h-56 px-6 py-6 rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 dark:text-white font-bold text-lg focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700 shadow-inner"
              />
              <div className="flex justify-between items-center">
                <button onClick={() => setHasProject(null)} className="text-slate-400 font-black uppercase tracking-widest text-xs hover:text-indigo-600 transition-colors">Change Method</button>
                <button
                  disabled={!projectContent}
                  onClick={calculateResults}
                  className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-violet-700 text-white rounded-2xl font-black shadow-2xl shadow-indigo-500/40 disabled:opacity-50 hover:scale-105 transition-all uppercase tracking-widest text-sm"
                >
                  Process Submission
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 animate-in fade-in duration-500">
              <p className="text-2xl font-black text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">Confirming final score based solely on technical MCQ results.</p>
              <div className="flex justify-center space-x-6">
                <button onClick={() => setHasProject(null)} className="px-10 py-4 rounded-xl text-slate-400 font-black uppercase tracking-widest text-xs">Back</button>
                <button onClick={calculateResults} className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-violet-700 text-white rounded-2xl font-black shadow-2xl shadow-indigo-500/40 uppercase tracking-widest text-sm">Submit Final Score</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Assessment;
