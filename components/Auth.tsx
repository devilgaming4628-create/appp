
import React, { useState, useEffect } from 'react';
import { UserProfile, AppState, Certification } from '../types';
import { SKILLS } from '../constants';

interface AuthProps {
  onAuthComplete: (user: UserProfile, isNewUser: boolean, storedData?: Partial<AppState>) => void;
  logoutMessage?: boolean;
}

interface StoredUser {
  email: string;
  password: string; 
  name: string;
  avatarUrl: string;
  college: string;
  education: string;
  interests: string[];
  data?: Partial<AppState>;
}

const Auth: React.FC<AuthProps> = ({ onAuthComplete, logoutMessage }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [signupStep, setSignupStep] = useState(1);
  
  // Basic Info
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Academic
  const [college, setCollege] = useState('');
  const [education, setEducation] = useState('');
  
  // Professional (Optional)
  const [githubUrl, setGithubUrl] = useState('');
  const [githubProjects, setGithubProjects] = useState<number>(0);
  const [leetcodeSolved, setLeetcodeSolved] = useState<number>(0);
  const [hasFreelanceExp, setHasFreelanceExp] = useState(false);
  const [clientsWorked, setClientsWorked] = useState<number>(0);
  const [platformsUsed, setPlatformsUsed] = useState<string[]>([]);
  
  // Certifications
  const [hasCertifications, setHasCertifications] = useState(false);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [currentCertName, setCurrentCertName] = useState('');
  const [currentCertProvider, setCurrentCertProvider] = useState('');
  const [currentCertFile, setCurrentCertFile] = useState<string>('');

  // Interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const savedDetails = localStorage.getItem('skillbridge_remembered_user');
      if (savedDetails) {
        const parsed = JSON.parse(savedDetails);
        setEmail(parsed.email || '');
      }
    } catch (e) {}

    if (logoutMessage) {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [logoutMessage]);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const togglePlatform = (p: string) => {
    setPlatformsUsed(prev => 
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );
  };

  const addCertification = () => {
    if (currentCertName && currentCertProvider) {
      const newCert: Certification = {
        id: Math.random().toString(36).substr(2, 9),
        name: currentCertName,
        provider: currentCertProvider,
        year: new Date().getFullYear().toString(),
        fileRef: currentCertFile
      };
      setCertifications([...certifications, newCert]);
      setCurrentCertName('');
      setCurrentCertProvider('');
      setCurrentCertFile('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCurrentCertFile(file.name);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    let db: Record<string, StoredUser> = {};
    try {
      const dbString = localStorage.getItem('skillbridge_users_db');
      db = dbString ? JSON.parse(dbString) : {};
    } catch (e) { db = {}; }

    const userRecord = db[email];
    if (!userRecord) {
      setError('Account not found. Please sign up.');
      return;
    }

    if (userRecord.password !== password) {
      setError('Invalid credentials.');
      return;
    }

    const userProfile: UserProfile = {
      name: userRecord.name,
      email: userRecord.email,
      avatarUrl: userRecord.avatarUrl,
      college: userRecord.college || '',
      education: userRecord.education || '',
      certifications: userRecord.data?.user?.certifications || [],
      experience: userRecord.data?.user?.experience || '0 years',
      freelancingExperience: userRecord.data?.user?.freelancingExperience || 'No',
      freelancingPlatforms: userRecord.data?.user?.freelancingPlatforms || [],
      clientsContacted: userRecord.data?.user?.clientsContacted || 0,
      clientsCompleted: userRecord.data?.user?.clientsCompleted || 0,
      githubUrl: userRecord.data?.user?.githubUrl || '',
      githubProjects: userRecord.data?.user?.githubProjects || 0,
      leetcodeUrl: userRecord.data?.user?.leetcodeUrl || '',
      leetcodeSolved: userRecord.data?.user?.leetcodeSolved || 0,
    };

    localStorage.setItem('skillbridge_remembered_user', JSON.stringify({ email: userProfile.email }));
    onAuthComplete(userProfile, false, userRecord.data);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    let db: Record<string, StoredUser> = {};
    try {
      const dbString = localStorage.getItem('skillbridge_users_db');
      db = dbString ? JSON.parse(dbString) : {};
    } catch (e) { db = {}; }

    if (db[email]) {
      setError('User already exists.');
      return;
    }

    const userProfile: UserProfile = {
      name: name,
      email: email,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      college: college,
      education: education,
      certifications: certifications,
      experience: '0 years',
      freelancingExperience: hasFreelanceExp ? 'Yes' : 'No',
      freelancingPlatforms: platformsUsed,
      clientsContacted: clientsWorked,
      clientsCompleted: clientsWorked,
      githubUrl: githubUrl,
      githubProjects: githubProjects,
      leetcodeUrl: '',
      leetcodeSolved: leetcodeSolved,
    };

    const newUser: StoredUser = {
      name,
      email,
      password,
      college,
      education,
      interests: selectedInterests,
      avatarUrl: userProfile.avatarUrl,
      data: {
        user: userProfile,
        selectedInterests,
        onboarded: true,
        careerGoal: 'Learn first'
      }
    };

    db[email] = newUser;
    localStorage.setItem('skillbridge_users_db', JSON.stringify(db));
    localStorage.setItem('skillbridge_remembered_user', JSON.stringify({ email: userProfile.email }));
    onAuthComplete(userProfile, true, newUser.data);
  };

  const nextStep = () => {
    if (signupStep === 1 && email && password && name) setSignupStep(2);
    else if (signupStep === 2 && college && education) setSignupStep(3);
    else if (signupStep === 3) setSignupStep(4);
    else if (signupStep === 4) setSignupStep(5);
  };

  return (
    <div className="fixed inset-0 bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 z-[110] overflow-y-auto">
      {showToast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 animate-in slide-in-from-top-4 z-[120]">
          <i className="fa-solid fa-circle-check"></i>
          <span className="font-bold text-sm">Logged out successfully.</span>
        </div>
      )}

      <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-300 relative">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl">
            <i className="fa-solid fa-bridge text-2xl"></i>
          </div>
          <h2 className="text-3xl font-black dark:text-white tracking-tight">SkillBridge</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            {isLogin ? 'Welcome back! Log in to your workspace.' : 'Create your professional profile.'}
          </p>
        </div>

        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-8">
          <button 
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Sign In
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl flex items-center space-x-3 text-rose-600">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold" />
            </div>
            <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 transition-all active:scale-95">
              Enter Workspace
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {signupStep === 1 && (
              <div className="space-y-4 animate-in slide-in-from-right-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Alex Johnson" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@university.edu" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Password</label>
                  <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 8 characters" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold" />
                </div>
                <button type="button" onClick={nextStep} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Next: Academic Info</button>
              </div>
            )}

            {signupStep === 2 && (
              <div className="space-y-4 animate-in slide-in-from-right-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">College / University</label>
                  <input required type="text" value={college} onChange={(e) => setCollege(e.target.value)} placeholder="Stanford University" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Education Level</label>
                  <input required type="text" value={education} onChange={(e) => setEducation(e.target.value)} placeholder="B.S. in Computer Science" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold" />
                </div>
                <div className="flex space-x-3">
                  <button type="button" onClick={() => setSignupStep(1)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest">Back</button>
                  <button type="button" onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Next: Experience</button>
                </div>
              </div>
            )}

            {signupStep === 3 && (
              <div className="space-y-4 animate-in slide-in-from-right-4 max-h-[500px] overflow-y-auto pr-2 no-scrollbar">
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl mb-4">
                  <h4 className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 mb-1">Optional Profile Power</h4>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Add these to boost your roadmap personalization.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">GitHub Link</label>
                    <input type="text" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="github.com/user" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">GH Projects</label>
                    <input type="number" value={githubProjects} onChange={(e) => setGithubProjects(parseInt(e.target.value) || 0)} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">LeetCode Solved</label>
                  <input type="number" value={leetcodeSolved} onChange={(e) => setLeetcodeSolved(parseInt(e.target.value) || 0)} placeholder="e.g. 150" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs" />
                </div>

                <div className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Freelancing Experience?</label>
                    <button onClick={() => setHasFreelanceExp(!hasFreelanceExp)} className={`w-12 h-6 rounded-full transition-all relative ${hasFreelanceExp ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${hasFreelanceExp ? 'left-7' : 'left-1'}`}></div>
                    </button>
                  </div>

                  {hasFreelanceExp && (
                    <div className="space-y-4 animate-in fade-in zoom-in-95">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Clients Worked With</label>
                        <input type="number" value={clientsWorked} onChange={(e) => setClientsWorked(parseInt(e.target.value) || 0)} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Platforms Used</label>
                        <div className="flex flex-wrap gap-2">
                          {['Upwork', 'Fiverr', 'Toptal', 'LinkedIn', 'Others'].map(p => (
                            <button key={p} onClick={() => togglePlatform(p)} className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase border transition-all ${platformsUsed.includes(p) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'}`}>
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-3 pt-6">
                  <button type="button" onClick={() => setSignupStep(2)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest">Back</button>
                  <button type="button" onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Next: Credentials</button>
                </div>
              </div>
            )}

            {signupStep === 4 && (
              <div className="space-y-4 animate-in slide-in-from-right-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Do you have certifications?</label>
                  <button onClick={() => setHasCertifications(!hasCertifications)} className={`w-12 h-6 rounded-full transition-all relative ${hasCertifications ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${hasCertifications ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>

                {hasCertifications && (
                  <div className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border-2 border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in-95">
                    <div className="space-y-3">
                      <input 
                        type="text" 
                        value={currentCertName} 
                        onChange={(e) => setCurrentCertName(e.target.value)} 
                        placeholder="Certificate Name (e.g. AWS Cloud Practitioner)" 
                        className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs"
                      />
                      <input 
                        type="text" 
                        value={currentCertProvider} 
                        onChange={(e) => setCurrentCertProvider(e.target.value)} 
                        placeholder="Provider (e.g. Amazon Web Services)" 
                        className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white font-bold text-xs"
                      />
                      <div className="flex items-center space-x-3">
                         <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl py-4 cursor-pointer hover:border-indigo-500 transition-colors">
                            <i className="fa-solid fa-cloud-arrow-up text-slate-400 mb-1"></i>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{currentCertFile || 'Choose PDF/Image'}</span>
                            <input type="file" className="hidden" accept=".pdf,image/*" onChange={handleFileChange} />
                         </label>
                         <button 
                           type="button" 
                           onClick={addCertification}
                           disabled={!currentCertName || !currentCertProvider}
                           className="px-6 py-6 bg-indigo-600 text-white rounded-xl font-black text-xs disabled:opacity-50"
                         >
                           Add
                         </button>
                      </div>
                    </div>

                    {certifications.length > 0 && (
                      <div className="space-y-2 mt-4 max-h-32 overflow-y-auto pr-2 custom-scrollbar no-scrollbar">
                        {certifications.map((cert, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700">
                             <div className="flex items-center space-x-3">
                               <i className="fa-solid fa-certificate text-indigo-500"></i>
                               <div className="min-w-0">
                                  <p className="text-[10px] font-black dark:text-white truncate">{cert.name}</p>
                                  <p className="text-[8px] font-bold text-slate-400 uppercase">{cert.provider}</p>
                               </div>
                             </div>
                             <button onClick={() => setCertifications(certifications.filter((_, i) => i !== idx))} className="text-rose-500 text-xs">
                                <i className="fa-solid fa-trash"></i>
                             </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex space-x-3 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <button type="button" onClick={() => setSignupStep(3)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest">Back</button>
                  <button type="button" onClick={nextStep} className="flex-[2] py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Next: Skills</button>
                </div>
              </div>
            )}

            {signupStep === 5 && (
              <div className="space-y-4 animate-in slide-in-from-right-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Interests</label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar no-scrollbar">
                  {SKILLS.map(skill => (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => toggleInterest(skill.id)}
                      className={`p-3 rounded-lg border-2 text-left transition-all flex items-center space-x-3 ${
                        selectedInterests.includes(skill.id)
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30'
                          : 'border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      <i className={`fa-solid ${skill.icon} text-xs ${selectedInterests.includes(skill.id) ? 'text-indigo-600' : 'text-slate-400'}`}></i>
                      <span className="text-xs font-bold dark:text-white">{skill.name}</span>
                    </button>
                  ))}
                </div>
                <div className="flex space-x-3 mt-6">
                  <button type="button" onClick={() => setSignupStep(4)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-black text-xs uppercase tracking-widest">Back</button>
                  <button onClick={handleSignup} type="button" disabled={selectedInterests.length === 0} className="flex-[2] py-4 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 disabled:opacity-50">Create Account</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
