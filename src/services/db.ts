/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Institution,
  User,
  KPI,
  Program,
  Course,
  ActionPlan,
  QualityReport,
  AuditLog,
  Task,
  Notification,
  UserRole,
  Faculty,
  Department,
  Student,
  Lecturer,
  QualityObjective,
  StudentEvaluation,
  LecturerSelfEvaluation,
  PeerReview,
  ExternalReview,
  AccreditationStandard,
  ComplaintSuggestion,
  InternalAudit,
  RiskItem,
  CapaItem,
  DocumentItem,
  Announcement,
  CalendarEvent
} from '../types';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 15);

// Default Institutions
export const INITIAL_INSTITUTIONS: Institution[] = [
  {
    id: 'oxford-global',
    name: 'Oxford Global University',
    arabicName: 'جامعة أوكسفورد العالمية',
    logo: '🎓',
    domain: 'oxford.global.edu',
    primaryColor: '#0f172a', // slate-900
    secondaryColor: '#3b82f6', // blue-500
    studentCount: 18400,
    facultyCount: 1250,
    activePrograms: 42,
    accreditationStatus: 'Accredited',
    arabicAccreditationStatus: 'معتمدة'
  },
  {
    id: 'cairo-national',
    name: 'Cairo National Institute',
    arabicName: 'المعهد الوطني بالقاهرة',
    logo: '🏛️',
    domain: 'cairo.national.edu.eg',
    primaryColor: '#064e3b', // emerald-900
    secondaryColor: '#10b981', // emerald-500
    studentCount: 12500,
    facultyCount: 890,
    activePrograms: 28,
    accreditationStatus: 'Under Review',
    arabicAccreditationStatus: 'تحت المراجعة'
  },
  {
    id: 'apex-tech',
    name: 'Apex Tech University',
    arabicName: 'جامعة أبكس التقنية',
    logo: '⚡',
    domain: 'apex-tech.edu',
    primaryColor: '#311042', // dark violet
    secondaryColor: '#8b5cf6', // violet-500
    studentCount: 6200,
    facultyCount: 450,
    activePrograms: 16,
    accreditationStatus: 'Conditional',
    arabicAccreditationStatus: 'اعتماد مشروط'
  }
];

// Default Users (Preconfigured for roles test)
export const INITIAL_USERS: User[] = [
  {
    id: 'user-super-admin',
    institutionId: 'oxford-global',
    name: 'Dr. Sarah Peterson',
    arabicName: 'د. سارة بيترسون',
    email: 'platform.admin@qualitysaas.edu',
    role: 'Platform Admin',
    avatar: '👩‍💼',
    department: 'Quality Assurance Board',
    arabicDepartment: 'مجلس ضمان الجودة',
    active: true
  },
  {
    id: 'user-inst-admin-oxford',
    institutionId: 'oxford-global',
    name: 'Prof. Charles Higgins',
    arabicName: 'أ.د. تشارلز هيجينز',
    email: 'admin@oxford.global.edu',
    role: 'Institution Admin',
    avatar: '👨‍🏫',
    department: 'Office of the President',
    arabicDepartment: 'مكتب رئيس الجامعة',
    active: true
  },
  {
    id: 'user-qm-oxford',
    institutionId: 'oxford-global',
    name: 'Dr. Alistair Vance',
    arabicName: 'د. أليستر فانس',
    email: 'vance.q@oxford.global.edu',
    role: 'Quality Manager',
    avatar: '👨‍🔬',
    department: 'Institutional Effectiveness',
    arabicDepartment: 'الفعالية المؤسسية',
    active: true
  },
  {
    id: 'user-dean-oxford',
    institutionId: 'oxford-global',
    name: 'Prof. Margaret Thorne',
    arabicName: 'أ.د. مارغريت ثورن',
    email: 'm.thorne@oxford.global.edu',
    role: 'Dean',
    avatar: '👩‍🎓',
    department: 'College of Engineering & Technology',
    arabicDepartment: 'كلية الهندسة والتكنولوجيا',
    active: true
  },
  {
    id: 'user-lecturer-oxford',
    institutionId: 'oxford-global',
    name: 'Dr. Emily Watson',
    arabicName: 'د. إيميلي واتسون',
    email: 'emily.w@oxford.global.edu',
    role: 'Lecturer',
    avatar: '👩‍🏫',
    department: 'Computer Science',
    arabicDepartment: 'علوم الحاسب',
    active: true
  },
  {
    id: 'user-student-oxford',
    institutionId: 'oxford-global',
    name: 'Liam Sterling',
    arabicName: 'ليام ستيرلينغ',
    email: 'sterling.l@oxford.global.edu',
    role: 'Student',
    avatar: '👦',
    department: 'Software Engineering',
    arabicDepartment: 'هندسة البرمجيات',
    active: true
  },
  // Cairo users
  {
    id: 'user-qm-cairo',
    institutionId: 'cairo-national',
    name: 'Dr. Ahmed Mansour',
    arabicName: 'د. أحمد منصور',
    email: 'mansour@cairo.national.edu.eg',
    role: 'Quality Manager',
    avatar: '👨‍💼',
    department: 'Quality & Accreditation Bureau',
    arabicDepartment: 'مكتب الجودة والاعتماد',
    active: true
  }
];

// KPIs per Institution
const getInitialKPIs = (): KPI[] => [
  // Oxford Global
  {
    id: 'kpi-oxford-1',
    institutionId: 'oxford-global',
    name: 'Syllabus Alignment Rate',
    arabicName: 'معدل مواءمة المناهج الدراسية',
    category: 'Academics',
    arabicCategory: 'الشؤون الأكاديمية',
    value: 94.5,
    target: 98.0,
    unit: '%',
    history: [
      { date: 'Jan', value: 91.2 },
      { date: 'Feb', value: 92.4 },
      { date: 'Mar', value: 93.1 },
      { date: 'Apr', value: 93.8 },
      { date: 'May', value: 94.5 }
    ]
  },
  {
    id: 'kpi-oxford-2',
    institutionId: 'oxford-global',
    name: 'Faculty with PhD Degrees',
    arabicName: 'نسبة أعضاء هيئة التدريس الحاصلين على الدكتوراه',
    category: 'Resources',
    arabicCategory: 'الموارد والخدمات',
    value: 88.2,
    target: 90.0,
    unit: '%',
    history: [
      { date: 'Jan', value: 85.0 },
      { date: 'Feb', value: 86.5 },
      { date: 'Mar', value: 87.0 },
      { date: 'Apr', value: 88.0 },
      { date: 'May', value: 88.2 }
    ]
  },
  {
    id: 'kpi-oxford-3',
    institutionId: 'oxford-global',
    name: 'Annual Research Citations Count',
    arabicName: 'عدد الاستشهادات البحثية السنوية',
    category: 'Research',
    arabicCategory: 'البحث العلمي',
    value: 3450,
    target: 4000,
    unit: 'citations',
    history: [
      { date: 'Jan', value: 2900 },
      { date: 'Feb', value: 3100 },
      { date: 'Mar', value: 3250 },
      { date: 'Apr', value: 3380 },
      { date: 'May', value: 3450 }
    ]
  },
  {
    id: 'kpi-oxford-4',
    institutionId: 'oxford-global',
    name: 'Student Satisfaction Score',
    arabicName: 'معدل رضا الطلاب العام',
    category: 'Student Life',
    arabicCategory: 'حياة الطلاب',
    value: 82.0,
    target: 85.0,
    unit: '%',
    history: [
      { date: 'Jan', value: 79.5 },
      { date: 'Feb', value: 80.0 },
      { date: 'Mar', value: 81.2 },
      { date: 'Apr', value: 81.8 },
      { date: 'May', value: 82.0 }
    ]
  },
  {
    id: 'kpi-oxford-5',
    institutionId: 'oxford-global',
    name: 'Employer Assessment of Graduates',
    arabicName: 'تقييم أصحاب العمل للخريجين',
    category: 'Community',
    arabicCategory: 'خدمة المجتمع',
    value: 89.4,
    target: 92.0,
    unit: '%',
    history: [
      { date: 'Jan', value: 87.1 },
      { date: 'Feb', value: 87.5 },
      { date: 'Mar', value: 88.3 },
      { date: 'Apr', value: 89.0 },
      { date: 'May', value: 89.4 }
    ]
  },

  // Cairo National
  {
    id: 'kpi-cairo-1',
    institutionId: 'cairo-national',
    name: 'Syllabus Alignment Rate',
    arabicName: 'معدل مواءمة المناهج الدراسية',
    category: 'Academics',
    arabicCategory: 'الشؤون الأكاديمية',
    value: 78.4,
    target: 95.0,
    unit: '%',
    history: [
      { date: 'Jan', value: 75.0 },
      { date: 'Feb', value: 76.2 },
      { date: 'Mar', value: 77.0 },
      { date: 'Apr', value: 78.0 },
      { date: 'May', value: 78.4 }
    ]
  },
  {
    id: 'kpi-cairo-2',
    institutionId: 'cairo-national',
    name: 'Student to Faculty Ratio',
    arabicName: 'نسبة عدد الطلاب إلى أعضاء هيئة التدريس',
    category: 'Resources',
    arabicCategory: 'الموارد والخدمات',
    value: 22.4,
    target: 18.0,
    unit: 'ratio',
    history: [
      { date: 'Jan', value: 24.5 },
      { date: 'Feb', value: 24.0 },
      { date: 'Mar', value: 23.2 },
      { date: 'Apr', value: 22.8 },
      { date: 'May', value: 22.4 }
    ]
  }
];

// Programs per Institution
const getInitialPrograms = (): Program[] => [
  {
    id: 'prog-oxford-cs',
    institutionId: 'oxford-global',
    name: 'B.Sc. in Computer Science',
    arabicName: 'بكالوريوس علوم الحاسب الآلي',
    code: 'BSCS',
    department: 'Computer Science',
    arabicDepartment: 'علوم الحاسب',
    coordinatorId: 'user-lecturer-oxford',
    status: 'External Review',
    arabicStatus: 'مراجعة خارجية',
    selfStudyScore: 84,
    complianceRate: 92
  },
  {
    id: 'prog-oxford-se',
    institutionId: 'oxford-global',
    name: 'B.Sc. in Software Engineering',
    arabicName: 'بكالوريوس هندسة البرمجيات',
    code: 'BSSE',
    department: 'Software Engineering',
    arabicDepartment: 'هندسة البرمجيات',
    coordinatorId: 'user-lecturer-oxford',
    status: 'Accredited',
    arabicStatus: 'معتمد',
    selfStudyScore: 91,
    complianceRate: 96
  },
  {
    id: 'prog-oxford-me',
    institutionId: 'oxford-global',
    name: 'M.Sc. in Mechanical Engineering',
    arabicName: 'ماجستير الهندسة الميكانيكية',
    code: 'MSME',
    department: 'Mechanical Engineering',
    arabicDepartment: 'الهندسة الميكانيكية',
    coordinatorId: 'user-dean-oxford',
    status: 'Self Study',
    arabicStatus: 'دراسة ذاتية',
    selfStudyScore: 68,
    complianceRate: 75
  },

  // Cairo National
  {
    id: 'prog-cairo-it',
    institutionId: 'cairo-national',
    name: 'B.Sc. in Information Technology',
    arabicName: 'بكالوريوس تقنية المعلومات',
    code: 'BSIT',
    department: 'Information Systems',
    arabicDepartment: 'نظم المعلومات',
    coordinatorId: 'user-qm-cairo',
    status: 'Self Study',
    arabicStatus: 'دراسة ذاتية',
    selfStudyScore: 62,
    complianceRate: 68
  },
  {
    id: 'prog-cairo-is',
    institutionId: 'cairo-national',
    name: 'B.Sc. in Information Systems',
    arabicName: 'بكالوريوس نظم المعلومات',
    code: 'BSIS',
    department: 'Information Systems',
    arabicDepartment: 'نظم المعلومات',
    coordinatorId: 'user-qm-cairo',
    status: 'Needs Revision',
    arabicStatus: 'بحاجة إلى مراجعة',
    selfStudyScore: 49,
    complianceRate: 52
  }
];

// Courses per Program
const getInitialCourses = (): Course[] => [
  {
    id: 'course-cs-101',
    programId: 'prog-oxford-cs',
    name: 'Introduction to Programming',
    arabicName: 'مقدمة في البرمجة',
    code: 'CS101',
    creditHours: 3,
    syllabusApproved: true,
    reviewStatus: 'Approved',
    arabicReviewStatus: 'معتمد',
    complianceScore: 95,
    lecturerName: 'Dr. Emily Watson'
  },
  {
    id: 'course-cs-204',
    programId: 'prog-oxford-cs',
    name: 'Data Structures & Algorithms',
    arabicName: 'بنى البيانات والخوارزميات',
    code: 'CS204',
    creditHours: 4,
    syllabusApproved: true,
    reviewStatus: 'Approved',
    arabicReviewStatus: 'معتمد',
    complianceScore: 90,
    lecturerName: 'Dr. Emily Watson'
  },
  {
    id: 'course-cs-402',
    programId: 'prog-oxford-cs',
    name: 'Software Quality Assurance',
    arabicName: 'ضمان جودة البرمجيات',
    code: 'CS402',
    creditHours: 3,
    syllabusApproved: false,
    reviewStatus: 'Pending Review',
    arabicReviewStatus: 'قيد المراجعة',
    complianceScore: 72,
    lecturerName: 'Dr. David Foster'
  },
  {
    id: 'course-se-301',
    programId: 'prog-oxford-se',
    name: 'Software Requirements Engineering',
    arabicName: 'هندسة متطلبات البرمجيات',
    code: 'SE301',
    creditHours: 3,
    syllabusApproved: true,
    reviewStatus: 'Approved',
    arabicReviewStatus: 'معتمد',
    complianceScore: 98,
    lecturerName: 'Prof. Marcus Aurelius'
  },
  {
    id: 'course-me-501',
    programId: 'prog-oxford-me',
    name: 'Advanced Thermodynamics',
    arabicName: 'الديناميكا الحرارية المتقدمة',
    code: 'ME501',
    creditHours: 3,
    syllabusApproved: false,
    reviewStatus: 'Needs Revision',
    arabicReviewStatus: 'بحاجة إلى مراجعة',
    complianceScore: 54,
    lecturerName: 'Prof. Margaret Thorne'
  },

  // Cairo National
  {
    id: 'course-it-101',
    programId: 'prog-cairo-it',
    name: 'Web Technologies',
    arabicName: 'تقنيات الويب',
    code: 'IT101',
    creditHours: 3,
    syllabusApproved: true,
    reviewStatus: 'Approved',
    arabicReviewStatus: 'معتمد',
    complianceScore: 82,
    lecturerName: 'Prof. Mostafa Mahmoud'
  }
];

// Quality Self Study Reports
const getInitialReports = (): QualityReport[] => [
  {
    id: 'report-oxford-cs-2026',
    institutionId: 'oxford-global',
    title: 'Computer Science Self-Study Report 2026',
    arabicTitle: 'تقرير الدراسة الذاتية لعلوم الحاسب 2026',
    type: 'Self-Evaluation',
    arabicType: 'تقييم ذاتي',
    authorId: 'user-lecturer-oxford',
    status: 'Submitted',
    arabicStatus: 'تم التقديم',
    overallScore: 84,
    updatedAt: '2026-07-10T12:00:00Z',
    sections: [
      {
        id: 'sec-1',
        title: 'Mission & Objectives Alignment',
        arabicTitle: 'مواءمة الرسالة والأهداف',
        score: 92,
        feedback: 'The computer science mission is perfectly aligned with university prestige goals. High alignment index verified.',
        arabicFeedback: 'رسالة علوم الحاسب متوائمة تماماً مع أهداف الجامعة. تم التحقق من مؤشر المواءمة.'
      },
      {
        id: 'sec-2',
        title: 'Curriculum & Program Learning Outcomes',
        arabicTitle: 'المناهج ومخرجات تعلم البرنامج',
        score: 88,
        feedback: 'Modern curriculum meets all standard ACM/IEEE computer science requirements.',
        arabicFeedback: 'المنهج الحديث يلبي جميع متطلبات جمعية الحوسبة الآلية ومعهد مهندسي الكهرباء والإلكترونيات.'
      },
      {
        id: 'sec-3',
        title: 'Student Assessment Quality',
        arabicTitle: 'جودة تقييم الطلاب',
        score: 75,
        feedback: 'Direct assessments are rigorous, but indirect assessment surveys from alumni suffer from low participation.',
        arabicFeedback: 'التقييمات المباشرة دقيقة، لكن استطلاعات التقييم غير المباشرة من الخريجين تعاني من انخفاض المشاركة.'
      },
      {
        id: 'sec-4',
        title: 'Faculty Qualifications and Research Output',
        arabicTitle: 'مؤهلات هيئة التدريس والإنتاج البحثي',
        score: 81,
        feedback: 'Strong faculty PhD percentage. Research citation growth is steady.',
        arabicFeedback: 'نسبة عالية من حملة الدكتوراه في الهيئة التدريسية. نمو الاستشهاد البحثي مستقر.'
      }
    ]
  }
];

// Action plans (accreditation recommendation and responses)
const getInitialActionPlans = (): ActionPlan[] => [
  {
    id: 'ap-oxford-cs-1',
    institutionId: 'oxford-global',
    programId: 'prog-oxford-cs',
    title: 'Alumni Engagement Drive',
    arabicTitle: 'حملة إشراك الخريجين',
    recommendation: 'Boost indirect program assessment rates by launching a targeted digital alumni portal.',
    arabicRecommendation: 'زيادة معدلات تقييم البرنامج غير المباشرة من خلال إطلاق بوابة خريجين رقمية مستهدفة.',
    responsibleParty: 'Program Coordinator',
    arabicResponsibleParty: 'منسق البرنامج',
    dueDate: '2026-10-15',
    status: 'In Progress',
    arabicStatus: 'قيد التنفيذ',
    priority: 'Medium'
  },
  {
    id: 'ap-oxford-cs-2',
    institutionId: 'oxford-global',
    programId: 'prog-oxford-cs',
    title: 'Syllabus Digital Compliance',
    arabicTitle: 'الامتثال الرقمي للمناهج الدراسية',
    recommendation: 'Update course catalogs and digital learning maps to achieve 100% electronic syllabus match.',
    arabicRecommendation: 'تحديث كتالوجات المقررات ومخططات التعلم الرقمية لتحقيق مطابقة 100٪ للمناهج الإلكترونية.',
    responsibleParty: 'Department Head',
    arabicResponsibleParty: 'رئيس القسم',
    dueDate: '2026-08-30',
    status: 'Completed',
    arabicStatus: 'مكتمل',
    priority: 'High'
  },
  {
    id: 'ap-oxford-me-1',
    institutionId: 'oxford-global',
    programId: 'prog-oxford-me',
    title: 'Thermodynamics Lab Upgrades',
    arabicTitle: 'ترقية مختبرات الديناميكا الحرارية',
    recommendation: 'Acquire precision measurement software engines and thermal couplers to support ME501 advanced labs.',
    arabicRecommendation: 'اقتناء برامج قياس دقيقة ومزدوجات حرارية لدعم المختبرات المتقدمة للمقرر ME501.',
    responsibleParty: 'Dean of Engineering',
    arabicResponsibleParty: 'عميد الهندسة',
    dueDate: '2026-12-01',
    status: 'Not Started',
    arabicStatus: 'لم يبدأ بعد',
    priority: 'High'
  }
];

// Operational Tasks
const getInitialTasks = (): Task[] => [
  {
    id: 'task-1',
    institutionId: 'oxford-global',
    title: 'Submit CS Course Portfolio',
    arabicTitle: 'تقديم ملف مقرر علوم الحاسب',
    description: 'Ensure Dr. Foster uploads CS402 syllabus, exam papers, and student sample works before the auditing audit.',
    arabicDescription: 'تأكد من قيام د. فوستر برفع مقرر CS402 وأوراق الامتحانات ونماذج أعمال الطلاب قبل التدقيق التدريجي.',
    dueDate: '2026-07-20',
    status: 'Todo',
    arabicStatus: 'المهمة المطلوبة',
    priority: 'High',
    assigneeRole: 'Lecturer'
  },
  {
    id: 'task-2',
    institutionId: 'oxford-global',
    title: 'Review Self-Study Report',
    arabicTitle: 'مراجعة تقرير الدراسة الذاتية',
    description: 'Provide final comments and authorize the computer science accreditation request dossier.',
    arabicDescription: 'تقديم التعليقات النهائية واعتماد ملف طلب الاعتماد لعلوم الحاسب.',
    dueDate: '2026-07-18',
    status: 'In Progress',
    arabicStatus: 'قيد التنفيذ',
    priority: 'High',
    assigneeRole: 'Quality Manager'
  },
  {
    id: 'task-3',
    institutionId: 'oxford-global',
    title: 'Schedule External Review Panel',
    arabicTitle: 'جدولة لجنة المراجعة الخارجية',
    description: 'Coordinate academic calendars of the site auditors for the November accreditation audit visits.',
    arabicDescription: 'تنسيق التقويم الأكاديمي للمدققين الخارجيين لزيارات تدقيق الاعتماد لشهر نوفمبر.',
    dueDate: '2026-09-01',
    status: 'Todo',
    arabicStatus: 'المهمة المطلوبة',
    priority: 'Medium',
    assigneeRole: 'Institution Admin'
  }
];

// System Notifications
const getInitialNotifications = (): Notification[] => [
  {
    id: 'notif-1',
    title: 'External Auditor Assigned',
    arabicTitle: 'تعيين مدقق خارجي جديد',
    message: 'Dr. James Carlyle from MIT has been assigned as lead reviewer for BSCS program.',
    arabicMessage: 'تم تعيين د. جيمس كارلايل من معهد ماساتشوستس كمدقق رئيسي لبرنامج علوم الحاسب.',
    timestamp: '2026-07-13T10:00:00Z',
    read: false,
    type: 'info'
  },
  {
    id: 'notif-2',
    title: 'KPI Threshold Warning',
    arabicTitle: 'تنبيه حول مؤشرات الأداء',
    message: 'Mechanical Engineering self-study score has fallen below the 70% institutional target.',
    arabicMessage: 'انخفضت درجة الدراسة الذاتية للهندسة الميكانيكية عن الهدف المؤسسي المحدد بنسبة 70٪.',
    timestamp: '2026-07-12T15:30:00Z',
    read: false,
    type: 'warning'
  },
  {
    id: 'notif-3',
    title: 'Quality Report Approved',
    arabicTitle: 'اعتماد تقرير الجودة المودع',
    message: 'Prof. Margaret Thorne approved the Software Engineering Curriculum Review Plan.',
    arabicMessage: 'وافقت أ.د. مارغريت ثورن على خطة مراجعة مناهج هندسة البرمجيات.',
    timestamp: '2026-07-11T09:15:00Z',
    read: true,
    type: 'success'
  }
];

// Initial Audit Logs
const getInitialAuditLogs = (): AuditLog[] => [
  {
    id: 'log-1',
    institutionId: 'oxford-global',
    userId: 'user-qm-oxford',
    userName: 'Dr. Alistair Vance',
    userRole: 'Quality Manager',
    action: 'Quality Self-Study Submitted',
    arabicAction: 'تم تقديم الدراسة الذاتية للجودة',
    details: 'Submitted BSCS Self Study Report 2026 for review.',
    arabicDetails: 'تم تقديم تقرير الدراسة الذاتية لبرنامج بكالوريوس علوم الحاسب 2026 للمراجعة.',
    timestamp: '2026-07-10T12:00:00Z',
    ipAddress: '192.168.1.144',
    type: 'Data Change'
  },
  {
    id: 'log-2',
    institutionId: 'oxford-global',
    userId: 'user-super-admin',
    userName: DrSarahPetersonEmail(),
    userRole: 'Platform Admin',
    action: 'System Security Audit Configured',
    arabicAction: 'تكوين نظام تدقيق الأمان',
    details: 'Checked compliance status of multi-tenant isolated databases.',
    arabicDetails: 'التحقق من حالة امتثال قواعد البيانات المعزولة للمستأجرين المتعددين.',
    timestamp: '2026-07-13T19:00:00Z',
    ipAddress: '10.0.42.12',
    type: 'Security'
  }
];

function DrSarahPetersonEmail() {
  return 'Dr. Sarah Peterson';
}

// --- NEW SEED GENERATORS FOR THE VAST METADATA CORE MODULES ---

const getInitialFaculties = (): Faculty[] => [
  {
    id: 'fac-eng',
    institutionId: 'oxford-global',
    name: 'Faculty of Engineering & Technology',
    arabicName: 'كلية الهندسة والتكنولوجيا',
    code: 'FE&T',
    description: 'Pioneering education in engineering disciplines, software research, and mechanical innovation.',
    arabicDescription: 'الريادة في التعليم الهندسي وأبحاث البرمجيات والابتكار الميكانيكي.',
    dean: 'Prof. Margaret Thorne',
    arabicDean: 'أ.د. مارغريت ثورن',
    departmentsCount: 2,
    programsCount: 3
  },
  {
    id: 'fac-eng-cairo',
    institutionId: 'cairo-national',
    name: 'Faculty of Computers and Information',
    arabicName: 'كلية الحاسبات والمعلومات',
    code: 'FCI',
    description: 'National center for computational studies and information systems.',
    arabicDescription: 'المركز الوطني للدراسات الحاسوبية ونظم المعلومات.',
    dean: 'Dr. Ahmed Mansour',
    arabicDean: 'د. أحمد منصور',
    departmentsCount: 1,
    programsCount: 2
  }
];

const getInitialDepartments = (): Department[] => [
  {
    id: 'dept-cs',
    institutionId: 'oxford-global',
    facultyId: 'fac-eng',
    name: 'Computer Science',
    arabicName: 'علوم الحاسب',
    head: 'Dr. Emily Watson',
    arabicHead: 'د. إيميلي واتسون',
    programsCount: 1,
    lecturersCount: 3,
    studentsCount: 120
  },
  {
    id: 'dept-se',
    institutionId: 'oxford-global',
    facultyId: 'fac-eng',
    name: 'Software Engineering',
    arabicName: 'هندسة البرمجيات',
    head: 'Prof. Marcus Aurelius',
    arabicHead: 'أ.د. ماركوس أوريليوس',
    programsCount: 1,
    lecturersCount: 2,
    studentsCount: 95
  },
  {
    id: 'dept-it-cairo',
    institutionId: 'cairo-national',
    facultyId: 'fac-eng-cairo',
    name: 'Information Technology',
    arabicName: 'تقنية المعلومات',
    head: 'Prof. Mostafa Mahmoud',
    arabicHead: 'أ.د. مصطفى محمود',
    programsCount: 2,
    lecturersCount: 2,
    studentsCount: 150
  }
];

const getInitialStudents = (): Student[] => [
  {
    id: 'std-1',
    institutionId: 'oxford-global',
    studentId: 'STD-2024-001',
    nationalId: 'NAT-4028112',
    fullName: 'Liam Sterling',
    arabicFullName: 'ليام ستيرلينغ',
    gender: 'Male',
    arabicGender: 'ذكر',
    birthDate: '2003-05-14',
    email: 'sterling.l@oxford.global.edu',
    phone: '+44 7911 123456',
    facultyId: 'fac-eng',
    departmentId: 'dept-cs',
    programId: 'prog-oxford-cs',
    academicLevel: 3,
    semester: 6,
    status: 'Active',
    arabicStatus: 'نشط',
    gpa: 3.82,
    photo: '👦'
  }
];

const getInitialLecturers = (): Lecturer[] => [
  {
    id: 'lect-1',
    institutionId: 'oxford-global',
    employeeId: 'EMP-1024',
    name: 'Dr. Emily Watson',
    arabicName: 'د. إيميلي واتسون',
    email: 'emily.w@oxford.global.edu',
    phone: '+44 7911 654321',
    facultyId: 'fac-eng',
    departmentId: 'dept-cs',
    academicRank: 'Associate Professor',
    arabicAcademicRank: 'أستاذ مشارك',
    qualification: 'Ph.D. in Computer Science (Stanford)',
    arabicQualification: 'دكتوراه في علوم الحاسب (ستانفورد)',
    researchInterests: 'Machine Learning, Intelligent Systems, Program Synthesis',
    arabicResearchInterests: 'تعلم الآلة، الأنظمة الذكية، تركيب البرامج',
    publications: [
      'Watson et al., "Deep Reinforcement Learning in Agile Compliance Routing", IEEE 2025.',
      'Watson E., "On Semantic Program Mapping of Curriculum Outcomes", ACM CSUR 2024.'
    ],
    officeHours: 'Mon/Wed 10:00 AM - 12:00 PM',
    experienceYears: 12,
    cvAttached: true,
    certificates: ['Stanford CS AI Fellowship Certificate', 'NCAAA Quality Assurer License']
  }
];

const getInitialQualityObjectives = (): QualityObjective[] => [
  {
    id: 'qo-1',
    institutionId: 'oxford-global',
    title: 'Achieve 100% Course Syllabus Digital Match',
    arabicTitle: 'تحقيق مطابقة المناهج الرقمية للمقررات بنسبة 100٪',
    indicator: 'Syllabus Alignment Rate (KPI-1)',
    arabicIndicator: 'معدل مواءمة المناهج الدراسية (مؤشر-١)',
    targetValue: '98.0%',
    currentValue: '94.5%',
    planTitle: 'Syllabus Digital Compliance Plan 2026',
    arabicPlanTitle: 'خطة الامتثال للمناهج الرقمية 2026',
    status: 'On Track',
    arabicStatus: 'قيد التنفيذ'
  }
];

const getInitialStudentEvaluations = (): StudentEvaluation[] => [
  {
    id: 'se-1',
    institutionId: 'oxford-global',
    studentId: 'std-1',
    isAnonymous: true,
    evaluateType: 'Lecturer',
    arabicEvaluateType: 'عضو هيئة تدريس',
    targetId: 'lect-1',
    targetName: 'Dr. Emily Watson',
    arabicTargetName: 'د. إيميلي واتسون',
    q1Rating: 5,
    q2Rating: 4,
    q3Rating: 5,
    qMcOption: 'Excellent',
    qYesNo: 'Yes',
    comments: 'Excellent lecturer! The explanation of data structures was extremely clear and engaging.',
    score: 95,
    timestamp: '2026-07-12T14:35:00Z'
  },
  {
    id: 'se-2',
    institutionId: 'oxford-global',
    studentId: 'std-1',
    isAnonymous: true,
    evaluateType: 'Course',
    arabicEvaluateType: 'مقرر دراسي',
    targetId: 'course-cs-101',
    targetName: 'Introduction to Programming',
    arabicTargetName: 'مقدمة في البرمجة',
    q1Rating: 4,
    q2Rating: 5,
    q3Rating: 4,
    qMcOption: 'Excellent',
    qYesNo: 'Yes',
    comments: 'Perfect lab materials and programming tasks. Loved the hands-on sessions.',
    score: 89,
    timestamp: '2026-07-13T09:10:00Z'
  }
];

const getInitialLecturerSelfEvaluations = (): LecturerSelfEvaluation[] => [
  {
    id: 'lse-1',
    institutionId: 'oxford-global',
    lecturerId: 'lect-1',
    lecturerName: 'Dr. Emily Watson',
    arabicLecturerName: 'د. إيميلي واتسون',
    teachingScore: 9,
    researchScore: 8,
    communityScore: 7,
    professionalDevelopmentScore: 9,
    achievements: 'Published a high-impact paper in IEEE, redesigned CS204 curriculum with modern lab tools.',
    arabicAchievements: 'نشر ورقة بحثية في IEEE، وإعادة تصميم منهج CS204 باستخدام أدوات مختبرية حديثة.',
    evidenceFiles: ['IEEE_Watson_2025.pdf', 'CS204_Syllabus_v3.pdf'],
    progressRate: 85,
    timestamp: '2026-07-11T16:20:00Z'
  }
];

const getInitialPeerReviews = (): PeerReview[] => [
  {
    id: 'pr-1',
    institutionId: 'oxford-global',
    reviewerId: 'lect-1',
    reviewerName: 'Dr. Emily Watson',
    revieweeId: 'user-qm-oxford',
    revieweeName: 'Dr. Alistair Vance',
    weightedScore: 90,
    comments: 'Demonstrates deep academic rigor. Course materials are highly organized and mapped.',
    evidenceFile: 'Peer_Review_Vance.pdf',
    status: 'Approved',
    arabicStatus: 'معتمد'
  }
];

const getInitialExternalReviews = (): ExternalReview[] => [
  {
    id: 'er-1',
    institutionId: 'oxford-global',
    reviewerName: 'Dr. James Carlyle',
    reviewType: 'Program',
    arabicReviewType: 'برنامج أكاديمي',
    targetName: 'B.Sc. in Computer Science',
    evidenceFile: 'External_Audit_Carlyle_BSCS.pdf',
    recommendations: 'Expand indirect program assessments through digital portals; modernize thermo-fluids coupler devices.',
    arabicRecommendations: 'توسيع استطلاعات التقييم غير المباشر للبرنامج؛ تحديث أجهزة قياس الموائع والحرارة.',
    status: 'Pending Action',
    arabicStatus: 'قيد المتابعة'
  }
];

const getInitialAccreditationStandards = (): AccreditationStandard[] => [
  {
    id: 'as-1',
    institutionId: 'oxford-global',
    code: 'STD-1',
    title: 'Mission, Vision, and Strategic Objectives',
    arabicTitle: 'الرسالة والرؤية والأهداف الاستراتيجية',
    compliancePercentage: 92,
    gapAnalysis: 'Slight delay in translating the objectives to operational lower-tier department KPIs.',
    improvementPlan: 'Run KPI cascade workshops across engineering faculties.',
    progressTracking: 75
  },
  {
    id: 'as-2',
    institutionId: 'oxford-global',
    code: 'STD-2',
    title: 'Governance, Leadership, and Administration',
    arabicTitle: 'الحوكمة والقيادة والإدارة',
    compliancePercentage: 86,
    gapAnalysis: 'Electronic document approvals have slow turnarounds due to legacy manual double-signing.',
    improvementPlan: 'Deploy AURA digital signature and approval workflows.',
    progressTracking: 50
  }
];

const getInitialComplaintsSuggestions = (): ComplaintSuggestion[] => [
  {
    id: 'cs-1',
    institutionId: 'oxford-global',
    submitterType: 'Student',
    submitterName: 'Liam Sterling',
    type: 'Suggestion',
    arabicType: 'مقترح',
    title: 'Extend Central Library Electronic Subscriptions',
    arabicTitle: 'تمديد اشتراكات المكتبة المركزية الإلكترونية',
    details: 'Access to IEEE / ACM digital libraries is crucial for final year projects.',
    attachments: ['Library_Request.pdf'],
    status: 'Under Review',
    arabicStatus: 'قيد الدراسة',
    assignedReviewer: 'Dean Margaret Thorne',
    responseHistory: [
      { responder: 'System', message: 'Assigned automatically to Dean Office.', date: '2026-07-13' }
    ]
  }
];

const getInitialInternalAudits = (): InternalAudit[] => [
  {
    id: 'ia-1',
    institutionId: 'oxford-global',
    planTitle: 'Annual Engineering Syllabus Alignment Audit 2026',
    arabicPlanTitle: 'التدقيق السنوي لمواءمة مناهج الهندسة 2026',
    auditTeam: 'Dr. Alistair Vance, Prof. Marcus Aurelius',
    checklist: ['Course specifications check', 'Direct assessment analysis', 'Student course report check'],
    findings: 'Found CS402 syllabus has pending approval status due to missing direct assessment templates.',
    observations: 'High quality of coursework examples, but insufficient exam review records.',
    correctiveActions: 'Instruct Dr. David Foster to upload samples before July 20th.',
    status: 'Open',
    arabicStatus: 'نشط'
  }
];

const getInitialRiskItems = (): RiskItem[] => [
  {
    id: 'rk-1',
    institutionId: 'oxford-global',
    category: 'Operational',
    arabicCategory: 'مخاطر تشغيلية',
    title: 'Aging Computer Laboratory Hardware',
    arabicTitle: 'تقادم أجهزة مختبرات الحاسب الآلي',
    likelihood: 3,
    impact: 4,
    mitigationPlan: 'Allocate 15% of annual technology capital grants to purchase workstation hubs.',
    arabicMitigationPlan: 'تخصيص 15٪ من منح رأس المال التكنولوجي السنوية لشراء محطات عمل جديدة.',
    responsiblePerson: 'Prof. Charles Higgins',
    deadline: '2026-11-30',
    status: 'Mitigating',
    arabicStatus: 'قيد العلاج'
  }
];

const getInitialCapaItems = (): CapaItem[] => [
  {
    id: 'cp-1',
    institutionId: 'oxford-global',
    type: 'Preventive',
    title: 'Renew IEEE Computer Science Subscriptions',
    arabicTitle: 'تجديد اشتراكات IEEE لعلوم الحاسب',
    responsiblePerson: 'Dr. Emily Watson',
    dueDate: '2026-09-01',
    evidenceFile: 'IEEE_Quote_Invoice_2026.pdf',
    progress: 40,
    status: 'In Progress',
    arabicStatus: 'قيد التنفيذ'
  }
];

const getInitialDocumentItems = (): DocumentItem[] => [
  {
    id: 'doc-1',
    institutionId: 'oxford-global',
    title: 'B.Sc. Computer Science Curriculum Map 2026',
    category: 'Curriculum',
    folder: 'Syllabi Mapping',
    version: '1.4',
    allowedRoles: ['Platform Admin', 'Institution Admin', 'Quality Manager', 'Dean', 'Department Head', 'Program Coordinator', 'Lecturer'],
    status: 'Approved',
    arabicStatus: 'معتمد',
    evidenceUrl: 'CS_Curriculum_Map_v1.4.pdf',
    history: [
      { action: 'Created draft v1.0', user: 'Dr. Emily Watson', date: '2026-05-10' },
      { action: 'Approved by Dean Office', user: 'Prof. Margaret Thorne', date: '2026-06-02' }
    ]
  }
];

const getInitialAnnouncements = (): Announcement[] => [
  {
    id: 'an-1',
    institutionId: 'oxford-global',
    title: 'External Accreditation Site Visit Scheduled',
    arabicTitle: 'جدولة زيارة الموقع للاعتماد الخارجي',
    details: 'The external review panel from MIT and Stanford is arriving on November 15th for BSCS and BSSE inspections.',
    arabicDetails: 'تصل لجنة المراجعة الخارجية من معهد ماساتشوستس وستانفورد في 15 نوفمبر لتفتيش برامج علوم الحاسب وهندسة البرمجيات.',
    priority: 'High',
    targetAudience: 'All',
    attachments: ['Accreditation_Schedule.pdf'],
    publicationDate: '2026-07-13',
    status: 'Published'
  }
];

const getInitialCalendarEvents = (): CalendarEvent[] => [
  {
    id: 'cal-1',
    institutionId: 'oxford-global',
    title: 'CS Course Portfolio Review Audit',
    arabicTitle: 'تدقيق مراجعة ملف مقرر علوم الحاسب',
    type: 'Audit',
    date: '2026-07-20',
    time: '10:00 AM',
    description: 'Dr. Watson and Dr. Vance inspect exam syllabus templates and coursework samples.'
  },
  {
    id: 'cal-2',
    institutionId: 'oxford-global',
    title: 'Quality Objectives Annual Alignment Forum',
    arabicTitle: 'منتدى المحاذاة السنوي لأهداف الجودة',
    type: 'Meeting',
    date: '2026-07-15',
    time: '02:00 PM',
    description: 'Deans and Quality managers review multi-department objectives and metrics alignment.'
  }
];

// Database Engine Class with local persistence
class LocalDatabaseEngine {
  private institutions: Institution[] = [];
  private users: User[] = [];
  private kpis: KPI[] = [];
  private programs: Program[] = [];
  private courses: Course[] = [];
  private actionPlans: ActionPlan[] = [];
  private reports: QualityReport[] = [];
  private tasks: Task[] = [];
  private notifications: Notification[] = [];
  private auditLogs: AuditLog[] = [];
  
  // New Private Collections
  private faculties: Faculty[] = [];
  private departments: Department[] = [];
  private students: Student[] = [];
  private lecturers: Lecturer[] = [];
  private qualityObjectives: QualityObjective[] = [];
  private studentEvaluations: StudentEvaluation[] = [];
  private lecturerSelfEvaluations: LecturerSelfEvaluation[] = [];
  private peerReviews: PeerReview[] = [];
  private externalReviews: ExternalReview[] = [];
  private accreditationStandards: AccreditationStandard[] = [];
  private complaintsSuggestions: ComplaintSuggestion[] = [];
  private internalAudits: InternalAudit[] = [];
  private riskItems: RiskItem[] = [];
  private capaItems: CapaItem[] = [];
  private documentItems: DocumentItem[] = [];
  private announcements: Announcement[] = [];
  private calendarEvents: CalendarEvent[] = [];

  constructor() {
    this.loadAll();
  }

  private loadAll() {
    try {
      this.institutions = this.getOrInit('inst_data', INITIAL_INSTITUTIONS);
      this.users = this.getOrInit('user_data', INITIAL_USERS);
      this.kpis = this.getOrInit('kpi_data', getInitialKPIs());
      this.programs = this.getOrInit('program_data', getInitialPrograms());
      this.courses = this.getOrInit('course_data', getInitialCourses());
      this.actionPlans = this.getOrInit('actionplan_data', getInitialActionPlans());
      this.reports = this.getOrInit('report_data', getInitialReports());
      this.tasks = this.getOrInit('task_data', getInitialTasks());
      this.notifications = this.getOrInit('notification_data', getInitialNotifications());
      this.auditLogs = this.getOrInit('audit_data', getInitialAuditLogs());
      
      // Load New Collections
      this.faculties = this.getOrInit('faculty_data', getInitialFaculties());
      this.departments = this.getOrInit('dept_data', getInitialDepartments());
      this.students = this.getOrInit('student_data', getInitialStudents());
      this.lecturers = this.getOrInit('lecturer_data', getInitialLecturers());
      this.qualityObjectives = this.getOrInit('qual_obj_data', getInitialQualityObjectives());
      this.studentEvaluations = this.getOrInit('student_eval_data', getInitialStudentEvaluations());
      this.lecturerSelfEvaluations = this.getOrInit('lecturer_self_data', getInitialLecturerSelfEvaluations());
      this.peerReviews = this.getOrInit('peer_review_data', getInitialPeerReviews());
      this.externalReviews = this.getOrInit('external_review_data', getInitialExternalReviews());
      this.accreditationStandards = this.getOrInit('accred_std_data', getInitialAccreditationStandards());
      this.complaintsSuggestions = this.getOrInit('complaint_data', getInitialComplaintsSuggestions());
      this.internalAudits = this.getOrInit('internal_audit_data', getInitialInternalAudits());
      this.riskItems = this.getOrInit('risk_data', getInitialRiskItems());
      this.capaItems = this.getOrInit('capa_data', getInitialCapaItems());
      this.documentItems = this.getOrInit('doc_data', getInitialDocumentItems());
      this.announcements = this.getOrInit('announcement_data', getInitialAnnouncements());
      this.calendarEvents = this.getOrInit('calendar_event_data', getInitialCalendarEvents());
    } catch (e) {
      console.error('Failed to load storage state. Defaulting to initial', e);
    }
  }

  private getOrInit<T>(key: string, defaultVal: T): T {
    const data = localStorage.getItem(`saas_quality_${key}`);
    if (data) {
      return JSON.parse(data);
    }
    localStorage.setItem(`saas_quality_${key}`, JSON.stringify(defaultVal));
    return defaultVal;
  }

  private save(key: string, data: any) {
    localStorage.setItem(`saas_quality_${key}`, JSON.stringify(data));
  }

  private writeAuditLog(institutionId: string, userId: string, userName: string, role: UserRole, action: string, arabicAction: string, details: string, arabicDetails: string, type: 'Security' | 'Data Change' | 'Auth' | 'System') {
    const newLog: AuditLog = {
      id: 'log-' + generateId(),
      institutionId,
      userId,
      userName,
      userRole: role,
      action,
      arabicAction,
      details,
      arabicDetails,
      timestamp: new Date().toISOString(),
      ipAddress: '127.0.0.1 (Isolated UI Client)',
      type
    };
    this.auditLogs.unshift(newLog);
    this.save('audit_data', this.auditLogs);
  }

  // --- Institutions ---
  getInstitutions(): Institution[] {
    return this.institutions;
  }

  addInstitution(inst: Omit<Institution, 'id'>, userId: string, userName: string): Institution {
    const newInst: Institution = { ...inst, id: 'inst-' + generateId() };
    this.institutions.push(newInst);
    this.save('inst_data', this.institutions);
    this.writeAuditLog(newInst.id, userId, userName, 'Platform Admin', 'Created Institution', 'تم إنشاء مؤسسة جديدة', `Institution ${newInst.name} successfully deployed.`, `تم نشر المؤسسة ${newInst.name} بنجاح.`, 'System');
    return newInst;
  }

  updateInstitution(inst: Institution, userId: string, userName: string): void {
    this.institutions = this.institutions.map(i => i.id === inst.id ? inst : i);
    this.save('inst_data', this.institutions);
    this.writeAuditLog(inst.id, userId, userName, 'Institution Admin', 'Updated Institution Details', 'تحديث بيانات المؤسسة', `Updated details for ${inst.name}.`, `تم تحديث بيانات المؤسسة ${inst.name}.`, 'Data Change');
  }

  // --- Users ---
  getUsers(institutionId: string): User[] {
    // Isolated per institution
    return this.users.filter(u => u.institutionId === institutionId);
  }

  addUser(user: Omit<User, 'id'>, triggerUserId: string, triggerUserName: string, role: UserRole): User {
    const newUser: User = { ...user, id: 'user-' + generateId() };
    this.users.push(newUser);
    this.save('user_data', this.users);
    this.writeAuditLog(user.institutionId, triggerUserId, triggerUserName, role, 'Registered User', 'تم تسجيل مستخدم جديد', `Added ${newUser.name} as ${newUser.role} in department ${newUser.department}.`, `تمت إضافة ${newUser.name} كـ ${newUser.role} في قسم ${newUser.department}.`, 'Security');
    return newUser;
  }

  // --- KPIs ---
  getKPIs(institutionId: string): KPI[] {
    return this.kpis.filter(k => k.institutionId === institutionId);
  }

  updateKPIValue(kpiId: string, newValue: number, userId: string, userName: string, role: UserRole): void {
    this.kpis = this.kpis.map(k => {
      if (k.id === kpiId) {
        const updatedHistory = [...k.history];
        if (updatedHistory.length >= 6) {
          updatedHistory.shift();
        }
        updatedHistory.push({
          date: new Date().toLocaleDateString('en-US', { month: 'short' }),
          value: newValue
        });

        this.writeAuditLog(
          k.institutionId,
          userId,
          userName,
          role,
          `KPI Value Updated: ${k.name}`,
          `تحديث مؤشر الأداء: ${k.arabicName}`,
          `Changed value from ${k.value} to ${newValue} ${k.unit}`,
          `تم تغيير القيمة من ${k.value} إلى ${newValue} ${k.unit}`,
          'Data Change'
        );

        return { ...k, value: newValue, history: updatedHistory };
      }
      return k;
    });
    this.save('kpi_data', this.kpis);
  }

  // --- Programs ---
  getPrograms(institutionId: string): Program[] {
    return this.programs.filter(p => p.institutionId === institutionId);
  }

  addProgram(program: Omit<Program, 'id'>, userId: string, userName: string, role: UserRole): Program {
    const newProg: Program = { ...program, id: 'prog-' + generateId() };
    this.programs.push(newProg);
    this.save('program_data', this.programs);
    this.writeAuditLog(program.institutionId, userId, userName, role, 'Added Academic Program', 'تم إضافة برنامج أكاديمي', `Created program ${newProg.name} (${newProg.code}).`, `تم إنشاء برنامج ${newProg.name} (${newProg.code}).`, 'Data Change');
    return newProg;
  }

  updateProgramStatus(programId: string, status: Program['status'], arabicStatus: string, userId: string, userName: string, role: UserRole): void {
    this.programs = this.programs.map(p => {
      if (p.id === programId) {
        this.writeAuditLog(p.institutionId, userId, userName, role, 'Updated Program Status', 'تحديث حالة البرنامج', `Changed ${p.name} status from ${p.status} to ${status}.`, `تم تغيير حالة ${p.name} من ${p.status} إلى ${status}.`, 'Data Change');
        return { ...p, status, arabicStatus };
      }
      return p;
    });
    this.save('program_data', this.programs);
  }

  // --- Courses ---
  getCourses(programId: string): Course[] {
    return this.courses.filter(c => c.programId === programId);
  }

  addCourse(course: Omit<Course, 'id'>, userId: string, userName: string, role: UserRole, institutionId: string): Course {
    const newCourse: Course = { ...course, id: 'course-' + generateId() };
    this.courses.push(newCourse);
    this.save('course_data', this.courses);
    this.writeAuditLog(institutionId, userId, userName, role, 'Created Course Module', 'تم إنشاء مادة دراسية جديدة', `Added course ${newCourse.name} (${newCourse.code}) to program.`, `تم إضافة مادة ${newCourse.name} (${newCourse.code}) إلى البرنامج.`, 'Data Change');
    return newCourse;
  }

  updateCourseReview(courseId: string, status: Course['reviewStatus'], arabicStatus: string, score: number, userId: string, userName: string, role: UserRole, institutionId: string): void {
    this.courses = this.courses.map(c => {
      if (c.id === courseId) {
        this.writeAuditLog(institutionId, userId, userName, role, 'Approved Course Syllabus', 'تم اعتماد ملف المقرر', `Reviewed course ${c.name}, setting compliance score to ${score} and status to ${status}.`, `تمت مراجعة مادة ${c.name}، وتعيين درجة الامتثال ${score} والحالة إلى ${status}.`, 'Data Change');
        return { ...c, reviewStatus: status, arabicReviewStatus: arabicStatus, complianceScore: score, syllabusApproved: status === 'Approved' };
      }
      return c;
    });
    this.save('course_data', this.courses);
  }

  // --- Quality Reports ---
  getReports(institutionId: string): QualityReport[] {
    return this.reports.filter(r => r.institutionId === institutionId);
  }

  saveReport(report: QualityReport, userId: string, userName: string, role: UserRole): void {
    const exists = this.reports.some(r => r.id === report.id);
    if (exists) {
      this.reports = this.reports.map(r => r.id === report.id ? report : r);
      this.writeAuditLog(report.institutionId, userId, userName, role, 'Saved Quality Self-Evaluation', 'حفظ التقييم الذاتي للجودة', `Updated Self-Evaluation ${report.title} sections.`, `تم تحديث أقسام التقييم الذاتي لـ ${report.title}.`, 'Data Change');
    } else {
      this.reports.push(report);
      this.writeAuditLog(report.institutionId, userId, userName, role, 'Created Quality Self-Evaluation', 'إنشاء التقييم الذاتي للجودة', `Created new quality dossier ${report.title}.`, `تم إنشاء ملف جودة جديد باسم ${report.title}.`, 'Data Change');
    }
    this.save('report_data', this.reports);
  }

  // --- Action Plans ---
  getActionPlans(institutionId: string): ActionPlan[] {
    return this.actionPlans.filter(a => a.institutionId === institutionId);
  }

  addActionPlan(ap: Omit<ActionPlan, 'id'>, userId: string, userName: string, role: UserRole): ActionPlan {
    const newAp: ActionPlan = { ...ap, id: 'ap-' + generateId() };
    this.actionPlans.push(newAp);
    this.save('actionplan_data', this.actionPlans);
    this.writeAuditLog(ap.institutionId, userId, userName, role, 'Created Strategic Action Recommendation', 'إنشاء توصية خطة عمل استراتيجية', `Created action plan for accreditation recommendation: ${newAp.title}.`, `تم إنشاء خطة عمل لتوصية الاعتماد: ${newAp.title}.`, 'Data Change');
    return newAp;
  }

  updateActionPlanStatus(apId: string, status: ActionPlan['status'], arabicStatus: string, userId: string, userName: string, role: UserRole): void {
    this.actionPlans = this.actionPlans.map(a => {
      if (a.id === apId) {
        this.writeAuditLog(a.institutionId, userId, userName, role, 'Updated Action Plan Status', 'تحديث حالة خطة العمل', `Changed status of action plan ${a.title} to ${status}.`, `تم تغيير حالة خطة العمل ${a.title} إلى ${status}.`, 'Data Change');
        return { ...a, status, arabicStatus };
      }
      return a;
    });
    this.save('actionplan_data', this.actionPlans);
  }

  // --- Operational Tasks ---
  getTasks(institutionId: string): Task[] {
    return this.tasks.filter(t => t.institutionId === institutionId);
  }

  addTask(task: Omit<Task, 'id'>, userId: string, userName: string, role: UserRole): Task {
    const newTask: Task = { ...task, id: 'task-' + generateId() };
    this.tasks.push(newTask);
    this.save('task_data', this.tasks);
    this.writeAuditLog(task.institutionId, userId, userName, role, 'Assigned Compliance Task', 'تم تعيين مهمة امتثال جديدة', `Assigned task "${newTask.title}" to role "${newTask.assigneeRole}".`, `تم تعيين المهمة "${newTask.title}" للدور "${newTask.assigneeRole}".`, 'Data Change');
    return newTask;
  }

  updateTaskStatus(taskId: string, status: Task['status'], arabicStatus: string, userId: string, userName: string, role: UserRole): void {
    this.tasks = this.tasks.map(t => {
      if (t.id === taskId) {
        this.writeAuditLog(t.institutionId, userId, userName, role, 'Completed Compliance Task', 'إكمال مهمة امتثال', `Updated task "${t.title}" status to "${status}".`, `تم تحديث حالة المهمة "${t.title}" إلى "${status}".`, 'Data Change');
        return { ...t, status, arabicStatus };
      }
      return t;
    });
    this.save('task_data', this.tasks);
  }

  // --- Notifications ---
  getNotifications(): Notification[] {
    return this.notifications;
  }

  markAllNotificationsRead(): void {
    this.notifications = this.notifications.map(n => ({ ...n, read: true }));
    this.save('notification_data', this.notifications);
  }

  addNotification(notif: Omit<Notification, 'id' | 'timestamp' | 'read'>): Notification {
    const newNotif: Notification = {
      ...notif,
      id: 'notif-' + generateId(),
      timestamp: new Date().toISOString(),
      read: false
    };
    this.notifications.unshift(newNotif);
    this.save('notification_data', this.notifications);
    return newNotif;
  }

  // --- Audit Logs ---
  getAuditLogs(institutionId: string): AuditLog[] {
    return this.auditLogs.filter(l => l.institutionId === institutionId);
  }

  // --- Faculties ---
  getFaculties(institutionId: string): Faculty[] {
    return this.faculties.filter(f => f.institutionId === institutionId);
  }
  addFaculty(fac: Omit<Faculty, 'id'>, userId: string, userName: string, role: UserRole): Faculty {
    const fresh: Faculty = { ...fac, id: 'fac-' + generateId() };
    this.faculties.push(fresh);
    this.save('faculty_data', this.faculties);
    this.writeAuditLog(fac.institutionId, userId, userName, role, 'Added Faculty', 'تم إضافة كلية جديدة', `Created faculty ${fresh.name}.`, `تم إنشاء الكلية ${fresh.name}.`, 'Data Change');
    return fresh;
  }
  updateFaculty(fac: Faculty, userId: string, userName: string, role: UserRole): void {
    this.faculties = this.faculties.map(f => f.id === fac.id ? fac : f);
    this.save('faculty_data', this.faculties);
    this.writeAuditLog(fac.institutionId, userId, userName, role, 'Updated Faculty', 'تحديث بيانات الكلية', `Updated faculty ${fac.name}.`, `تم تحديث الكلية ${fac.name}.`, 'Data Change');
  }
  deleteFaculty(facId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.faculties = this.faculties.filter(f => f.id !== facId);
    this.save('faculty_data', this.faculties);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Faculty', 'حذف كلية', `Removed faculty ID: ${facId}.`, `تم حذف الكلية ذات الرمز: ${facId}.`, 'Data Change');
  }

  // --- Departments ---
  getDepartments(institutionId: string): Department[] {
    return this.departments.filter(d => d.institutionId === institutionId);
  }
  addDepartment(dept: Omit<Department, 'id'>, userId: string, userName: string, role: UserRole): Department {
    const fresh: Department = { ...dept, id: 'dept-' + generateId() };
    this.departments.push(fresh);
    this.save('dept_data', this.departments);
    this.writeAuditLog(dept.institutionId, userId, userName, role, 'Added Department', 'تم إضافة قسم جديد', `Created department ${fresh.name}.`, `تم إنشاء قسم ${fresh.name}.`, 'Data Change');
    return fresh;
  }
  updateDepartment(dept: Department, userId: string, userName: string, role: UserRole): void {
    this.departments = this.departments.map(d => d.id === dept.id ? dept : d);
    this.save('dept_data', this.departments);
    this.writeAuditLog(dept.institutionId, userId, userName, role, 'Updated Department', 'تحديث بيانات القسم', `Updated department ${dept.name}.`, `تم تحديث القسم ${dept.name}.`, 'Data Change');
  }
  deleteDepartment(deptId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.departments = this.departments.filter(d => d.id !== deptId);
    this.save('dept_data', this.departments);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Department', 'حذف قسم', `Removed department ID: ${deptId}.`, `تم حذف القسم ذو الرمز: ${deptId}.`, 'Data Change');
  }

  // --- Students ---
  getStudents(institutionId: string): Student[] {
    return this.students.filter(s => s.institutionId === institutionId);
  }
  addStudent(std: Omit<Student, 'id'>, userId: string, userName: string, role: UserRole): Student {
    const fresh: Student = { ...std, id: 'std-' + generateId() };
    this.students.push(fresh);
    this.save('student_data', this.students);
    this.writeAuditLog(std.institutionId, userId, userName, role, 'Registered Student', 'تم تسجيل طالب جديد', `Enrolled student ${fresh.fullName}.`, `تم قيد الطالب ${fresh.fullName}.`, 'Data Change');
    return fresh;
  }
  updateStudent(std: Student, userId: string, userName: string, role: UserRole): void {
    this.students = this.students.map(s => s.id === std.id ? std : s);
    this.save('student_data', this.students);
    this.writeAuditLog(std.institutionId, userId, userName, role, 'Updated Student Profile', 'تحديث ملف الطالب', `Updated profile of ${std.fullName}.`, `تم تحديث ملف الطالب ${std.fullName}.`, 'Data Change');
  }
  deleteStudent(stdId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.students = this.students.filter(s => s.id !== stdId);
    this.save('student_data', this.students);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Student Profile', 'حذف ملف طالب', `Removed student ID: ${stdId}.`, `تم حذف الطالب ذو الرمز: ${stdId}.`, 'Data Change');
  }

  // --- Lecturers ---
  getLecturers(institutionId: string): Lecturer[] {
    return this.lecturers.filter(l => l.institutionId === institutionId);
  }
  addLecturer(lect: Omit<Lecturer, 'id'>, userId: string, userName: string, role: UserRole): Lecturer {
    const fresh: Lecturer = { ...lect, id: 'lect-' + generateId() };
    this.lecturers.push(fresh);
    this.save('lecturer_data', this.lecturers);
    this.writeAuditLog(lect.institutionId, userId, userName, role, 'Registered Lecturer', 'تم تسجيل عضو هيئة تدريس', `Added lecturer ${fresh.name}.`, `تمت إضافة المحاضر ${fresh.name}.`, 'Data Change');
    return fresh;
  }
  updateLecturer(lect: Lecturer, userId: string, userName: string, role: UserRole): void {
    this.lecturers = this.lecturers.map(l => l.id === lect.id ? lect : l);
    this.save('lecturer_data', this.lecturers);
    this.writeAuditLog(lect.institutionId, userId, userName, role, 'Updated Lecturer Profile', 'تحديث ملف المحاضر', `Updated profile of ${lect.name}.`, `تم تحديث ملف المحاضر ${lect.name}.`, 'Data Change');
  }
  deleteLecturer(lectId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.lecturers = this.lecturers.filter(l => l.id !== lectId);
    this.save('lecturer_data', this.lecturers);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Lecturer Profile', 'حذف ملف محاضر', `Removed lecturer ID: ${lectId}.`, `تم حذف ملف المحاضر ذو الرمز: ${lectId}.`, 'Data Change');
  }

  // --- Quality Objectives ---
  getQualityObjectives(institutionId: string): QualityObjective[] {
    return this.qualityObjectives.filter(q => q.institutionId === institutionId);
  }
  addQualityObjective(qo: Omit<QualityObjective, 'id'>, userId: string, userName: string, role: UserRole): QualityObjective {
    const fresh: QualityObjective = { ...qo, id: 'qo-' + generateId() };
    this.qualityObjectives.push(fresh);
    this.save('qual_obj_data', this.qualityObjectives);
    this.writeAuditLog(qo.institutionId, userId, userName, role, 'Created Quality Objective', 'إنشاء هدف جودة', `Objective "${fresh.title}" registered.`, `تم تسجيل هدف الجودة "${fresh.title}".`, 'Data Change');
    return fresh;
  }
  updateQualityObjective(qo: QualityObjective, userId: string, userName: string, role: UserRole): void {
    this.qualityObjectives = this.qualityObjectives.map(q => q.id === qo.id ? qo : q);
    this.save('qual_obj_data', this.qualityObjectives);
    this.writeAuditLog(qo.institutionId, userId, userName, role, 'Updated Quality Objective', 'تحديث هدف الجودة', `Updated objective "${qo.title}".`, `تم تحديث هدف الجودة "${qo.title}".`, 'Data Change');
  }
  deleteQualityObjective(qoId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.qualityObjectives = this.qualityObjectives.filter(q => q.id !== qoId);
    this.save('qual_obj_data', this.qualityObjectives);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Quality Objective', 'حذف هدف جودة', `Removed objective ID: ${qoId}.`, `تم حذف هدف الجودة ذو الرمز: ${qoId}.`, 'Data Change');
  }

  // --- Student Evaluations ---
  getStudentEvaluations(institutionId: string): StudentEvaluation[] {
    return this.studentEvaluations.filter(s => s.institutionId === institutionId);
  }
  addStudentEvaluation(se: Omit<StudentEvaluation, 'id'>): StudentEvaluation {
    const fresh: StudentEvaluation = { ...se, id: 'se-' + generateId() };
    this.studentEvaluations.push(fresh);
    this.save('student_eval_data', this.studentEvaluations);
    return fresh;
  }

  // --- Lecturer Self Evaluations ---
  getLecturerSelfEvaluations(institutionId: string): LecturerSelfEvaluation[] {
    return this.lecturerSelfEvaluations.filter(l => l.institutionId === institutionId);
  }
  addLecturerSelfEvaluation(lse: Omit<LecturerSelfEvaluation, 'id'>, userId: string, userName: string, role: UserRole): LecturerSelfEvaluation {
    const fresh: LecturerSelfEvaluation = { ...lse, id: 'lse-' + generateId() };
    this.lecturerSelfEvaluations.push(fresh);
    this.save('lecturer_self_data', this.lecturerSelfEvaluations);
    this.writeAuditLog(lse.institutionId, userId, userName, role, 'Submitted Self Evaluation', 'تقديم تقييم ذاتي للمحاضر', `Self evaluation submitted by ${lse.lecturerName}.`, `تم تقديم التقييم الذاتي من قبل ${lse.lecturerName}.`, 'Data Change');
    return fresh;
  }

  // --- Peer Reviews ---
  getPeerReviews(institutionId: string): PeerReview[] {
    return this.peerReviews.filter(p => p.institutionId === institutionId);
  }
  addPeerReview(pr: Omit<PeerReview, 'id'>, userId: string, userName: string, role: UserRole): PeerReview {
    const fresh: PeerReview = { ...pr, id: 'pr-' + generateId() };
    this.peerReviews.push(fresh);
    this.save('peer_review_data', this.peerReviews);
    this.writeAuditLog(pr.institutionId, userId, userName, role, 'Submitted Peer Review', 'تقديم تقييم الأقران', `Peer review created for ${pr.revieweeName}.`, `تم إنشاء تقييم الأقران للمحاضر ${pr.revieweeName}.`, 'Data Change');
    return fresh;
  }
  updatePeerReviewStatus(prId: string, status: PeerReview['status'], arabicStatus: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.peerReviews = this.peerReviews.map(p => p.id === prId ? { ...p, status, arabicStatus } : p);
    this.save('peer_review_data', this.peerReviews);
    this.writeAuditLog(instId, userId, userName, role, 'Approved Peer Review', 'اعتماد تقييم الأقران', `Review ID: ${prId} marked as ${status}.`, `تم وضع علامة على تقييم الأقران ${prId} كـ ${status}.`, 'Data Change');
  }

  // --- External Reviews ---
  getExternalReviews(institutionId: string): ExternalReview[] {
    return this.externalReviews.filter(e => e.institutionId === institutionId);
  }
  addExternalReview(er: Omit<ExternalReview, 'id'>, userId: string, userName: string, role: UserRole): ExternalReview {
    const fresh: ExternalReview = { ...er, id: 'er-' + generateId() };
    this.externalReviews.push(fresh);
    this.save('external_review_data', this.externalReviews);
    this.writeAuditLog(er.institutionId, userId, userName, role, 'Submitted External Review', 'تقديم تقرير التدقيق الخارجي', `External evaluation for ${er.targetName} recorded.`, `تم تسجيل التقييم الخارجي لـ ${er.targetName}.`, 'Data Change');
    return fresh;
  }

  // --- Accreditation Standards ---
  getAccreditationStandards(institutionId: string): AccreditationStandard[] {
    return this.accreditationStandards.filter(a => a.institutionId === institutionId);
  }
  addAccreditationStandard(as: Omit<AccreditationStandard, 'id'>, userId: string, userName: string, role: UserRole): AccreditationStandard {
    const fresh: AccreditationStandard = { ...as, id: 'as-' + generateId() };
    this.accreditationStandards.push(fresh);
    this.save('accred_std_data', this.accreditationStandards);
    this.writeAuditLog(as.institutionId, userId, userName, role, 'Added Accreditation Standard', 'إضافة معيار اعتماد', `Standard "${as.title}" created.`, `تم إنشاء المعيار "${as.title}".`, 'Data Change');
    return fresh;
  }
  updateAccreditationStandard(as: AccreditationStandard, userId: string, userName: string, role: UserRole): void {
    this.accreditationStandards = this.accreditationStandards.map(a => a.id === as.id ? as : a);
    this.save('accred_std_data', this.accreditationStandards);
    this.writeAuditLog(as.institutionId, userId, userName, role, 'Updated Accreditation Standard', 'تحديث معيار الاعتماد', `Standard "${as.title}" updated.`, `تم تحديث المعيار "${as.title}".`, 'Data Change');
  }

  // --- Complaints Suggestions ---
  getComplaintsSuggestions(institutionId: string): ComplaintSuggestion[] {
    return this.complaintsSuggestions.filter(c => c.institutionId === institutionId);
  }
  addComplaintSuggestion(cs: Omit<ComplaintSuggestion, 'id'>): ComplaintSuggestion {
    const fresh: ComplaintSuggestion = { ...cs, id: 'complaint-' + generateId() };
    this.complaintsSuggestions.push(fresh);
    this.save('complaint_data', this.complaintsSuggestions);
    return fresh;
  }
  updateComplaintSuggestion(cs: ComplaintSuggestion, userId: string, userName: string, role: UserRole): void {
    this.complaintsSuggestions = this.complaintsSuggestions.map(c => c.id === cs.id ? cs : c);
    this.save('complaint_data', this.complaintsSuggestions);
    this.writeAuditLog(cs.institutionId, userId, userName, role, 'Updated Complaint/Suggestion', 'تحديث الشكوى/المقترح', `Complaint ID: ${cs.id} status is now ${cs.status}.`, `تم تغيير حالة الشكوى ${cs.id} إلى ${cs.status}.`, 'Data Change');
  }

  // --- Internal Audits ---
  getInternalAudits(institutionId: string): InternalAudit[] {
    return this.internalAudits.filter(i => i.institutionId === institutionId);
  }
  addInternalAudit(ia: Omit<InternalAudit, 'id'>, userId: string, userName: string, role: UserRole): InternalAudit {
    const fresh: InternalAudit = { ...ia, id: 'audit-' + generateId() };
    this.internalAudits.push(fresh);
    this.save('internal_audit_data', this.internalAudits);
    this.writeAuditLog(ia.institutionId, userId, userName, role, 'Added Audit Plan', 'تم إضافة خطة تدقيق داخلي', `Audit "${fresh.planTitle}" logged.`, `تم تسجيل خطة التدقيق الداخلي "${fresh.planTitle}".`, 'Data Change');
    return fresh;
  }
  updateInternalAudit(ia: InternalAudit, userId: string, userName: string, role: UserRole): void {
    this.internalAudits = this.internalAudits.map(i => i.id === ia.id ? ia : i);
    this.save('internal_audit_data', this.internalAudits);
    this.writeAuditLog(ia.institutionId, userId, userName, role, 'Updated Audit Plan', 'تحديث خطة تدقيق داخلي', `Audit "${ia.planTitle}" updated status: ${ia.status}.`, `تم تحديث خطة التدقيق الداخلي "${ia.planTitle}" الحالة: ${ia.status}.`, 'Data Change');
  }

  // --- Risk Register ---
  getRiskItems(institutionId: string): RiskItem[] {
    return this.riskItems.filter(r => r.institutionId === institutionId);
  }
  addRiskItem(rk: Omit<RiskItem, 'id'>, userId: string, userName: string, role: UserRole): RiskItem {
    const fresh: RiskItem = { ...rk, id: 'rk-' + generateId() };
    this.riskItems.push(fresh);
    this.save('risk_data', this.riskItems);
    this.writeAuditLog(rk.institutionId, userId, userName, role, 'Logged Risk Issue', 'تسجيل خطر في السجل', `Risk "${fresh.title}" added with likelihood ${fresh.likelihood} & impact ${fresh.impact}.`, `تمت إضافة خطر "${fresh.title}" باحتمالية ${fresh.likelihood} وتأثير ${fresh.impact}.`, 'Data Change');
    return fresh;
  }
  updateRiskItem(rk: RiskItem, userId: string, userName: string, role: UserRole): void {
    this.riskItems = this.riskItems.map(r => r.id === rk.id ? rk : r);
    this.save('risk_data', this.riskItems);
    this.writeAuditLog(rk.institutionId, userId, userName, role, 'Updated Risk Record', 'تحديث سجل خطر', `Risk "${rk.title}" set status to ${rk.status}.`, `تم تغيير حالة الخطر "${rk.title}" إلى ${rk.status}.`, 'Data Change');
  }
  deleteRiskItem(rkId: string, instId: string, userId: string, userName: string, role: UserRole): void {
    this.riskItems = this.riskItems.filter(r => r.id !== rkId);
    this.save('risk_data', this.riskItems);
    this.writeAuditLog(instId, userId, userName, role, 'Deleted Risk Item', 'حذف خطر', `Removed risk ID: ${rkId}.`, `تم حذف خطر ذو الرمز: ${rkId}.`, 'Data Change');
  }

  // --- CAPA Items ---
  getCapaItems(institutionId: string): CapaItem[] {
    return this.capaItems.filter(c => c.institutionId === institutionId);
  }
  addCapaItem(cp: Omit<CapaItem, 'id'>, userId: string, userName: string, role: UserRole): CapaItem {
    const fresh: CapaItem = { ...cp, id: 'cp-' + generateId() };
    this.capaItems.push(fresh);
    this.save('capa_data', this.capaItems);
    this.writeAuditLog(cp.institutionId, userId, userName, role, 'Added CAPA Action', 'إضافة إجراء تصحيحي/وقائي', `CAPA plan "${fresh.title}" created.`, `تم إنشاء خطة الإجراءات "${fresh.title}".`, 'Data Change');
    return fresh;
  }
  updateCapaItem(cp: CapaItem, userId: string, userName: string, role: UserRole): void {
    this.capaItems = this.capaItems.map(c => c.id === cp.id ? cp : c);
    this.save('capa_data', this.capaItems);
    this.writeAuditLog(cp.institutionId, userId, userName, role, 'Updated CAPA Progress', 'تحديث إجراء تصحيحي/وقائي', `CAPA "${cp.title}" progress set to ${cp.progress}%.`, `تم تعيين تقدم خطة الإجراءات "${cp.title}" إلى ${cp.progress}%.`, 'Data Change');
  }

  // --- Document Items ---
  getDocumentItems(institutionId: string): DocumentItem[] {
    return this.documentItems.filter(d => d.institutionId === institutionId);
  }
  addDocumentItem(doc: Omit<DocumentItem, 'id'>, userId: string, userName: string, role: UserRole): DocumentItem {
    const fresh: DocumentItem = { ...doc, id: 'doc-' + generateId() };
    this.documentItems.push(fresh);
    this.save('doc_data', this.documentItems);
    this.writeAuditLog(doc.institutionId, userId, userName, role, 'Uploaded Document', 'تحميل مستند للمستودع', `Document "${fresh.title}" version ${fresh.version} added.`, `تمت إضافة مستند "${fresh.title}" إصدار ${fresh.version}.`, 'Data Change');
    return fresh;
  }
  updateDocumentItem(doc: DocumentItem, userId: string, userName: string, role: UserRole): void {
    this.documentItems = this.documentItems.map(d => d.id === doc.id ? doc : d);
    this.save('doc_data', this.documentItems);
    this.writeAuditLog(doc.institutionId, userId, userName, role, 'Updated Document details', 'تحديث مستند في المستودع', `Document "${doc.title}" marked status ${doc.status}.`, `تم تحديث مستند "${doc.title}" الحالة: ${doc.status}.`, 'Data Change');
  }

  // --- Announcements ---
  getAnnouncements(institutionId: string): Announcement[] {
    return this.announcements.filter(a => a.institutionId === institutionId);
  }
  addAnnouncement(an: Omit<Announcement, 'id'>, userId: string, userName: string, role: UserRole): Announcement {
    const fresh: Announcement = { ...an, id: 'an-' + generateId() };
    this.announcements.unshift(fresh);
    this.save('announcement_data', this.announcements);
    this.writeAuditLog(an.institutionId, userId, userName, role, 'Created Announcement', 'نشر إعلان جديد', `Announcement "${fresh.title}" published.`, `تم نشر الإعلان "${fresh.title}".`, 'Data Change');
    return fresh;
  }

  // --- Calendar Events ---
  getCalendarEvents(institutionId: string): CalendarEvent[] {
    return this.calendarEvents.filter(c => c.institutionId === institutionId);
  }
  addCalendarEvent(cal: Omit<CalendarEvent, 'id'>, userId: string, userName: string, role: UserRole): CalendarEvent {
    const fresh: CalendarEvent = { ...cal, id: 'cal-' + generateId() };
    this.calendarEvents.push(fresh);
    this.save('calendar_event_data', this.calendarEvents);
    this.writeAuditLog(cal.institutionId, userId, userName, role, 'Scheduled Event', 'جدولة حدث جديد', `Calendar event "${fresh.title}" created.`, `تم إنشاء حدث التقويم "${fresh.title}".`, 'Data Change');
    return fresh;
  }

  clearDatabase(): void {
    localStorage.removeItem('saas_quality_inst_data');
    localStorage.removeItem('saas_quality_user_data');
    localStorage.removeItem('saas_quality_kpi_data');
    localStorage.removeItem('saas_quality_program_data');
    localStorage.removeItem('saas_quality_course_data');
    localStorage.removeItem('saas_quality_actionplan_data');
    localStorage.removeItem('saas_quality_report_data');
    localStorage.removeItem('saas_quality_task_data');
    localStorage.removeItem('saas_quality_notification_data');
    localStorage.removeItem('saas_quality_audit_data');
    localStorage.removeItem('saas_quality_faculty_data');
    localStorage.removeItem('saas_quality_dept_data');
    localStorage.removeItem('saas_quality_student_data');
    localStorage.removeItem('saas_quality_lecturer_data');
    localStorage.removeItem('saas_quality_qual_obj_data');
    localStorage.removeItem('saas_quality_student_eval_data');
    localStorage.removeItem('saas_quality_lecturer_self_data');
    localStorage.removeItem('saas_quality_peer_review_data');
    localStorage.removeItem('saas_quality_external_review_data');
    localStorage.removeItem('saas_quality_accred_std_data');
    localStorage.removeItem('saas_quality_complaint_data');
    localStorage.removeItem('saas_quality_internal_audit_data');
    localStorage.removeItem('saas_quality_risk_data');
    localStorage.removeItem('saas_quality_capa_data');
    localStorage.removeItem('saas_quality_doc_data');
    localStorage.removeItem('saas_quality_announcement_data');
    localStorage.removeItem('saas_quality_calendar_event_data');
    this.loadAll();
  }
}

export const dbService = new LocalDatabaseEngine();
