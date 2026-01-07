
import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onLogout: () => void;
  onToggleChat: () => void;
  onToggleCalculator: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  setIsOpen, 
  activeTab, 
  setActiveTab, 
  darkMode, 
  setDarkMode, 
  onLogout,
  onToggleChat,
  onToggleCalculator
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
    { id: 'assessment', label: 'Skill Assessment', icon: 'fa-brain' },
    { id: 'roadmap', label: 'Learning Roadmap', icon: 'fa-map-location-dot' },
    { id: 'freelance', label: 'Freelancing Guidance', icon: 'fa-briefcase' },
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass shadow-lg transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200`}>
        <div className="flex flex-col h-full border-r border-slate-200 dark:border-slate-800">
          <div className="p-6 flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <i className="fa-solid fa-bridge text-lg"></i>
            </div>
            <span className="text-xl font-bold tracking-tight dark:text-white">SkillBridge</span>
          </div>

          <nav className="flex-1 px-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5 text-base`}></i>
                <span className="ml-3">{item.label}</span>
              </button>
            ))}

            <div className="pt-4 pb-2 px-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Toolkit</span>
            </div>

            <button 
              onClick={onToggleChat}
              className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-robot w-5 text-base text-violet-500"></i>
              <span className="ml-3">AI Assistant</span>
            </button>

            <button 
              onClick={onToggleCalculator}
              className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-calculator w-5 text-base text-amber-500"></i>
              <span className="ml-3">Calculator</span>
            </button>
          </nav>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg"
            >
              <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'} w-5`}></i>
              <span className="ml-3">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button 
              onClick={onLogout}
              className="w-full flex items-center px-4 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
            >
              <i className="fa-solid fa-right-from-bracket w-5"></i>
              <span className="ml-3">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
