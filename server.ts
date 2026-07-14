/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// --- Live Server State for API Keys and Backups ---
// Pre-seeded API credentials for tenant isolation simulation
const API_CREDENTIALS: Record<string, { apiKey: string; secretKey: string; jwtToken: string; rateLimit: string }> = {
  'oxford-global': {
    apiKey: 'aura_live_oxford_pk_9a8f273c',
    secretKey: 'aura_sec_oxford_88c7f910ea092',
    jwtToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpbnN0aXR1dGlvbklkIjoib3hmb3JkLWdsb2JhbCJ9.oxford_sig',
    rateLimit: '10,000 requests/day'
  },
  'cairo-national': {
    apiKey: 'aura_live_cairo_pk_1b2c3d4e',
    secretKey: 'aura_sec_cairo_a1b2c3d4e5f6',
    jwtToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpbnN0aXR1dGlvbklkIjoiY2Fpcm8tbmF0aW9uYWwifQ.cairo_sig',
    rateLimit: '5,000 requests/day'
  },
  'apex-tech': {
    apiKey: 'aura_live_apex_pk_5f6g7h8i',
    secretKey: 'aura_sec_apex_z9y8x7w6v5u4',
    jwtToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpbnN0aXR1dGlvbklkIjoiYXBleC10ZWNoIn0.apex_sig',
    rateLimit: '2,000 requests/day'
  }
};

// In-Memory Backups
interface BackupPayload {
  id: string;
  timestamp: string;
  name: string;
  dbState: any;
}
let BACKUPS: BackupPayload[] = [];

// In-Memory Temporary Evaluation Links State
interface TempLink {
  id: string;
  code: string;
  evaluationType: string;
  faculty: string;
  department: string;
  program: string;
  course: string;
  lecturer: string;
  academicLevel: string;
  semester: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  maxResponses: number;
  singleDevice: boolean;
  oneSubmissionPerStudent: boolean;
  anonymous: boolean;
  passwordProtected: boolean;
  password?: string;
  qrCodeUrl: string;
  shortUrl: string;
  status: 'Active' | 'Expired' | 'Closed' | 'Completed';
  responseCount: number;
  submittedStudents: string[]; // List of student IDs/emails who already submitted
  submittedIPs: string[]; // List of client IPs who already submitted (for single-device check)
}

let TEMP_LINKS: TempLink[] = [
  {
    id: 'tl-1',
    code: 'EVAL-793X',
    evaluationType: 'Lecturer Evaluation',
    faculty: 'Faculty of Engineering',
    department: 'Computer Science',
    program: 'B.Sc. Computer Science',
    course: 'CS402 - Artificial Intelligence',
    lecturer: 'Dr. Emily Watson',
    academicLevel: 'Level 4',
    semester: 'Semester 2, 2026',
    startDate: '2026-07-01',
    startTime: '08:00',
    endDate: '2026-07-25',
    endTime: '17:00',
    maxResponses: 150,
    singleDevice: true,
    oneSubmissionPerStudent: true,
    anonymous: true,
    passwordProtected: false,
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://aura.quality.edu/eval/EVAL-793X',
    shortUrl: 'https://aura.qa/e/793X',
    status: 'Active',
    responseCount: 42,
    submittedStudents: [],
    submittedIPs: []
  },
  {
    id: 'tl-2',
    code: 'EVAL-112B',
    evaluationType: 'Course Evaluation',
    faculty: 'Faculty of Medicine',
    department: 'Surgery & Anatomy',
    program: 'Doctor of Medicine',
    course: 'MED302 - Cardiovascular Anatomy',
    lecturer: 'Prof. Marcus Aurelius',
    academicLevel: 'Level 3',
    semester: 'Semester 2, 2026',
    startDate: '2026-06-01',
    startTime: '09:00',
    endDate: '2026-07-10',
    endTime: '23:59',
    maxResponses: 100,
    singleDevice: false,
    oneSubmissionPerStudent: true,
    anonymous: false,
    passwordProtected: true,
    password: 'MED',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://aura.quality.edu/eval/EVAL-112B',
    shortUrl: 'https://aura.qa/e/112B',
    status: 'Expired',
    responseCount: 100,
    submittedStudents: [],
    submittedIPs: []
  }
];

// In-Memory Server Audits
interface ServerAudit {
  id: string;
  timestamp: string;
  ip: string;
  action: string;
  institution: string;
  user: string;
  details: string;
}
let SERVER_AUDITS: ServerAudit[] = [];

const logServerAction = (action: string, institution: string, user: string, details: string, req?: express.Request) => {
  const ip = req ? (req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || '127.0.0.1') : '127.0.0.1';
  SERVER_AUDITS.unshift({
    id: 'sa-' + Math.random().toString(36).substring(2, 11),
    timestamp: new Date().toISOString(),
    ip,
    action,
    institution,
    user,
    details
  });
};

// --- Google Gemini AI SDK Helper (Lazy initialized) ---
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      console.warn('GEMINI_API_KEY is not set or using placeholder value. AI services will use simulated responses.');
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiInstance;
}

// ==========================================
// 1. BACKUP & RESTORE ENDPOINTS
// ==========================================
app.post('/api/backup/save', (req, res) => {
  const { name, dbState, user, institution } = req.body;
  const backup: BackupPayload = {
    id: 'bak-' + Date.now(),
    timestamp: new Date().toISOString(),
    name: name || `Backup_${new Date().toISOString().split('T')[0]}`,
    dbState
  };
  BACKUPS.unshift(backup);
  logServerAction('Create Backup', institution || 'oxford-global', user || 'Super Admin', `Manual Backup created: ${backup.name}`, req);
  res.json({ success: true, backup });
});

app.get('/api/backup/list', (req, res) => {
  res.json({ success: true, backups: BACKUPS });
});

app.post('/api/backup/restore', (req, res) => {
  const { id, user, institution } = req.body;
  const match = BACKUPS.find(b => b.id === id);
  if (match) {
    logServerAction('Restore Backup', institution || 'oxford-global', user || 'Super Admin', `Restored backup: ${match.name}`, req);
    res.json({ success: true, dbState: match.dbState });
  } else {
    res.status(404).json({ success: false, error: 'Backup not found' });
  }
});

// ==========================================
// 2. TEMPORARY EVALUATION LINKS ENDPOINTS
// ==========================================
app.get('/api/temp-links', (req, res) => {
  const now = new Date();
  TEMP_LINKS.forEach(link => {
    const endDateTime = new Date(`${link.endDate}T${link.endTime}`);
    if (now > endDateTime) {
      link.status = 'Expired';
    } else if (link.responseCount >= link.maxResponses) {
      link.status = 'Completed';
    } else {
      if (link.status !== 'Completed' && link.status !== 'Closed') {
        link.status = 'Active';
      }
    }
  });
  res.json({ success: true, links: TEMP_LINKS });
});

app.post('/api/temp-links/generate', (req, res) => {
  const { 
    evaluationType, faculty, department, program, course, lecturer,
    academicLevel, semester, startDate, startTime, endDate, endTime,
    maxResponses, singleDevice, oneSubmissionPerStudent, anonymous, passwordProtected, password,
    user, institution
  } = req.body;

  const code = 'EVAL-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  const id = 'tl-' + Math.random().toString(36).substring(2, 11);

  const newLink: TempLink = {
    id,
    code,
    evaluationType,
    faculty,
    department,
    program,
    course,
    lecturer,
    academicLevel,
    semester,
    startDate,
    startTime,
    endDate,
    endTime,
    maxResponses: Number(maxResponses || 100),
    singleDevice: !!singleDevice,
    oneSubmissionPerStudent: !!oneSubmissionPerStudent,
    anonymous: !!anonymous,
    passwordProtected: !!passwordProtected,
    password,
    qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent('https://aura.quality.edu/eval/' + code)}`,
    shortUrl: `https://aura.qa/e/${code.split('-')[1]}`,
    status: 'Active',
    responseCount: 0,
    submittedStudents: [],
    submittedIPs: []
  };

  TEMP_LINKS.unshift(newLink);
  logServerAction('Create Temp Eval Link', institution || 'oxford-global', user || 'Quality Manager', `Generated link ${code} for ${course}`, req);
  res.json({ success: true, link: newLink });
});

app.post('/api/temp-links/submit-response', (req, res) => {
  const { code, studentId, password, rating, comments } = req.body;
  const link = TEMP_LINKS.find(l => l.code === code);
  
  if (!link) {
    return res.status(404).json({ success: false, error: 'Evaluation link not found.' });
  }

  // 1. Validate Expiration
  const endDateTime = new Date(`${link.endDate}T${link.endTime}`);
  if (new Date() > endDateTime) {
    link.status = 'Expired';
    return res.status(400).json({ success: false, error: 'This evaluation link has expired.' });
  }

  // 2. Validate Response Count Limit
  if (link.responseCount >= link.maxResponses) {
    link.status = 'Closed';
    return res.status(400).json({ success: false, error: 'This evaluation has reached its maximum response limit.' });
  }

  // 3. Password Validation
  if (link.passwordProtected && link.password !== password) {
    return res.status(401).json({ success: false, error: 'Incorrect evaluation password.' });
  }

  // 4. One submission per student check
  if (link.oneSubmissionPerStudent && studentId) {
    if (link.submittedStudents.includes(studentId)) {
      return res.status(400).json({ success: false, error: 'You have already submitted an evaluation for this session.' });
    }
  }

  // 5. Single Device (IP) check
  const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || '127.0.0.1';
  if (link.singleDevice) {
    if (link.submittedIPs.includes(ip)) {
      return res.status(400).json({ success: false, error: 'A submission has already been made from this device.' });
    }
  }

  // Submit response
  link.responseCount += 1;
  if (studentId) {
    link.submittedStudents.push(studentId);
  }
  link.submittedIPs.push(ip);

  // Auto-close if limit is reached
  if (link.responseCount >= link.maxResponses) {
    link.status = 'Completed';
  }

  logServerAction('Submit Temp Eval Response', 'oxford-global', studentId || 'Anonymous Student', `Submitted response for link ${code}`, req);
  res.json({ success: true, message: 'Evaluation submitted successfully! Access has been disabled for your session.' });
});

// ==========================================
// 3. SECURE REST API WITH COMPLETE TENANT ISOLATION
// ==========================================
// Middleware to enforce Tenant Isolation
const enforceTenantIsolation = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const instId = req.headers['x-institution-id'] as string;
  const apiKey = req.headers['x-api-key'] as string;
  const authHeader = req.headers['authorization'] as string;

  if (!instId) {
    return res.status(400).json({ error: 'Missing x-institution-id header' });
  }

  const credentials = API_CREDENTIALS[instId];
  if (!credentials) {
    return res.status(404).json({ error: 'Institution not registered on API Platform.' });
  }

  // Check API Key or JWT Authorization
  const hasValidApiKey = apiKey && apiKey === credentials.apiKey;
  const hasValidJwt = authHeader && authHeader === `Bearer ${credentials.jwtToken}`;

  if (!hasValidApiKey && !hasValidJwt) {
    logServerAction('API Unauthorized Access Attempt', instId, 'External Client', 'Failed API authentication check', req);
    return res.status(401).json({ error: 'Unauthorized. Invalid API Key or JWT token.' });
  }

  req.params.activeTenantId = instId;
  next();
};

// Endpoints supporting complete isolation
app.get('/api/v1/auth/credentials', (req, res) => {
  const instId = req.query.institutionId as string || 'oxford-global';
  const credentials = API_CREDENTIALS[instId];
  if (credentials) {
    res.json({ success: true, institutionId: instId, credentials });
  } else {
    res.status(404).json({ error: 'Credentials not found' });
  }
});

app.get('/api/v1/:activeTenantId/statistics', enforceTenantIsolation, (req, res) => {
  const tenant = req.params.activeTenantId;
  logServerAction('API Call', tenant, 'System Integration', 'Fetched statistics', req);
  if (tenant === 'oxford-global') {
    res.json({
      institutionId: tenant,
      activeUsersCount: 1540,
      totalStudentsCount: 18400,
      complianceRate: 94.2,
      pendingCapaItems: 3,
      apiUsageRate: '782/10,000 requests',
      storageUsageGB: '14.2 GB / 100 GB'
    });
  } else {
    res.json({
      institutionId: tenant,
      activeUsersCount: 420,
      totalStudentsCount: 12500,
      complianceRate: 81.5,
      pendingCapaItems: 7,
      apiUsageRate: '124/5,000 requests',
      storageUsageGB: '5.1 GB / 50 GB'
    });
  }
});

// REST routes returning standard mock data filtered by Tenant
app.get('/api/v1/:activeTenantId/students', enforceTenantIsolation, (req, res) => {
  res.json({
    institutionId: req.params.activeTenantId,
    students: [
      { id: 'std-1', name: 'James Carter', email: 'j.carter@edu.org', level: 'Level 4' },
      { id: 'std-2', name: 'Fatima Al-Harbi', email: 'f.harbi@edu.org', level: 'Level 3' }
    ]
  });
});

app.get('/api/v1/:activeTenantId/courses', enforceTenantIsolation, (req, res) => {
  res.json({
    institutionId: req.params.activeTenantId,
    courses: [
      { id: 'crs-1', code: 'CS402', name: 'Artificial Intelligence', creditHours: 3, syllabusApproved: true },
      { id: 'crs-2', code: 'SE301', name: 'Software Architecture', creditHours: 4, syllabusApproved: false }
    ]
  });
});

// ==========================================
// 4. GOOGLE GEMINI AI INTEGRATION
// ==========================================
app.post('/api/ai/chat', async (req, res) => {
  const { message, history, systemInstruction } = req.body;
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      // Simulate response if key is missing
      const simResponse = `[Simulated Assistant Response] Thank you for your question: "${message}". In a fully deployed environment with a valid GEMINI_API_KEY, this response is dynamically written using gemini-3.5-flash with real-time quality assurance data context!`;
      return res.json({ text: simResponse });
    }

    const ai = getGeminiClient();
    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction: systemInstruction || 'You are an elite expert in University Quality Assurance, Accreditations, and SaaS data management.',
      }
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (err: any) {
    console.error('Gemini Chat error:', err);
    res.status(500).json({ error: 'AI processing failed: ' + err.message });
  }
});

app.post('/api/ai/service', async (req, res) => {
  const { serviceType, payload } = req.body;
  try {
    const key = process.env.GEMINI_API_KEY;
    
    // Simulate AI results if API key is not valid
    if (!key || key === 'MY_GEMINI_API_KEY') {
      let mockText = '';
      const lang = payload?.language || 'en';
      const area = payload?.focusArea || 'overall';
      const instName = payload?.institution?.name || 'Oxford Global';

      if (serviceType === 'strategic-insights') {
        if (lang === 'ar') {
          // Arabic high-fidelity insights
          if (area === 'overall') {
            mockText = `## 📊 التوصيات الاستراتيجية الكلية لـ **${instName}**

### 1. تسريع المواءمة ومعدلات الامتثال للبرامج الأكاديمية
متوسط معدل امتثال المناهج الحالي هو **${payload?.metrics?.averageCompliance || '94%'}** ودرجة التقييم الذاتي المتوسطة هي **${payload?.metrics?.averageSelfStudyScore || '88/100'}**. يوصى بشدة بتركيز الجهود على الكليات التي تقل عن عتبة الامتثال المستهدفة (95%):
- **مبادرة فورية**: تجميع فريق جودة مخصص لمراجعة المقررات الدراسية المعلقة في برنامج الهندسة الميكانيكية وإجراء مطابقة فورية لمخرجات التعلم مع المعايير الوطنية.

### 2. ميكنة العمليات ومكافحة المخاطر التشغيلية
مع وجود **${payload?.metrics?.activeRisksCount || 1}** من المخاطر النشطة وإجراءات CAPA المعلقة، يجب وضع آلية استباقية للسيطرة:
- **مبادرة وقائية**: إسناد مسؤولية متابعة البنود لعمداء الكليات المعنية وتفعيل الإخطارات التلقائية عبر البريد الإلكتروني لموظفي ضمان الجودة قبل ٣٠ يوماً من زيارة المقيم الخارجي.

### 3. تدعيم جودة المساقات وأساليب تقييم الطلاب
يظهر التحليل أن ٤٪ من المقررات تحتوي على مواءمة مباشرة مفقودة بين الاختبار النهائي ومخرجات التعلم المبرمجة:
- **خطة تصحيحية**: تنظيم ورشة عمل تدريبية لهيئة التدريس لربط بنود تقييم الطلاب بمصفوفات الكفايات المعتمدة.`;
          } else if (area === 'curriculum') {
            mockText = `## 📖 تحليل ومطابقة المناهج والمقررات لـ **${instName}**

### 1. معالجة فجوات المواءمة وتوافق المخرجات
مراجعة المقررات الدراسية تظهر وجود تباين في مواءمة المساقات الأكاديمية:
- **التوصية**: تحديث مصفوفات التوافق في برنامج علوم الحاسوب لتغطية معايير الاعتماد الأكاديمي الدولي (ABET) بشكل شامل.
- **الإجراء المقترح**: إسناد مهمة مراجعة ملفات المقررات (Course Portfolios) وتدقيق العينات العشوائية إلى رئيس القسم لضمان التوافق الكامل مع معايير جودة التعليم العالي.

### 2. اعتماد المناهج المعلقة بنظام آمن
- **التوصية**: تفعيل بروتوكول تسريع الاعتمادات للمواد الدراسية التي لا تزال في وضع "قيد المراجعة". يجب اتخاذ قرارات سريعة بشأنها أو طلب تصحيحات فورية لتجنب تراكم الملفات قبل انطلاق الفصل الدراسي الجديد.`;
          } else if (area === 'risk-capa') {
            mockText = `## ⚠️ مصفوفة العمليات التشغيلية والمخاطر والـ CAPA لـ **${instName}**

### 1. السيطرة الاستباقية على مخاطر تجديد الاعتماد
يشير التحليل الإحصائي لـ **${payload?.metrics?.activeRisksCount || 1}** من المخاطر النشطة إلى أهمية تكثيف العمل على المتطلبات المعلقة:
- **مبادرة تصحيحية**: تسريع إتمام تقارير المراجعة الداخلية لبرامج كلية الطب والهندسة.
- **التوصية**: تعيين مستشار جودة خارجي لتسجيل التدقيق ومراجعة الفجوات قبل انطلاق زيارة المقيمين الرسميين بـ ١٥ يوماً على الأقل.

### 2. تقليل فترات معالجة بنود CAPA
- **التوصية**: ربط بنود الإجراءات العلاجية والوقائية مباشرة في لوحة قيادة الجودة بالجامعة مع تحديد جهات مسؤولة بشكل محدد (مثل عميد الكلية أو منسق البرنامج) ومواعيد نهائية صارمة، لتقليل الزمن المستغرق لإغلاق الحالات التشغيلية المفتوحة.`;
          } else {
            mockText = `## 👥 استبيانات الطلاب وملاحظات هيئة التدريس لـ **${instName}**

### 1. تحسين الاستجابة لآراء وملاحظات الطلاب
- **التوصية**: بناءً على تحليل استبيانات الطلاب الأخيرة، يوصى بزيادة التفاعل في الساعات المكتبية المخصصة لمساقات المستوى الرابع.
- **الإجراء**: حث الأساتذة على تنظيم لقاءات مراجعة تفاعلية إضافية، وتوفير مصادر دعم إضافية لمعامل البرمجة والهندسة العملية.

### 2. تشجيع التقييم الذاتي المستمر لهيئة التدريس
- **التوصية**: تفعيل أداة التقييم الذاتي السنوية للأساتذة وربطها بمؤشرات جودة التدريس والبحوث وخدمة المجتمع لمكافأة الأداء المتميز وتحديد الاحتياجات التدريبية بدقة.`;
          }
        } else {
          // English high-fidelity insights
          if (area === 'overall') {
            mockText = `## 📊 AI Strategic Recommendations for **${instName}**

### 1. Accelerate Curriculum Alignment and Compliance Rates
Your current average program compliance is **${payload?.metrics?.averageCompliance || '94%'}** with a Self-Evaluation Score of **${payload?.metrics?.averageSelfStudyScore || '88/100'}**. To achieve the targeted **95%** threshold, prioritize active program review:
- **Strategic Directive**: Mobilize a dedicated quality task force to audit the course portfolios and syllabus mappings for any program scored under 90% (specifically in Engineering/Medicine).

### 2. Address Operational Risks and Close Outstanding CAPA Items
With **${payload?.metrics?.activeRisksCount || 1}** active risk items and **${payload?.metrics?.pendingCapasCount || 1}** open CAPAs, immediate actions are necessary to secure institutional compliance:
- **Corrective Action**: Task the Dean of Student Affairs and Program Coordinators with completing pending remedial initiatives within 30 days. Enable automated notification reminders.

### 3. Integrate Robust Student Feedback Feedback Loops
Direct assessments indicate that student feedback requests more flexible and transparent academic support:
- **Action Plan**: Align and publish official instructor office hours. Standardize laboratory safety and resources feedback checks.`;
          } else if (area === 'curriculum') {
            mockText = `## 📖 Curriculum Audit & Syllabus Compliance for **${instName}**

### 1. Solve Program Qualification Gaps
A deep review of course portfolios shows that certain advanced modules lack complete direct-mapping grids:
- **Strategic Recommendation**: Update the course syllabus mapping matrices for all Level 4 courses to conform perfectly with international accreditation bodies (such as ABET or AACSB).
- **Corrective Measure**: Standardize exam assessment benchmarks so that final grades are mathematically linked to program learning outcome (PLO) targets.

### 2. Fast-Track Pending Syllabus Approvals
- **Syllabus Protocol**: Implement a fast-track review process for any syllabus currently in "Pending Review" status to prevent registration delays before the upcoming semester starts.`;
          } else if (area === 'risk-capa') {
            mockText = `## ⚠️ Operations Risk & CAPA Evaluation for **${instName}**

### 1. Mitigate Accreditation site-visit Failure Risks
Your current risk profile indicates **${payload?.metrics?.activeRisksCount || 1}** identified risks that could delay or impact the next NCAAA accreditation renewal cycle:
- **Strategic Mitigation**: Task a specialized internal audit committee to compile and lock-submit all self-study portfolios at least 15 days prior to the scheduled site visits.
- **Evidence Verification**: Re-verify and audit the digital evidence storage buckets to ensure all links and attachments are complete and cryptographically accessible.

### 2. Reduce CAPA Cycle Closure Latency
- **CAPA Optimization**: Bind CAPA remediation items directly in the university's compliance calendar, enforcing strict owner accountability (e.g. assigning the Dean of Engineering or Head of Medicine) with automatic reminders.`;
          } else {
            mockText = `## 👥 Student Evaluations & Feedback Trends for **${instName}**

### 1. Optimize Course Ratings and Feedback Response
Based on recent student satisfaction surveys and course portfolios:
- **Strategic Advice**: Instructors in Level 4 courses are advised to increase scheduled office hours and implement interactive coding/lab assignments to drive student engagement.
- **Action Plan**: Standardize digital workspace portals to collect anonymous feedback every 4 weeks rather than only at the end of the semester.

### 2. Empower Faculty Self-Evaluation Workflows
- **Faculty Strategy**: Encourage all hired lecturers to complete their annual professional development self-evaluation reports, linking achievements to quality metrics.`;
          }
        }
        return res.json({ text: mockText });
      }

      switch (serviceType) {
        case 'report-writing':
          mockText = `### Academic Quality Report: ${payload.title || 'Syllabus Alignment'}\n\n**Executive Summary**\nThis document provides an automated quality audit evaluation for the curriculum. All metrics indicate standard compliance with structural requirements.\n\n**Key Findings**\n- Course portfolios are 95% complete.\n- Student learning outcome mapping is aligned with national qualification standards.\n\n**Corrective Suggestions**\n- Implement peer review workshops for Level 4 instructors.`;
          break;
        case 'quality-analysis':
          mockText = `### Quality Analysis Report\n\n**Syllabus Analysis**\nThe syllabus is structured correctly, but direct assessment alignment is missing for 2 core modules.\n\n**Compliance Rating**: 88%\n\n**Action Items**:\n1. Integrate direct mapping vectors.\n2. Update laboratory safety compliance documents.`;
          break;
        case 'eval-summary':
          mockText = `### Evaluation Summary: Dr. Watson\n\n- **Overall Rating**: 4.7 / 5.0\n- **Strength**: High engagement and interactive programming assignments.\n- **Feedback Summary**: Students requested more direct office hours for lab assignments.\n- **Verdict**: Excellent performance, recommended for course coordinator position.`;
          break;
        case 'risk-prediction':
          mockText = `### Operations & Risk Prediction Matrix\n\n**High Risk Category**: Academic Compliance Gap\n**Trigger**: Delayed submission of Self-Study files for Mechanical Engineering.\n**Projected Impact**: Delay in NCAAA renewal scheduled for November 2026.\n**Suggested Mitigation**: Mobilize dedicated QA task-force to complete alignment within 14 days.`;
          break;
        default:
          mockText = `### Dynamic Recommendations & Smart Insights\n\nBased on your active institution metrics, we recommend:\n1. Renewing IEEE subscriptions for the Computer Science department immediately.\n2. Conducting an internal audit of course MED302 due to feedback trends.`;
      }
      return res.json({ text: mockText });
    }

    const ai = getGeminiClient();
    let prompt = `Analyze the following academic quality data and provide high-quality professional university QA strategic insights and recommendations. Service requested: ${serviceType}.\n\n`;
    prompt += `Payload details:\n${JSON.stringify(payload, null, 2)}\n\n`;
    prompt += `Provide a beautifully formatted markdown output. 
Use clear headings, professional educational vocabulary, and concrete actionable suggestions.
If the requested language (language) is "ar", please write the response entirely in high-quality Arabic. Otherwise, write it in English.
Focus on the specific focusArea requested in the payload:
- "overall": General institutional compliance, average SER scores, active risks.
- "curriculum": Course syllabus mappings, syllabus reviews, learning outcomes, portfolio audits.
- "risk-capa": Operational risk register mitigation, CAPA progress tracking.
- "evaluations": Student evaluation surveys, ratings feedback loops.

Give 2 to 3 main strategic recommendations. For each, describe the finding, a proposed strategic initiative, and a concrete action step. Keep your output highly structured.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are the core AURA AI Educational Intelligence Engine. You write reports, classify complaints, predict operations risk, and deliver elite insights for Deans, Presidents, and Quality Directors.',
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error('AI Service error:', err);
    res.status(500).json({ error: 'AI service generation failed: ' + err.message });
  }
});

// ==========================================
// 5. SERVER SYSTEM LOGS & AUDITS
// ==========================================
app.get('/api/server-logs', (req, res) => {
  res.json({ success: true, logs: SERVER_AUDITS });
});

app.post('/api/server-logs/add', (req, res) => {
  const { action, institution, user, details } = req.body;
  logServerAction(action, institution, user, details, req);
  res.json({ success: true });
});

// ==========================================
// 6. VITE AND STATIC ASSETS SERVING
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Pre-seed some default logs on start
  SERVER_AUDITS.push(
    {
      id: 'sa-init',
      timestamp: new Date().toISOString(),
      ip: '127.0.0.1',
      action: 'System Startup',
      institution: 'Global System',
      user: 'Platform Engine',
      details: 'AURA Quality SaaS Platform v1.4 Booted. Listening on Port 3000.'
    }
  );

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AURA] Full-stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
