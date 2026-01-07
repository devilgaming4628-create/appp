
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  college: string;
  education: string;
  certifications: Certification[];
  experience: string;
  freelancingExperience: string;
  freelancingPlatforms: string[];
  clientsContacted: number;
  clientsCompleted: number;
  githubUrl: string;
  githubProjects: number;
  leetcodeUrl: string;
  leetcodeSolved: number;
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
  year: string;
  fileRef?: string; // Stores the file name or a base64 string
}

export interface AssessmentResult {
  skillName: string;
  mcqScore: number;
  projectScore?: number;
  projectContent?: string;
  finalScore: number;
  skillLevel: SkillLevel;
  timestamp: number;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface MCQQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  type: 'Topic' | 'Resource' | 'Task' | 'Project';
  status: 'pending' | 'completed';
  url?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface AppState {
  user: UserProfile | null;
  selectedInterests: string[];
  careerGoal: string;
  assessments: Record<string, AssessmentResult>;
  completedTasks: Record<string, string[]>; // skillId: taskId[]
  darkMode: boolean;
  onboarded: boolean;
  isLoggedIn: boolean;
}
