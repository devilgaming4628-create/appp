
import React, { useState } from 'react';
import { AppState, UserProfile } from '../types';

interface ProfileProps {
  state: AppState;
  updateUser: (user: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ state, updateUser }) => {
  const [profile, setProfile] = useState<UserProfile>(state.user!);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateUser(profile);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
      <div className="glass rounded-2xl p-8 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center gap-8 shadow-xl">
        <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-indigo-500/10 shadow-lg">
          <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-black dark:text-white mb-2 tracking-tight">{profile.name}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold mb-4">{profile.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-sm shadow-indigo-600/20">{state.careerGoal}</span>
            {state.selectedInterests.map(interest => (
              <span key={interest} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-black rounded-lg uppercase tracking-widest">{interest.replace('-', ' ')}</span>
            ))}
          </div>
        </div>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${isEditing ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'}`}
        >
          {isEditing ? 'Save Manifest' : 'Update Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 space-y-8 shadow-lg">
          <h3 className="font-black text-lg dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4 tracking-tight flex items-center">
            <i className="fa-solid fa-graduation-cap mr-3 text-indigo-600"></i>
            Academic Record
          </h3>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">College / University</label>
              {isEditing ? (
                <input name="college" value={profile.college} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-indigo-500 font-bold" />
              ) : (
                <p className="font-black text-lg dark:text-white tracking-tight">{profile.college || 'Unspecified'}</p>
              )}
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Education Details</label>
              {isEditing ? (
                <input name="education" value={profile.education} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm dark:text-white outline-none focus:border-indigo-500 font-bold" />
              ) : (
                <p className="font-black text-lg dark:text-white tracking-tight">{profile.education || 'Unspecified'}</p>
              )}
            </div>
          </div>
        </div>

        <div className="glass rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-800 space-y-8 shadow-lg">
          <h3 className="font-black text-lg dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4 tracking-tight flex items-center">
            <i className="fa-solid fa-link mr-3 text-amber-500"></i>
            Professional Hubs
          </h3>
          <div className="space-y-6">
            <div className="flex items-center space-x-5">
              <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg">
                <i className="fa-brands fa-github"></i>
              </div>
              <div className="flex-1 min-w-0">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">GitHub Manifest</label>
                {isEditing ? (
                  <input name="githubUrl" value={profile.githubUrl} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs dark:text-white font-bold" />
                ) : (
                  <a href={profile.githubUrl} target="_blank" className="text-sm font-black text-indigo-600 dark:text-indigo-400 truncate block hover:underline">{profile.githubUrl || 'Connect GitHub'}</a>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-5">
              <div className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg">
                <i className="fa-solid fa-code"></i>
              </div>
              <div className="flex-1 min-w-0">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">LeetCode Profile</label>
                {isEditing ? (
                  <input name="leetcodeUrl" value={profile.leetcodeUrl} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs dark:text-white font-bold" />
                ) : (
                  <a href={profile.leetcodeUrl} target="_blank" className="text-sm font-black text-amber-600 truncate block hover:underline">{profile.leetcodeUrl || 'Connect LeetCode'}</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
