
import React, { useState, useEffect } from 'react';
import { AppState, SkillLevel, AssessmentResult } from '../types';
import { SKILLS } from '../constants';

interface FreelancingProps {
  state: AppState;
}

interface OppConfig {
  platforms: { name: string; url: string; badge: string }[];
  nicheOpportunities: { title: string; icon: string; demand: 'High' | 'Medium' | 'Low'; value: string }[];
  strategicAdvice: string;
  hourlyRate: string;
  nextMilestone: string;
}

const Freelancing: React.FC<FreelancingProps> = ({ state }) => {
  const assessments = Object.values(state.assessments) as AssessmentResult[];
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);

  useEffect(() => {
    if (assessments.length > 0 && !activeSkillName) {
      setActiveSkillName(assessments[0].skillName);
    }
  }, [assessments, activeSkillName]);

  if (assessments.length === 0) {
    return (
      <div className="text-center py-32 glass rounded-[3rem] border-2 border-dashed border-indigo-500/20 max-w-4xl mx-auto shadow-2xl">
        <i className="fa-solid fa-briefcase text-8xl text-indigo-100 dark:text-indigo-900/30 mb-8 block animate-bounce"></i>
        <h2 className="text-4xl font-black dark:text-white tracking-tighter">Marketplace Locked</h2>
        <p className="text-xl font-bold text-slate-500 dark:text-slate-400 mt-4 max-w-lg mx-auto leading-relaxed">
          Unlock your freelancing potential. Complete at least one skill assessment to receive personalized market opportunities.
        </p>
      </div>
    );
  }

  const currentAssessment = assessments.find(a => a.skillName === activeSkillName) || assessments[0];
  
  const getSkillConfig = (skillName: string, level: SkillLevel): OppConfig => {
    const s = skillName.toLowerCase();
    const isWeb = s.includes('web');
    const isApp = s.includes('app');
    const isDesign = s.includes('design') || s.includes('ui');
    const isData = s.includes('data');
    const isWriting = s.includes('writing') || s.includes('content');
    const isMarketing = s.includes('marketing');
    const isVideo = s.includes('video');
    const isAI = s.includes('ai') || s.includes('prompt');

    // Platforms based on Level
    const getPlatforms = (lvl: SkillLevel) => {
      if (lvl === 'Advanced') return [
        { name: 'Toptal', url: 'https://toptal.com', badge: 'Elite Only' },
        { name: 'Braintrust', url: 'https://usebraintrust.com', badge: 'User Owned' },
        { name: 'Upwork Expert', url: 'https://upwork.com', badge: 'Vetted' }
      ];
      if (lvl === 'Intermediate') return [
        { name: 'Fiverr Pro', url: 'https://fiverr.com', badge: 'Growing' },
        { name: 'Contra', url: 'https://contra.com', badge: 'No Fee' },
        { name: '99Designs', url: 'https://99designs.com', badge: 'Contests' }
      ];
      return [
        { name: 'Internshala', url: 'https://internshala.com', badge: 'Student' },
        { name: 'AngelList', url: 'https://wellfound.com', badge: 'Startups' },
        { name: 'Local Outreach', url: '#', badge: 'Direct' }
      ];
    };

    // Specific Gigs based on Skill + Level
    const getGigs = (lvl: SkillLevel) => {
      if (isWeb) {
        if (lvl === 'Advanced') return [
          { title: 'SaaS MVP Architect', icon: 'fa-server', demand: 'High', value: '$3k+' },
          { title: 'Full Stack Retainer', icon: 'fa-layer-group', demand: 'High', value: '$100/hr' }
        ];
        if (lvl === 'Intermediate') return [
          { title: 'E-commerce Setup', icon: 'fa-cart-shopping', demand: 'Medium', value: '$800+' },
          { title: 'API Integrations', icon: 'fa-plug', demand: 'High', value: '$500+' }
        ];
        return [
          { title: 'Portfolio Site', icon: 'fa-user', demand: 'High', value: '$150+' },
          { title: 'HTML/CSS Fixes', icon: 'fa-wrench', demand: 'Medium', value: '$30+' }
        ];
      }
      if (isDesign) {
        if (lvl === 'Advanced') return [
          { title: 'Design System Lead', icon: 'fa-gem', demand: 'High', value: '$5k+' },
          { title: 'UX Research Audit', icon: 'fa-microscope', demand: 'Medium', value: '$2k+' }
        ];
        if (lvl === 'Intermediate') return [
          { title: 'Mobile App UI', icon: 'fa-mobile', demand: 'High', value: '$1k+' },
          { title: 'Landing Page UX', icon: 'fa-laptop', demand: 'Medium', value: '$400+' }
        ];
        return [
          { title: 'Social Media Kit', icon: 'fa-hashtag', demand: 'High', value: '$80+' },
          { title: 'Logo Design', icon: 'fa-pen-nib', demand: 'High', value: '$50+' }
        ];
      }
      if (isWriting) {
        if (lvl === 'Advanced') return [
          { title: 'Whitepaper Writing', icon: 'fa-file-contract', demand: 'Medium', value: '$1.5k+' },
          { title: 'Ghostwriting (C-Suite)', icon: 'fa-user-secret', demand: 'Low', value: '$200/hr' }
        ];
        if (lvl === 'Intermediate') return [
          { title: 'SEO Blog Series', icon: 'fa-magnifying-glass', demand: 'High', value: '$100/post' },
          { title: 'Technical Case Study', icon: 'fa-book-open', demand: 'Medium', value: '$300+' }
        ];
        return [
          { title: 'Product Descriptions', icon: 'fa-tag', demand: 'High', value: '$10/desc' },
          { title: 'Social Captions', icon: 'fa-comments', demand: 'High', value: '$25/set' }
        ];
      }
      // Default Gigs
      return [
        { title: `${skillName} Consultant`, icon: 'fa-user-tie', demand: 'Medium', value: '$50/hr' },
        { title: `General ${skillName} Gig`, icon: 'fa-briefcase', demand: 'High', value: '$100+' }
      ] as any;
    };

    const platforms = getPlatforms(level);
    const nicheOpportunities = getGigs(level);

    let advice = `Focus on your ${skillName} portfolio.`;
    if (level === 'Advanced') advice = `Stop bidding. Start consulting. Your ${skillName} mastery allows you to charge for business outcomes. Build a personal brand on LinkedIn to attract high-ticket clients.`;
    else if (level === 'Intermediate') advice = `You have the core ${skillName} skills. Now you need "Proof of Delivery". Target small agency partners who need reliable overflow support for their projects.`;
    else advice = `You're in the skill-stacking phase for ${skillName}. Don't worry about the money yet; focus on 5 "micro-projects" that you can show to potential startup employers or local businesses.`;

    return {
      platforms,
      nicheOpportunities,
      strategicAdvice: advice,
      hourlyRate: level === 'Advanced' ? '$70 - $150+' : level === 'Intermediate' ? '$30 - $60' : '$10 - $20',
      nextMilestone: level === 'Advanced' ? 'Keynote Speaking' : level === 'Intermediate' ? 'Top Rated Status' : 'First 5 Reviews'
    };
  };

  const oppConfig = getSkillConfig(currentAssessment.skillName, currentAssessment.skillLevel);
  const trustIndex = Math.min(100, (state.user?.githubProjects || 0) * 5 + (state.user?.certifications.length || 0) * 10 + (state.user?.leetcodeSolved || 0) / 10);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-12">
      {/* Skill Tabs */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-6 no-scrollbar">
        {assessments.map(res => (
          <button
            key={res.skillName}
            onClick={() => setActiveSkillName(res.skillName)}
            className={`flex-shrink-0 px-6 py-3 rounded-2xl font-black transition-all uppercase tracking-widest text-[10px] border-2 ${
              activeSkillName === res.skillName
                ? 'bg-indigo-600 text-white border-transparent shadow-xl'
                : 'glass text-slate-500 border-white/20 hover:border-indigo-500/50'
            }`}
          >
            {res.skillName} ({res.skillLevel})
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white border-2 border-white/5 shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <i className="fa-solid fa-chart-line mr-2"></i>
              {currentAssessment.skillLevel} Level Market Analysis
            </div>
            <h2 className="text-5xl font-black mb-6 tracking-tighter leading-none">
              {activeSkillName} <br /> <span className="text-indigo-500">Market Potential</span>
            </h2>
            <div className="flex items-center space-x-6 mb-8">
               <div className="text-center">
                  <div className="text-3xl font-black text-white">{Math.round(currentAssessment.finalScore)}%</div>
                  <div className="text-[10px] uppercase font-black text-slate-500">Skill Score</div>
               </div>
               <div className="h-10 w-px bg-white/10"></div>
               <div className="text-center">
                  <div className="text-3xl font-black text-indigo-400">{oppConfig.hourlyRate}</div>
                  <div className="text-[10px] uppercase font-black text-slate-500">Target Hourly</div>
               </div>
            </div>
            <div className="flex flex-wrap gap-4">
              {oppConfig.platforms.map(p => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex items-center px-5 py-3 bg-white/5 border border-white/10 rounded-2xl transition-all hover:bg-indigo-600 hover:border-indigo-600 shadow-lg">
                  <div className="mr-3">
                    <p className="text-xs font-black leading-none">{p.name}</p>
                    <p className="text-[8px] uppercase font-black text-slate-500 group-hover:text-indigo-200">{p.badge}</p>
                  </div>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-40 group-hover:opacity-100"></i>
                </a>
              ))}
            </div>
          </div>
          
          <div className="relative">
             <div className="p-8 bg-indigo-600 rounded-[2.5rem] shadow-2xl shadow-indigo-600/30 relative z-10">
                <h3 className="font-black text-xl mb-4 flex items-center">
                  <i className="fa-solid fa-wand-magic-sparkles mr-3"></i>
                  Tailored Advice
                </h3>
                <p className="text-indigo-100 font-bold leading-relaxed text-lg italic">
                  "{oppConfig.strategicAdvice}"
                </p>
                <div className="mt-8 pt-8 border-t border-indigo-500/50 flex items-center justify-between">
                  <div className="text-left">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Portfolio Strength</div>
                    <div className="text-xl font-black text-emerald-300">{trustIndex}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Roadmap Goal</div>
                    <div className="text-xl font-black text-white">{oppConfig.nextMilestone}</div>
                  </div>
                </div>
             </div>
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Niche Opportunities */}
        <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black dark:text-white tracking-tight flex items-center">
              <i className="fa-solid fa-briefcase mr-4 text-indigo-600"></i>
              Target Gigs for {activeSkillName}
            </h3>
            <span className="text-[10px] font-black uppercase text-slate-400 bg-slate-50 dark:bg-slate-900 px-3 py-1 rounded-lg">Skill-Matched</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {oppConfig.nicheOpportunities.map((opp, i) => (
              <div key={i} className="group p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border-2 border-transparent hover:border-indigo-500 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-md text-indigo-600 group-hover:scale-110 transition-transform">
                    <i className={`fa-solid ${opp.icon} text-lg`}></i>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-indigo-600">{opp.value}</div>
                    <div className="text-[8px] font-black uppercase text-slate-400">Est. Value</div>
                  </div>
                </div>
                <h4 className="font-black dark:text-white text-xl mb-2 group-hover:text-indigo-600 transition-colors">{opp.title}</h4>
                <div className="flex items-center space-x-2">
                   <div className={`w-2 h-2 rounded-full ${opp.demand === 'High' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                   <span className="text-[10px] font-black uppercase text-slate-400">{opp.demand} Demand</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
            <h4 className="font-black text-lg dark:text-white mb-6 tracking-tight">Market Credibility</h4>
            <div className="space-y-4">
              {[
                { label: 'Technical Score', val: `${Math.round(currentAssessment.finalScore)}%`, status: true },
                { label: 'Portfolio Items', val: state.user?.githubProjects || 0, status: (state.user?.githubProjects || 0) > 0 },
                { label: 'Certifications', val: state.user?.certifications.length || 0, status: (state.user?.certifications.length || 0) > 0 },
                { label: 'Market Tier', val: currentAssessment.skillLevel, status: true }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-black uppercase text-slate-500">{item.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-black dark:text-white">{item.val}</span>
                    {item.status ? <i className="fa-solid fa-check-circle text-emerald-500 text-[10px]"></i> : <i className="fa-solid fa-circle-plus text-indigo-400 text-[10px]"></i>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
               <button onClick={() => window.location.hash = '#assessment'} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:scale-105 transition-all">
                  Retake Assessment
               </button>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
             <div className="relative z-10">
               <h4 className="font-black text-lg mb-2">Proposal Generator</h4>
               <p className="text-xs font-bold text-indigo-100 mb-6 leading-relaxed opacity-80">
                 Craft a winning proposal for your next {activeSkillName} project using Gemini AI.
               </p>
               <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl group-hover:bg-indigo-50 transition-colors">
                  Create Proposal
               </button>
             </div>
             <i className="fa-solid fa-wand-sparkles absolute -right-4 -bottom-4 text-8xl text-white/10 rotate-12 group-hover:scale-110 transition-transform"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Freelancing;
