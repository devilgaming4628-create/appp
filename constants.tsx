
import { Skill, MCQQuestion } from './types';

export const SKILLS: Skill[] = [
  { id: 'web-dev', name: 'Web Development', icon: 'fa-code', description: 'HTML, CSS, JS, React, Node.js' },
  { id: 'app-dev', name: 'App Development', icon: 'fa-mobile-screen', description: 'Flutter, React Native, Swift' },
  { id: 'ui-ux', name: 'UI/UX Design', icon: 'fa-pen-nib', description: 'Figma, Adobe XD, User Research' },
  { id: 'data-analysis', name: 'Data Analysis', icon: 'fa-chart-pie', description: 'Python, SQL, Tableau' },
  { id: 'content-writing', name: 'Content Writing', icon: 'fa-file-lines', description: 'SEO, Blogging, Copywriting' },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: 'fa-bullhorn', description: 'SMM, SEM, Google Ads' },
  { id: 'video-editing', name: 'Video Editing', icon: 'fa-film', description: 'Premiere Pro, After Effects' },
  { id: 'ai-prompting', name: 'AI / Prompt Engineering', icon: 'fa-robot', description: 'GPT-4, Stable Diffusion' }
];

export const MCQ_DATA: Record<string, MCQQuestion[]> = {
  'web-dev': [
    { id: 1, text: "Which HTTP status code represents 'Conflict'?", options: ["200", "404", "409", "500"], correctAnswer: 2 },
    { id: 2, text: "What is the primary purpose of a 'key' prop in React?", options: ["Identify DOM elements", "Differentiate list items for reconciliation", "Speed up styling", "Trigger re-renders"], correctAnswer: 1 },
    { id: 3, text: "In CSS, what does 'flex-shrink: 0' do?", options: ["Allows the item to shrink", "Prevents the item from shrinking", "Sets item width to 0", "Hides the item"], correctAnswer: 1 },
    { id: 4, text: "What is the O(n) complexity of searching in a Hash Map?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correctAnswer: 0 },
    { id: 5, text: "Which header is used for CSRF protection?", options: ["Authorization", "X-XSRF-TOKEN", "Content-Type", "User-Agent"], correctAnswer: 1 },
    { id: 6, text: "What does the 'useCallback' hook return in React?", options: ["A stateful value", "A memoized version of the callback", "A ref object", "A DOM node"], correctAnswer: 1 },
    { id: 7, text: "Which CSS property is used to create a grid container?", options: ["display: flex", "display: grid", "layout: grid", "grid-template: container"], correctAnswer: 1 },
    { id: 8, text: "What is the purpose of 'Docker' in web development?", options: ["Writing CSS", "Containerization of applications", "Database management", "Frontend testing"], correctAnswer: 1 },
    { id: 9, text: "In Node.js, what is the 'Event Loop' responsible for?", options: ["Handling file system only", "Managing non-blocking I/O operations", "Parsing HTML", "Direct CPU management"], correctAnswer: 1 },
    { id: 10, text: "What does SQL stand for?", options: ["Simple Query Language", "Structured Query Language", "Sequential Query List", "Standard Question Language"], correctAnswer: 1 }
  ],
  'ui-ux': [
    { id: 1, text: "What does 'Affordance' refer to in design?", options: ["How much it costs", "The physical properties of an object that suggest how to use it", "The color palette", "The loading speed"], correctAnswer: 1 },
    { id: 2, text: "Which of these is NOT a Jakob Nielsen usability heuristic?", options: ["Visibility of system status", "Consistency and standards", "Aesthetic and minimalist design", "Maximum color contrast"], correctAnswer: 3 },
    { id: 3, text: "What is the Gestalt principle of Proximity?", options: ["Similar items are grouped", "Items close together are perceived as a group", "Continuous lines are easier to follow", "Symmetrical items are balanced"], correctAnswer: 1 },
    { id: 4, text: "What is a 'Wireframe' primarily used for?", options: ["Final visual design", "Layout structure and content placement", "Testing animations", "Client billing"], correctAnswer: 1 },
    { id: 5, text: "In UX, what is a 'User Persona'?", options: ["A list of features", "A fictional representation of a user segment", "A high-fidelity prototype", "A competitor analysis"], correctAnswer: 1 },
    { id: 6, text: "What is the 'Golden Ratio' in UI design?", options: ["1:1", "1.618", "2.5", "1:3"], correctAnswer: 1 },
    { id: 7, text: "Which tool is most commonly used for collaborative UI design today?", options: ["Photoshop", "Figma", "Microsoft Word", "PowerPoint"], correctAnswer: 1 },
    { id: 8, text: "What is 'Information Architecture'?", options: ["Writing code", "Organizing and labeling content for findability", "Setting up servers", "Graphic design"], correctAnswer: 1 },
    { id: 9, text: "What does 'A/B Testing' involve?", options: ["Testing two versions to see which performs better", "Checking for bugs", "Writing a bio", "Choosing colors"], correctAnswer: 0 },
    { id: 10, text: "Which color model is primarily used for digital screens?", options: ["CMYK", "RGB", "Pantone", "RYB"], correctAnswer: 1 }
  ],
  'data-analysis': [
    { id: 1, text: "What is a 'P-value' in statistics?", options: ["Probability of observing the data given null hypothesis", "The average value", "The maximum value", "A programming language"], correctAnswer: 0 },
    { id: 2, text: "Which Python library is best for data manipulation?", options: ["TensorFlow", "Pandas", "Pygame", "Flask"], correctAnswer: 1 },
    { id: 3, text: "What is an 'Outlier'?", options: ["The average", "A data point significantly different from others", "A missing value", "A category label"], correctAnswer: 1 },
    { id: 4, text: "Which SQL command is used to combine rows from multiple tables?", options: ["SELECT", "JOIN", "UNION", "MERGE"], correctAnswer: 1 },
    { id: 5, text: "What is the difference between supervised and unsupervised learning?", options: ["Labeled vs Unlabeled data", "Fast vs Slow", "Big vs Small data", "Python vs R"], correctAnswer: 0 }
  ],
  'app-dev': [
    { id: 1, text: "Which language is used for native Android development?", options: ["Swift", "Kotlin", "C#", "PHP"], correctAnswer: 1 },
    { id: 2, text: "What is 'React Native'?", options: ["A database", "A framework for building cross-platform apps", "A cloud server", "A styling language"], correctAnswer: 1 },
    { id: 3, text: "In mobile dev, what does 'State Management' handle?", options: ["The UI lifecycle and data flow", "The internet speed", "The battery life", "The screen brightness"], correctAnswer: 0 },
    { id: 4, text: "What is 'Flutter'?", options: ["A programming language", "A UI toolkit by Google", "A web browser", "A game engine"], correctAnswer: 1 },
    { id: 5, text: "What is the purpose of the 'Mainfest' file in Android?", options: ["Store user photos", "Define app permissions and components", "Write CSS", "Manage API keys"], correctAnswer: 1 }
  ],
  'content-writing': [
    { id: 1, text: "What does 'SEO' stand for in writing?", options: ["Social Entry Optimization", "Search Engine Optimization", "Systemic Entry Output", "Search Engine Order"], correctAnswer: 1 },
    { id: 2, text: "What is a 'Call to Action' (CTA)?", options: ["A phone call", "A prompt telling the reader what to do next", "A legal disclaimer", "A chapter title"], correctAnswer: 1 },
    { id: 3, text: "What is 'Copywriting' primarily used for?", options: ["Journalism", "Persuasion and sales", "Academic research", "Creative fiction"], correctAnswer: 1 },
    { id: 4, text: "Which of these is a common tone for B2B content?", options: ["Silly", "Professional and authoritative", "Slang-heavy", "Aggressive"], correctAnswer: 1 },
    { id: 5, text: "What is 'White Space' in layout design for writers?", options: ["Unused space that improves readability", "Missing text", "Error message", "Background image"], correctAnswer: 0 }
  ]
};

export const DEFAULT_QUESTIONS: MCQQuestion[] = [
  { id: 1, text: "Generic Question: What is SkillBridge?", options: ["A learning platform", "A video game", "A grocery app", "A social network"], correctAnswer: 0 },
  { id: 2, text: "Generic Question: Why choose freelancing?", options: ["Flexibility", "Stability", "Free lunch", "No work"], correctAnswer: 0 },
  { id: 3, text: "Generic Question: What is a deadline?", options: ["A life goal", "The date by which work must be finished", "A starting line", "A break time"], correctAnswer: 1 },
  { id: 4, text: "Generic Question: How should you handle client feedback?", options: ["Ignore it", "Listen and iterate professionally", "Get angry", "Charge extra immediately"], correctAnswer: 1 },
  { id: 5, text: "Generic Question: What is a portfolio?", options: ["A wallet", "A collection of your best work", "A lunch box", "A bus pass"], correctAnswer: 1 }
];
