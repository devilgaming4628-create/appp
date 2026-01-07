
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import Auth from './components/Auth';
import Assessment from './components/Assessment';
import Roadmap from './components/Roadmap';
import Freelancing from './components/Freelancing';
import Profile from './components/Profile';
import AIChatbot from './components/AIChatbot';
import Calculator from './components/Calculator';
import { AppState, UserProfile, AssessmentResult, RoadmapTask, Skill } from './types';
import { SKILLS } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('skillbridge_state');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    
    return {
      user: null,
      selectedInterests: [],
      careerGoal: '',
      assessments: {},
      completedTasks: {},
      darkMode: false,
      onboarded: false,
      isLoggedIn: false
    };
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentAssessmentSkill, setCurrentAssessmentSkill] = useState<Skill | null>(null);
  const [showLogoutMessage, setShowLogoutMessage] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);

  useEffect(() => {
    if (state.isLoggedIn) {
      localStorage.setItem('skillbridge_state', JSON.stringify(state));
      
      // Update the "Database"
      if (state.user?.email) {
        try {
          const dbString = localStorage.getItem('skillbridge_users_db');
          const db = dbString ? JSON.parse(dbString) : {};
          if (db[state.user.email]) {
            db[state.user.email].data = { ...state };
            db[state.user.email].name = state.user.name;
            localStorage.setItem('skillbridge_users_db', JSON.stringify(db));
          }
        } catch (e) {}
      }
    } else {
      localStorage.removeItem('skillbridge_state');
    }
    
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [state]);

  const updateState = (partial: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...partial }));
  };

  const handleAuthComplete = (user: UserProfile, isNewUser: boolean, storedData?: Partial<AppState>) => {
    setShowLogoutMessage(false);
    
    // If we have stored data from the DB, use it.
    // If isNewUser, storedData will contain the initial interests from signup.
    updateState({
      user,
      isLoggedIn: true,
      onboarded: storedData?.onboarded ?? (isNewUser ? false : true),
      selectedInterests: storedData?.selectedInterests || [],
      careerGoal: storedData?.careerGoal || 'Learn first',
      assessments: storedData?.assessments || {},
      completedTasks: storedData?.completedTasks || {},
      darkMode: storedData?.darkMode || false
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('skillbridge_state');
    setState({
      user: null,
      selectedInterests: [],
      careerGoal: '',
      assessments: {},
      completedTasks: {},
      darkMode: state.darkMode, // Keep theme preference
      onboarded: false,
      isLoggedIn: false
    });
    setShowLogoutMessage(true);
    setActiveTab('dashboard');
    setIsChatOpen(false);
    setIsCalcOpen(false);
    setIsSidebarOpen(false);
  };

  const handleAssessmentComplete = (result: AssessmentResult) => {
    updateState({
      assessments: {
        ...state.assessments,
        [result.skillName]: result
      }
    });
    setCurrentAssessmentSkill(null);
    setActiveTab('roadmap');
  };

  const toggleTask = (skillId: string, taskId: string) => {
    const currentCompleted = state.completedTasks[skillId] || [];
    const newCompleted = currentCompleted.includes(taskId)
      ? currentCompleted.filter(id => id !== taskId)
      : [...currentCompleted, taskId];
    
    updateState({
      completedTasks: {
        ...state.completedTasks,
        [skillId]: newCompleted
      }
    });
  };

  const updateUser = (user: UserProfile) => {
    updateState({ user });
  };

  if (!state.isLoggedIn) {
    return <Auth onAuthComplete={handleAuthComplete} logoutMessage={showLogoutMessage} />;
  }

  // Only show onboarding if the signup flow didn't already complete it (should be complete for new signup now)
  if (!state.onboarded) {
    return <Onboarding onComplete={updateState} />;
  }

  const renderContent = () => {
    if (currentAssessmentSkill) {
      return (
        <Assessment 
          skill={currentAssessmentSkill} 
          onComplete={handleAssessmentComplete} 
          onCancel={() => setCurrentAssessmentSkill(null)} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} onNavigate={setActiveTab} onLogout={handleLogout} />;
      case 'assessment':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-black dark:text-white tracking-tighter">Technical Assessments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.filter(s => state.selectedInterests.includes(s.id)).map(skill => (
                <button
                  key={skill.id}
                  onClick={() => setCurrentAssessmentSkill(skill)}
                  className="p-8 glass rounded-[2.5rem] group transition-all text-center border-2 border-indigo-500/5 hover:border-indigo-600 hover:shadow-2xl shadow-indigo-600/10"
                >
                  <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-violet-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-xl">
                    <i className={`fa-solid ${skill.icon} text-3xl`}></i>
                  </div>
                  <h4 className="font-black dark:text-white text-xl tracking-tight">{skill.name}</h4>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-3">{skill.description}</p>
                </button>
              ))}
            </div>
          </div>
        );
      case 'roadmap':
        return <Roadmap state={state} updateRoadmap={() => {}} toggleTask={toggleTask} />;
      case 'freelance':
        return <Freelancing state={state} />;
      case 'profile':
        return <Profile state={state} updateUser={updateUser} />;
      default:
        return <Dashboard state={state} onNavigate={setActiveTab} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        darkMode={state.darkMode}
        setDarkMode={(dark) => updateState({ darkMode: dark })}
        onLogout={handleLogout}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        onToggleCalculator={() => setIsCalcOpen(!isCalcOpen)}
      />

      <main className="lg:ml-64 min-h-screen p-6 lg:p-10">
        <header className="flex items-center justify-between mb-10 lg:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-900 dark:text-white">
            <i className="fa-solid fa-bars-staggered text-2xl"></i>
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <i className="fa-solid fa-bridge"></i>
            </div>
            <span className="text-xl font-black tracking-tighter dark:text-white">SkillBridge</span>
          </div>
          <button onClick={() => setActiveTab('profile')} className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-indigo-500/30">
             <img src={state.user?.avatarUrl} alt="Profile" />
          </button>
        </header>

        {renderContent()}
      </main>

      <AIChatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <Calculator isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
    </div>
  );
};

export default App;
