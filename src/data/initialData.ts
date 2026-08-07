import {
  StudentProfile,
  AcademicSubject,
  StudyResource,
  StudyScheduleItem,
  WellnessLog,
  SkillGap,
  StudyGroup,
  Mentor,
  AlumniStory,
  PrototypeStep
} from '../types';

export const initialStudent: StudentProfile = {
  id: 'student-001',
  name: 'Arjun Kumar',
  email: 'arjun.k@institute.edu.in',
  college: 'National Institute of Engineering & Tech (AICTE)',
  year: '2nd Year (Semester 4)',
  branch: 'Computer Science & Engineering',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  gpa: 6.8,
  targetGpa: 8.5,
  learningStyle: 'Visual',
  learningStyleScores: {
    visual: 45,
    kinesthetic: 30,
    auditory: 15,
    reading: 10
  },
  stressLevel: 7,
  riskLevel: 'Medium',
  riskScore: 68,
  completedAssignments: 14,
  totalAssignments: 20,
  attendancePercent: 78
};

export const initialSubjects: AcademicSubject[] = [
  {
    id: 'sub-dsa',
    code: 'CS401',
    name: 'Data Structures & Algorithms',
    credits: 4,
    currentGrade: 'C+',
    scorePercent: 62,
    attendancePercent: 74,
    riskLevel: 'High Risk',
    weakTopics: ['Linked List Cycles', 'Graph Traversal (BFS/DFS)', 'Dynamic Programming'],
    strongTopics: ['Arrays & Strings', 'Basic Recursion'],
    aiRecommendation: 'At risk of grade drop in 6 weeks. Recommended: 3 visual flowchart exercises & Friday study group.'
  },
  {
    id: 'sub-math',
    code: 'MA402',
    name: 'Engineering Mathematics IV (Calculus)',
    credits: 4,
    currentGrade: 'B',
    scorePercent: 71,
    attendancePercent: 82,
    riskLevel: 'Medium',
    weakTopics: ['Multivariable Integration', 'Fourier Series'],
    strongTopics: ['Differential Equations', 'Matrix Operations'],
    aiRecommendation: 'Stable performance. Review LIATE rule for integration by parts before Midterms.'
  },
  {
    id: 'sub-os',
    code: 'CS403',
    name: 'Operating Systems',
    credits: 3,
    currentGrade: 'B+',
    scorePercent: 78,
    attendancePercent: 88,
    riskLevel: 'Low',
    weakTopics: ['Page Replacement Algorithms'],
    strongTopics: ['Process Scheduling', 'Deadlock Detection'],
    aiRecommendation: 'Good standing. Practice memory paging diagram simulations.'
  },
  {
    id: 'sub-dbms',
    code: 'CS404',
    name: 'Database Management Systems',
    credits: 3,
    currentGrade: 'A-',
    scorePercent: 84,
    attendancePercent: 91,
    riskLevel: 'Low',
    weakTopics: ['B+ Tree Indexing'],
    strongTopics: ['SQL Joins', 'Normalization (3NF/BCNF)'],
    aiRecommendation: 'High mastery. Eligible to act as a peer tutor for 3NF Normalization!'
  }
];

export const initialResources: StudyResource[] = [
  {
    id: 'res-1',
    title: 'Visual Flowcharts: Reversing Singly & Doubly Linked Lists',
    subject: 'Data Structures & Algorithms',
    type: 'Diagram',
    learningStyle: 'Visual',
    duration: '12 mins',
    url: '#',
    completed: false
  },
  {
    id: 'res-2',
    title: 'Step-by-Step Integration by Substitution & LIATE Rule Guide',
    subject: 'Engineering Mathematics IV',
    type: 'Video',
    learningStyle: 'Visual',
    duration: '18 mins',
    url: '#',
    completed: true
  },
  {
    id: 'res-3',
    title: 'Interactive Memory Paging Simulator & Page Fault Analyzer',
    subject: 'Operating Systems',
    type: 'Practice',
    learningStyle: 'Kinesthetic',
    duration: '25 mins',
    url: '#',
    completed: false
  },
  {
    id: 'res-4',
    title: 'AICTE Syllabus Practice Set: B+ Trees & Query Optimization',
    subject: 'Database Management Systems',
    type: 'Practice',
    learningStyle: 'Reading',
    duration: '30 mins',
    url: '#',
    completed: false
  }
];

export const initialSchedule: StudyScheduleItem[] = [
  {
    id: 'sch-1',
    day: 'Monday',
    time: '05:00 PM - 06:00 PM',
    subject: 'Data Structures',
    topic: 'Linked List Cycle Detection (Floyd Algorithm)',
    activity: 'Visual Diagram & Code Trace',
    learningStyle: 'Visual',
    completed: true
  },
  {
    id: 'sch-2',
    day: 'Tuesday',
    time: '06:00 PM - 07:00 PM',
    subject: 'Calculus',
    topic: 'Double Integrals in Polar Coordinates',
    activity: 'Practice 5 Problems',
    learningStyle: 'Visual',
    completed: false
  },
  {
    id: 'sch-3',
    day: 'Wednesday',
    time: '05:30 PM - 06:30 PM',
    subject: 'Operating Systems',
    topic: 'LRU Page Replacement',
    activity: 'Interactive Simulation',
    learningStyle: 'Kinesthetic',
    completed: false
  },
  {
    id: 'sch-4',
    day: 'Thursday',
    time: '04:00 PM - 05:00 PM',
    subject: 'Career Readiness',
    topic: 'System Design Fundamentals (GCP/AWS)',
    activity: 'Micro-credential Module 1',
    learningStyle: 'Visual',
    completed: false
  },
  {
    id: 'sch-5',
    day: 'Friday',
    time: '06:00 PM - 07:30 PM',
    subject: 'Peer Study Group',
    topic: 'DSA Mock Interviews & Recursion Trees',
    activity: 'Group Discussion with Priya (9.2 GPA)',
    learningStyle: 'Auditory',
    completed: false
  }
];

export const initialWellnessLogs: WellnessLog[] = [
  {
    id: 'w-1',
    date: 'Yesterday',
    moodScore: 6,
    stressScore: 7,
    stressors: ['Midterm Exams', 'Assignment Backlog'],
    note: 'Struggled to focus on DSA recursion assignment after 10 PM. Felt overwhelmed.',
    aiInsight: 'Correlated: Late-night study sessions (>11 PM) increase stress levels by 35% before exam weeks.'
  },
  {
    id: 'w-2',
    date: '3 Days Ago',
    moodScore: 8,
    stressScore: 4,
    stressors: ['Normal Workload'],
    note: 'Completed Calculus problem set early. Attended study group with Priya.',
    aiInsight: 'Positive impact: Group study sessions reduced reported anxiety by 40%.'
  }
];

export const initialSkillGaps: SkillGap[] = [
  {
    id: 'sg-1',
    skill: 'Python & Data Structures',
    category: 'Core Computer Science',
    studentProficiency: 85,
    marketDemand: 92,
    gapPercent: 7,
    recommendedCourse: 'Advanced Algorithmic Problem Solving',
    courseDuration: '6 Hours',
    hiringCompaniesCount: 142
  },
  {
    id: 'sg-2',
    skill: 'System Design & Distributed Systems',
    category: 'Backend & Cloud',
    studentProficiency: 45,
    marketDemand: 88,
    gapPercent: 43,
    recommendedCourse: 'GCP/AWS System Design Micro-Credential',
    courseDuration: '8 Hours',
    hiringCompaniesCount: 185
  },
  {
    id: 'sg-3',
    skill: 'SQL & Query Optimization',
    category: 'Database Engineering',
    studentProficiency: 72,
    marketDemand: 78,
    gapPercent: 6,
    recommendedCourse: 'Indexing & Transaction Isolation in Postgres',
    courseDuration: '4 Hours',
    hiringCompaniesCount: 96
  },
  {
    id: 'sg-4',
    skill: 'Cloud Services (AWS / Google Cloud)',
    category: 'DevOps & Deployment',
    studentProficiency: 40,
    marketDemand: 85,
    gapPercent: 45,
    recommendedCourse: 'Google Associate Cloud Engineer Essentials',
    courseDuration: '10 Hours',
    hiringCompaniesCount: 210
  }
];

export const initialStudyGroups: StudyGroup[] = [
  {
    id: 'grp-1',
    name: 'DSA Mastery & Flowchart Practice',
    subject: 'Data Structures & Algorithms',
    topic: 'Linked Lists, Trees & Recursion',
    meetingTime: 'Friday at 6:00 PM IST',
    membersCount: 3,
    maxMembers: 4,
    compatibilityScore: 94,
    hostName: 'Priya Patel',
    hostGpa: 9.2,
    learningStyle: 'Visual',
    isJoined: true
  },
  {
    id: 'grp-2',
    name: 'Calculus Integrals Problem Squad',
    subject: 'Engineering Mathematics IV',
    topic: 'Multivariable Double Integrals',
    meetingTime: 'Saturday at 11:00 AM IST',
    membersCount: 2,
    maxMembers: 5,
    compatibilityScore: 88,
    hostName: 'Rohan Sharma',
    hostGpa: 8.4,
    learningStyle: 'Visual',
    isJoined: false
  },
  {
    id: 'grp-3',
    name: 'Operating Systems Kernel & Memory',
    subject: 'Operating Systems',
    topic: 'Page Faults & Semaphore Locking',
    meetingTime: 'Sunday at 4:00 PM IST',
    membersCount: 4,
    maxMembers: 5,
    compatibilityScore: 82,
    hostName: 'Kavya Singh',
    hostGpa: 8.8,
    learningStyle: 'Kinesthetic',
    isJoined: false
  }
];

export const initialMentors: Mentor[] = [
  {
    id: 'men-1',
    name: 'Aman Sharma',
    year: '3rd Year',
    branch: 'Computer Science',
    gpa: 9.2,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    topSkills: ['DSA in C++', 'System Design', 'Placement Prep'],
    compatibilityScore: 96,
    bio: 'Secured Tier-1 SDE Internship at Microsoft. Passionate about helping 2nd-year CSE students overcome DSA blocks.',
    availableSlot: 'Tomorrow, 5:00 PM',
    status: 'Available'
  },
  {
    id: 'men-2',
    name: 'Ananya Gupta',
    year: '4th Year',
    branch: 'Information Technology',
    gpa: 9.4,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    topSkills: ['Full Stack Dev', 'Cloud GCP', 'Time Management'],
    compatibilityScore: 91,
    bio: 'Placed at AWS. Focuses on balancing GPA maintenance with practical cloud micro-credentials.',
    availableSlot: 'Saturday, 2:00 PM',
    status: 'Available'
  }
];

export const initialAlumniStories: AlumniStory[] = [
  {
    id: 'alum-1',
    name: 'Rahul Verma',
    gradYear: '2023 Batch',
    company: 'TechCorp India',
    role: 'SDE-1 (Backend)',
    packageBoost: '₹4.5 Lakh Salary Increase',
    quote: 'ASSP identified my System Design gap 4 months before campus placements. Closing that single gap doubled my package offer!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'alum-2',
    name: 'Neha Saxena',
    gradYear: '2024 Batch',
    company: 'FinCloud Labs',
    role: 'Data Engineer',
    packageBoost: 'Placed in First Attempt',
    quote: 'The 6-week early risk alert in DSA saved my 4th semester. My peer study group helped me bounce back from 6.2 to 8.1 GPA.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];

export const prototypeSteps: PrototypeStep[] = [
  {
    stepIndex: 1,
    dayLabel: 'Day 1: Onboarding & VARK Assessment',
    title: 'Learning Style & Stress Baseline Established',
    subtitle: 'Arjun takes 3-minute adaptive VARK assessment',
    storyDescription: 'Arjun registers on ASSP. The platform analyzes his responses using Item Response Theory (IRT) and determines he is 45% Visual / 30% Kinesthetic. Baseline stress recorded at 7/10.',
    actionsDone: [
      'Completed VARK 3-min adaptive assessment',
      'AI created custom visual study path',
      'Initial mood & stress logged (7/10)'
    ],
    keyMetricsChanged: {
      gpa: '6.8 (Baseline)',
      stress: '7/10 (Moderate High)',
      risk: '68% (At-Risk in DSA)',
      skills: 'Python 85%, DSA 62%'
    },
    highlightTab: 'dashboard'
  },
  {
    stepIndex: 2,
    dayLabel: 'Day 7: Early Risk Detection & Study Group Auto-Match',
    title: '6-Week Early Risk Alert Triggered',
    subtitle: 'Ensemble XGBoost model flags DSA at-risk status',
    storyDescription: 'Based on assignment submission delays and 62% quiz score, ASSP predicts an upcoming grade collapse in DSA with 92% precision. It automatically matches Arjun with Priya (9.2 GPA, visual learner).',
    actionsDone: [
      'Received proactive early warning for CS401 (DSA)',
      'Matched with peer study group "DSA Flowcharts" (94% compatibility)',
      'Scheduled Friday 6 PM peer review'
    ],
    keyMetricsChanged: {
      gpa: '6.8 (Predicted Drop avoided)',
      stress: '6/10 (-1 point)',
      risk: '45% (Intervention Active)',
      skills: 'DSA +5% practice'
    },
    highlightTab: 'coaching'
  },
  {
    stepIndex: 3,
    dayLabel: 'Day 14: Adaptive Learning & AI Tutor Guidance',
    title: 'Tailored Visual Content & Practice',
    subtitle: 'AI Tutor breaks down linked lists & multivariable calculus',
    storyDescription: 'Arjun uses the AI Tutor to generate visual recursion diagrams and step-by-step calculus integration rules. He completes 5 visual practice problems recommended by the system.',
    actionsDone: [
      'Engaged with AI Tutor on Linked List Reversal',
      'Completed 5 visual integration practice sets',
      'DSA quiz score improved from 62% → 78%'
    ],
    keyMetricsChanged: {
      gpa: '7.1 (+0.3 Improvement)',
      stress: '5/10 (Reduced)',
      risk: '22% (Low Risk)',
      skills: 'DSA 78% (+16%)'
    },
    highlightTab: 'coaching'
  },
  {
    stepIndex: 4,
    dayLabel: 'Day 30: Real-Time Career & Skill-Job Mapping',
    title: 'Targeted Micro-Credential for Campus Placement',
    subtitle: 'LinkedIn & Naukri live data identifies System Design gap',
    storyDescription: 'ASSP scans 50,000+ job postings hiring from Arjun\'s college. It detects a 43% gap in System Design and recommends a 4-hour GCP Cloud micro-credential.',
    actionsDone: [
      'Ran skill gap analysis against 185 hiring companies',
      'Enrolled in GCP System Design Micro-Course',
      'Connected with senior mentor Aman (3rd Year, placed at Microsoft)'
    ],
    keyMetricsChanged: {
      gpa: '7.4 (+0.6 Total GPA Boost)',
      stress: '4/10 (Controlled)',
      risk: '8% (Safe Zone)',
      skills: 'System Design 45% → 75%'
    },
    highlightTab: 'career'
  },
  {
    stepIndex: 5,
    dayLabel: 'Outcome: Semester Result & Internship Success',
    title: 'GPA Boosted to 7.4 & Internship Secured',
    subtitle: '18% GPA improvement, ₹15K/month stipend offer',
    storyDescription: 'After 30 days of ASSP co-piloting, Arjun improved his GPA from 6.8 to 7.4, reduced stress from 7/10 to 4/10, and secured a summer SDE internship with ₹15,000/month stipend!',
    actionsDone: [
      'Achieved 7.4 GPA in Semester 4',
      'Secured Summer SDE Internship offer',
      'Gave ASSP a 10/10 NPS score ("ASSP saved my semester!")'
    ],
    keyMetricsChanged: {
      gpa: '7.4 Final (+18%)',
      stress: '3/10 (Optimal)',
      risk: '0% (High Performer)',
      skills: 'Job-Ready in Top 15%'
    },
    highlightTab: 'capstone'
  }
];

export const capstoneResearchSummary = {
  problemStatement: {
    title: "Current Higher Education Crisis",
    stats: [
      { label: "College students struggling", value: "60%" },
      { label: "Advisor to Student ratio", value: "1 : 500" },
      { label: "College anxiety / depression", value: "43% / 35%" },
      { label: "Graduates job-ready in 6 mo", value: "32%" }
    ],
    marketGap: "Existing solutions are fragmented (LMS for courses, separate mental health apps, generic career portals). Expensive platforms charge $15-50/mo. India lacks AICTE curriculum-aligned intelligent student support."
  },
  solutionHighlights: [
    { title: "Predictive Dropout Risk Engine", desc: "Uses ensemble ML (XGBoost + Neural Nets) to detect at-risk students 6 weeks before exam failure with 92% precision." },
    { title: "VARK Adaptive Personalization", desc: "Adaptive question evaluation (Item Response Theory) tailoring content to Visual, Auditory, Reading, Kinesthetic learning styles." },
    { title: "Emotion-Aware Wellness", desc: "Natural Language Sentiment Analysis on messages & academic struggles to trigger stress-prevention interventions." },
    { title: "Real-Time Job-Skill Mapping", desc: "Scrapes 50K+ live job listings (LinkedIn/Naukri) matching Indian college syllabi with industry expectations." }
  ],
  competitorMatrix: [
    { name: "ASSP (This Platform)", riskAI: "✅ 6-Wk Early Warning", wellness: "✅ Emotion-Aware", jobMap: "✅ Real-time 50K+", peerMatch: "✅ AI Compat Score", price: "₹99 - ₹299/mo" },
    { name: "Chegg", riskAI: "❌ None", wellness: "❌ None", jobMap: "❌ None", peerMatch: "❌ None", price: "$14.95/mo (₹1250)" },
    { name: "Coursera", riskAI: "❌ None", wellness: "❌ None", jobMap: "⚠️ Limited", peerMatch: "❌ None", price: "$49/mo (₹4000)" },
    { name: "Headspace", riskAI: "❌ None", wellness: "✅ General", jobMap: "❌ None", peerMatch: "❌ None", price: "$12.99/mo (₹1100)" },
    { name: "Internshala", riskAI: "❌ None", wellness: "❌ None", jobMap: "⚠️ Listings only", peerMatch: "❌ None", price: "Free / Paid" }
  ],
  financials: {
    b2cCac: "₹250",
    b2cLtv: "₹4,500 (18-mo avg)",
    ltvCacRatio: "18 : 1",
    breakEven: "Month 6",
    projections: [
      { year: "Year 1", b2cUsers: "10,000", colleges: "50 Inst.", revenue: "₹50 Lakhs" },
      { year: "Year 2", b2cUsers: "50,000", colleges: "150 Inst.", revenue: "₹180 Lakhs" },
      { year: "Year 3", b2cUsers: "150,000", colleges: "300 Inst.", revenue: "₹450 Lakhs" }
    ]
  }
};
