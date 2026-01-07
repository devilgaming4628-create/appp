import React, { useState } from 'react';
import { SKILLS } from '../constants';
import { AppState, UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (data: Partial<AppState>) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [careerGoal, setCareerGoal] = useState('');

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 1 && name) setStep(2);
    else if (step === 2 && selectedInterests.length > 0) setStep(3);
    else if (step === 3 && careerGoal) {
      // Fix: Added missing 'freelancingPlatforms' property to match the UserProfile type definition
      const user: UserProfile = {
        name,
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
        college: '',
        education: '',
        certifications: [],
        experience: '0 years',
        freelancingExperience: 'No',
        freelancingPlatforms: [],
        clientsContacted: 0,
        clientsCompleted: 0,
        githubUrl: '',
        githubProjects: 0,
        leetcodeUrl: '',
        leetcodeSolved: 0,
      };
      onComplete({ user, selectedInterests, careerGoal, onboarded: true });
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center p-4 z-[100]">
      <div className="max-w-xl w-full bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-100 dark:bg-slate-700">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold dark:text-white">Welcome to SkillBridge</h2>
            <p className="text-gray-500 dark:text-gray-400">Let's start with your name. How should we call you?</p>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && name && setStep(2)}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold"
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold dark:text-white">What are you interested in?</h2>
            <p className="text-gray-500 dark:text-gray-400">Select at least one skill to get started.</p>
            <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {SKILLS.map(skill => (
                <button
                  key={skill.id}
                  onClick={() => toggleInterest(skill.id)}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center text-center space-y-2 ${
                    selectedInterests.includes(skill.id)
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 shadow-lg'
                      : 'border-gray-100 dark:border-slate-700 hover:border-indigo-200'
                  }`}
                >
                  <i className={`fa-solid ${skill.icon} text-2xl ${selectedInterests.includes(skill.id) ? 'text-indigo-600' : 'text-gray-400'}`}></i>
                  <span className={`text-sm font-bold dark:text-white`}>{skill.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold dark:text-white">What is your career goal?</h2>
            <div className="space-y-3">
              {['Learn first', 'Freelancing', 'Job + Freelancing'].map(goal => (
                <button
                  key={goal}
                  onClick={() => setCareerGoal(goal)}
                  className={`w-full p-5 rounded-xl border-2 transition-all flex items-center justify-between ${
                    careerGoal === goal
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30'
                      : 'border-gray-100 dark:border-slate-700 hover:border-indigo-200'
                  }`}
                >
                  <span className="font-bold text-lg dark:text-white">{goal}</span>
                  {careerGoal === goal && <i className="fa-solid fa-circle-check text-indigo-600 text-xl"></i>}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between items-center">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="text-gray-500 hover:text-indigo-600 font-bold uppercase text-xs tracking-widest transition-colors">
              Back
            </button>
          )}
          <div className="flex-1"></div>
          <button 
            onClick={handleNext}
            disabled={(step === 1 && !name) || (step === 2 && selectedInterests.length === 0) || (step === 3 && !careerGoal)}
            className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-black uppercase text-xs tracking-widest shadow-xl shadow-indigo-600/20 transition-all transform hover:scale-105 active:scale-95"
          >
            {step === 3 ? 'Blast Off' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;