export type LearningStyle = 'Visual' | 'Auditory' | 'Reading' | 'Kinesthetic';

export type RiskLevel = 'Low' | 'Medium' | 'High Risk';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  year: string;
  branch: string;
  avatar: string;
  gpa: number;
  targetGpa: number;
  learningStyle: LearningStyle;
  learningStyleScores: {
    visual: number;
    auditory: number;
    reading: number;
    kinesthetic: number;
  };
  stressLevel: number; // 1 - 10
  riskLevel: RiskLevel;
  riskScore: number; // 0 - 100%
  completedAssignments: number;
  totalAssignments: number;
  attendancePercent: number;
}

export interface AcademicSubject {
  id: string;
  code: string;
  name: string;
  credits: number;
  currentGrade: string;
  scorePercent: number;
  attendancePercent: number;
  riskLevel: RiskLevel;
  weakTopics: string[];
  strongTopics: string[];
  aiRecommendation: string;
}

export interface StudyResource {
  id: string;
  title: string;
  subject: string;
  type: 'Video' | 'Textbook' | 'Practice' | 'Diagram';
  learningStyle: LearningStyle;
  duration: string;
  url: string;
  completed: boolean;
}

export interface StudyScheduleItem {
  id: string;
  day: string;
  time: string;
  subject: string;
  topic: string;
  activity: string;
  learningStyle: LearningStyle;
  completed: boolean;
  rescheduled?: boolean;
}

export interface WellnessLog {
  id: string;
  date: string;
  moodScore: number; // 1-10
  stressScore: number; // 1-10
  stressors: string[];
  note: string;
  aiInsight: string;
}

export interface SkillGap {
  id: string;
  skill: string;
  category: string;
  studentProficiency: number; // 0-100
  marketDemand: number; // 0-100
  gapPercent: number;
  recommendedCourse: string;
  courseDuration: string;
  hiringCompaniesCount: number;
}

export interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  topic: string;
  meetingTime: string;
  membersCount: number;
  maxMembers: number;
  compatibilityScore: number;
  hostName: string;
  hostGpa: number;
  learningStyle: LearningStyle;
  isJoined: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  year: string;
  branch: string;
  gpa: number;
  avatar: string;
  topSkills: string[];
  compatibilityScore: number;
  bio: string;
  availableSlot: string;
  status: 'Available' | 'Busy';
}

export interface AlumniStory {
  id: string;
  name: string;
  gradYear: string;
  company: string;
  role: string;
  packageBoost: string;
  quote: string;
  avatar: string;
}

export interface PrototypeStep {
  stepIndex: number;
  dayLabel: string;
  title: string;
  subtitle: string;
  storyDescription: string;
  actionsDone: string[];
  keyMetricsChanged: {
    gpa: string;
    stress: string;
    risk: string;
    skills: string;
  };
  highlightTab: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  provider?: string;
}
