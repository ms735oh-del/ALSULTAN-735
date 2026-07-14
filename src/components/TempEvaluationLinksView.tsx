/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Link2,
  Plus,
  QrCode,
  Users,
  Clock,
  Lock,
  Unlock,
  CheckCircle,
  AlertTriangle,
  X,
  FileCheck,
  Send,
  UserCheck,
  Eye
} from 'lucide-react';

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
}

export const TempEvaluationLinksView: React.FC = () => {
  const { language, activeInstitution, lecturers } = useApp();
  const [links, setLinks] = useState<TempLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'admin' | 'student'>('admin');

  // Fallback default lecturers if none exist in active context
  const defaultLecturers = [
    { id: 'l1', name: 'Dr. Emily Watson', arabicName: 'د. إيميلي واتسون' },
    { id: 'l2', name: 'Dr. Alistair Vance', arabicName: 'د. أليستير فانس' },
    { id: 'l3', name: 'Prof. Charles Higgins', arabicName: 'أ.د. تشارلز هيجينز' }
  ];
  const displayLecturers = lecturers && lecturers.length > 0 ? lecturers : defaultLecturers;

  // Form states for Link Generation
  const [evaluationType, setEvaluationType] = useState('Lecturer Evaluation');
  const [faculty, setFaculty] = useState('Faculty of Engineering');
  const [department, setDepartment] = useState('Computer Science');
  const [program, setProgram] = useState('B.Sc. Computer Science');
  const [course, setCourse] = useState('CS402 - Artificial Intelligence');
  
  // Multiple selected lecturers state
  const [selectedLecturers, setSelectedLecturers] = useState<string[]>(['Dr. Emily Watson']);
  
  const [academicLevel, setAcademicLevel] = useState('Level 4');
  const [semester, setSemester] = useState('Semester 2, 2026');
  
  // Dynamic default dates to ensure generated links are never expired upon creation
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [startTime, setStartTime] = useState('08:00');
  const [endDate, setEndDate] = useState(() => {
    const future = new Date();
    future.setDate(future.getDate() + 14); // 14 days from now
    return future.toISOString().split('T')[0];
  });
  const [endTime, setEndTime] = useState('17:00');
  
  const [maxResponses, setMaxResponses] = useState(100);
  const [singleDevice, setSingleDevice] = useState(true);
  const [oneSubmissionPerStudent, setOneSubmissionPerStudent] = useState(true);
  const [anonymous, setAnonymous] = useState(true);
  const [passwordProtected, setPasswordProtected] = useState(false);
  const [password, setPassword] = useState('');

  // Generated Link Success Modal
  const [generatedLink, setGeneratedLink] = useState<TempLink | null>(null);

  // Student Evaluation Gateway States
  const [studentCodeInput, setStudentCodeInput] = useState('');
  const [activeStudentLink, setActiveStudentLink] = useState<TempLink | null>(null);
  const [studentId, setStudentId] = useState('');
  const [studentPass, setStudentPass] = useState('');
  
  // Multi-lecturer evaluation state
  const [evaluations, setEvaluations] = useState<Record<string, Record<string, string>>>({});
  
  const [studentComments, setStudentComments] = useState('');
  const [studentError, setStudentError] = useState('');
  const [studentSuccessMsg, setStudentSuccessMsg] = useState('');
  const [submittingEval, setSubmittingEval] = useState(false);

  // Evaluation form parameters
  const EVAL_QUESTIONS = [
    {
      id: 'q1',
      textEn: 'Commitment to lecture times and prompt organization',
      textAr: 'الالتزام بمواعيد المحاضرات والتنظيم الأكاديمي واللقاءات'
    },
    {
      id: 'q2',
      textEn: 'Clarity of explanations, presentation quality, and teaching tools',
      textAr: 'وضوح الشرح وجودة العرض والأدوات والوسائل التعليمية المستخدمة'
    },
    {
      id: 'q3',
      textEn: 'Responsiveness, interactive engagement, and office support',
      textAr: 'التجاوب مع أسئلة الطلاب والدعم والتفاعل الفعال في الساعات المكتبية'
    },
    {
      id: 'q4',
      textEn: 'Fairness and objectivity in grading and homework assessments',
      textAr: 'العدالة والموضوعية في تقييم تكليفات واختبارات الطلاب وتوزيع الدرجات'
    }
  ];

  const LIKERT_OPTIONS = [
    { value: 'Excellent', labelEn: 'Excellent', labelAr: 'ممتاز' },
    { value: 'Very Good', labelEn: 'Very Good', labelAr: 'جيد جداً' },
    { value: 'Good', labelEn: 'Good', labelAr: 'جيد' },
    { value: 'Acceptable', labelEn: 'Acceptable', labelAr: 'مقبول' }
  ];

  const fetchLinks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/temp-links');
      const data = await res.json();
      if (data.success) {
        setLinks(data.links);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  // Initialize evaluations structure when the student evaluation opens
  useEffect(() => {
    if (activeStudentLink) {
      const names = activeStudentLink.lecturer.split(',').map(s => s.trim());
      const initialEvals: Record<string, Record<string, string>> = {};
      names.forEach(name => {
        initialEvals[name] = {
          q1: 'Excellent',
          q2: 'Excellent',
          q3: 'Excellent',
          q4: 'Excellent'
        };
      });
      setEvaluations(initialEvals);
    }
  }, [activeStudentLink]);

  const handleRatingChange = (lecturerName: string, questionId: string, value: string) => {
    setEvaluations(prev => ({
      ...prev,
      [lecturerName]: {
        ...(prev[lecturerName] || {}),
        [questionId]: value
      }
    }));
  };

  const handleGenerateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/temp-links/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          evaluationType, faculty, department, program, course, 
          lecturer: selectedLecturers.join(', '), // Send selected lecturers as comma-separated list
          academicLevel, semester, startDate, startTime, endDate, endTime,
          maxResponses, singleDevice, oneSubmissionPerStudent, anonymous, passwordProtected, password,
          institution: activeInstitution.id,
          user: 'Quality Manager'
        })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedLink(data.link);
        fetchLinks();
        // Log action on system
        await fetch('/api/server-logs/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'Generate Evaluation Link',
            institution: activeInstitution.name,
            user: 'Quality Manager',
            details: `Created temporary ${evaluationType} link for [${selectedLecturers.join(', ')}]: ${data.link.code}`
          })
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLookupStudentLink = () => {
    setStudentError('');
    setStudentSuccessMsg('');
    if (!studentCodeInput.trim()) {
      setStudentError(language === 'ar' ? 'الرجاء إدخال رمز صحيح.' : 'Please enter a valid link code.');
      return;
    }

    const match = links.find(l => l.code.toUpperCase() === studentCodeInput.trim().toUpperCase());
    if (!match) {
      setStudentError(language === 'ar' ? 'الكود المدخل غير مطابق لأي تقييم نشط.' : 'The specified code does not match any active evaluation.');
      return;
    }

    // Dynamic frontend expiration validation
    const endDateTime = new Date(`${match.endDate}T${match.endTime}`);
    if (new Date() > endDateTime) {
      setStudentError(language === 'ar' ? 'عذراً، لقد انتهت صلاحية رابط التقييم هذا طبقاً للجدول الزمني.' : 'This evaluation link has expired on schedule.');
      return;
    }

    if (match.status === 'Expired') {
      setStudentError(language === 'ar' ? 'عذراً، لقد انتهت صلاحية رابط التقييم هذا.' : 'This evaluation link has expired.');
      return;
    }

    if (match.status === 'Closed' || match.status === 'Completed') {
      setStudentError(language === 'ar' ? 'هذا التقييم مغلق حالياً بسبب اكتمال الحد الأقصى للمشاركات.' : 'This evaluation is closed because it reached its maximum responses.');
      return;
    }

    setActiveStudentLink(match);
  };

  const handleSubmitEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudentLink) return;

    if (activeStudentLink.passwordProtected && activeStudentLink.password !== studentPass) {
      setStudentError(language === 'ar' ? 'الرقم السري للتقييم غير صحيح.' : 'Incorrect evaluation security password.');
      return;
    }

    if (activeStudentLink.oneSubmissionPerStudent && !activeStudentLink.anonymous && !studentId) {
      setStudentError(language === 'ar' ? 'الرقم الجامعي للطالب مطلوب للتقييمات غير مجهولة الهوية.' : 'Student Identification ID is required for non-anonymous evaluations.');
      return;
    }

    setSubmittingEval(true);
    setStudentError('');

    try {
      const res = await fetch('/api/temp-links/submit-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: activeStudentLink.code,
          studentId: activeStudentLink.anonymous ? 'Anonymous' : studentId,
          password: studentPass,
          rating: evaluations, // Send the compiled multi-lecturer evaluations
          comments: studentComments
        })
      });

      const data = await res.json();
      if (data.success) {
        setStudentSuccessMsg(language === 'ar' ? 'تم إرسال تقييمك بنجاح! شكراً لك.' : data.message);
        setActiveStudentLink(null);
        setStudentCodeInput('');
        setStudentId('');
        setStudentPass('');
        setStudentComments('');
        fetchLinks();
      } else {
        setStudentError(data.error || 'Failed to submit evaluation.');
      }
    } catch (err) {
      setStudentError('Server communication failure. Please try again.');
    } finally {
      setSubmittingEval(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      case 'Expired':
        return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      case 'Closed':
        return 'bg-slate-500/10 text-slate-500 border border-slate-500/20';
      default:
        return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
    }
  };

  const isRTL = language === 'ar';

  return (
    <div className="space-y-8" id="temp-eval-root" style={{ textAlign: isRTL ? 'right' : 'left' }}>
      {/* Top Banner */}
      <div className="border-b border-slate-150 dark:border-slate-800 pb-5">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <Link2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          <span>{isRTL ? 'إدارة روابط التقييم المؤقتة' : 'Temporary Evaluation Links'}</span>
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {isRTL 
            ? 'توليد وإدارة الروابط والـ QR للأكاديميين لتسهيل التقييم الفوري وحماية نزاهة المشاركة من جهاز واحد'
            : 'Deploy express-configured URLs and QR codes for immediate peer, course, or lab evaluations.'}
        </p>

        {/* Sub Navigation */}
        <div className="flex gap-4 mt-6 border-b border-slate-100 dark:border-slate-850" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
          <button
            onClick={() => setActiveSubTab('admin')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeSubTab === 'admin' 
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {isRTL ? 'لوحة تحكم المشرف' : 'QA Admin Portal'}
          </button>
          <button
            onClick={() => setActiveSubTab('student')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeSubTab === 'student' 
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {isRTL ? 'محاكاة تقييم الطالب' : 'Student Response Gateway'}
          </button>
        </div>
      </div>

      {activeSubTab === 'admin' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Link Generation Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl p-6 h-fit space-y-6">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <Plus className="w-5 h-5 text-indigo-500" />
              <span>{isRTL ? 'توليد رابط جديد' : 'Generate Evaluation Link'}</span>
            </h3>

            <form onSubmit={handleGenerateLink} className="space-y-4 text-xs" style={{ textAlign: isRTL ? 'right' : 'left' }}>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'نوع التقييم' : 'Evaluation Target Type'}</label>
                <select
                  value={evaluationType}
                  onChange={(e) => setEvaluationType(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5"
                >
                  <option value="Lecturer Evaluation">Lecturer Evaluation (تقييم المحاضر)</option>
                  <option value="Course Evaluation">Course Evaluation (تقييم المقرر الدراسي)</option>
                  <option value="Laboratory Evaluation">Laboratory Evaluation (تقييم المعامل)</option>
                  <option value="Training Evaluation">Training Evaluation (تقييم التدريب الميداني)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'الكلية' : 'Faculty'}</label>
                  <select
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5"
                  >
                    <option value="Faculty of Engineering">Engineering</option>
                    <option value="Faculty of Computing">Computing</option>
                    <option value="College of Science">Sciences</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'القسم الأكاديمي' : 'Department'}</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Software Engineering">Software Eng</option>
                    <option value="Information Systems">Info Systems</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'المقرر والمساق' : 'Course'}</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 font-semibold"
                >
                  <option value="CS402 - Artificial Intelligence">CS402 - Artificial Intelligence</option>
                  <option value="CS201 - Advanced Java Programming">CS201 - Advanced Java Programming</option>
                  <option value="SE301 - Software Architecture">SE301 - Software Architecture</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400">
                  {isRTL ? 'المحاضرين المطلوب تقييمهم (اختر متعدد)' : 'Lecturers to Evaluate (Select Multiple)'}
                </label>
                <div className="grid grid-cols-1 gap-2 max-h-36 overflow-y-auto p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
                  {displayLecturers.map(lect => {
                    const name = isRTL ? (lect.arabicName || lect.name) : lect.name;
                    const isChecked = selectedLecturers.includes(lect.name);
                    return (
                      <label key={lect.id} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedLecturers([...selectedLecturers, lect.name]);
                            } else {
                              if (selectedLecturers.length > 1) {
                                setSelectedLecturers(selectedLecturers.filter(n => n !== lect.name));
                              }
                            }
                          }}
                          className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                        />
                        <span>{name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Schedules */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-lg">
                <div className="space-y-1">
                  <span className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">{isRTL ? 'تاريخ البدء' : 'Start Date'}</span>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="bg-transparent w-full p-1" />
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-slate-500 block uppercase tracking-wider text-[9px]">{isRTL ? 'تاريخ الانتهاء' : 'End Date'}</span>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="bg-transparent w-full p-1" />
                </div>
              </div>

              {/* Guard parameters */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'الحد الأقصى للمشاركات' : 'Max Responses'}</span>
                  <input
                    type="number"
                    value={maxResponses}
                    onChange={(e) => setMaxResponses(Number(e.target.value))}
                    className="w-20 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-1 text-center font-mono"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'حصر المشاركة لجهاز واحد' : 'Lock to Single Device'}</span>
                  <input type="checkbox" checked={singleDevice} onChange={(e) => setSingleDevice(e.target.checked)} className="w-4 h-4 rounded" />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'تقييم مجهول الهوية' : 'Enforce Anonymity'}</span>
                  <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="w-4 h-4 rounded" />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{isRTL ? 'حماية برمز سري' : 'Password Protected'}</span>
                  <input type="checkbox" checked={passwordProtected} onChange={(e) => setPasswordProtected(e.target.checked)} className="w-4 h-4 rounded" />
                </div>

                {passwordProtected && (
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isRTL ? 'الرقم السري' : 'Security Passcode'}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 font-mono"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-sm shadow-indigo-600/10 transition-colors"
              >
                {isRTL ? 'توليد الرابط والـ QR' : 'Deploy Evaluation Link'}
              </button>
            </form>
          </div>

          {/* Directory Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-indigo-500" />
                  <span>{isRTL ? 'دليل الروابط النشطة' : 'Active Evaluation Links'}</span>
                </h3>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-600 dark:text-slate-400 font-bold">
                  {links.length} {isRTL ? 'روابط' : 'Links'}
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {loading ? (
                  <p className="text-xs text-center py-10 text-slate-400">{isRTL ? 'جاري التحميل...' : 'Synchronizing...'}</p>
                ) : links.length === 0 ? (
                  <p className="text-xs text-center py-10 text-slate-400">{isRTL ? 'لا توجد روابط نشطة' : 'No express evaluation links have been created.'}</p>
                ) : (
                  links.map(l => (
                    <div key={l.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1.5" style={{ textAlign: isRTL ? 'right' : 'left' }}>
                        <div className="flex items-center gap-2 flex-wrap" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                          <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-black text-xs rounded-lg font-mono tracking-wider">
                            {l.code}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${getStatusBadge(l.status)}`}>
                            {l.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">{l.course}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                          <span>Instructor: {l.lecturer}</span>
                          <span>•</span>
                          <span>{l.semester}</span>
                        </p>

                        <div className="flex flex-wrap gap-2 text-[10px] text-slate-500 font-mono mt-2">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {l.endDate}</span>
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Max: {l.maxResponses}</span>
                          {l.passwordProtected && <span className="flex items-center gap-1 text-amber-500"><Lock className="w-3 h-3" /> Protected</span>}
                          {l.singleDevice && <span className="flex items-center gap-1 text-indigo-500"><UserCheck className="w-3 h-3" /> Single Device</span>}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        {/* Metrics */}
                        <div className="text-right" style={{ textAlign: isRTL ? 'left' : 'right' }}>
                          <span className="text-2xl font-black text-slate-800 dark:text-white block">{l.responseCount}</span>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">{isRTL ? 'مشاركة مستلمة' : 'Responses'}</span>
                        </div>

                        {/* QR Code trigger */}
                        <button
                          onClick={() => setGeneratedLink(l)}
                          className="flex items-center gap-1.5 text-xs text-indigo-500 hover:text-indigo-400 font-bold"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isRTL ? 'عرض الـ QR والرابط' : 'View Code / Link'}</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* STUDENT SUBMISSION SCREEN */
        <div className="max-w-2xl mx-auto">
          {!activeStudentLink ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl p-8 space-y-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 rounded-full flex items-center justify-center mx-auto text-indigo-500">
                <FileCheck className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{isRTL ? 'بوابة التقييم الطلابي الفوري' : 'Student Evaluation Portal'}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {isRTL 
                    ? 'الرجاء إدخال الرمز المكون من 8 خانات المقدم من أستاذ المادة للمشاركة في تقييم جودة التعليم'
                    : 'Enter the session evaluation code provided by your instructor to complete your survey.'}
                </p>
              </div>

              {studentError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-500 text-xs font-semibold flex items-center gap-2 justify-center">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{studentError}</span>
                </div>
              )}

              {studentSuccessMsg && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-500 text-xs font-semibold flex items-center gap-2 justify-center">
                  <CheckCircle className="w-5 h-5" />
                  <span>{studentSuccessMsg}</span>
                </div>
              )}

              <div className="flex gap-3 max-w-sm mx-auto">
                <input
                  type="text"
                  value={studentCodeInput}
                  onChange={(e) => setStudentCodeInput(e.target.value.toUpperCase())}
                  placeholder="e.g. EVAL-793X"
                  className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-center font-black font-mono tracking-widest text-slate-900 dark:text-white"
                />
                <button
                  onClick={handleLookupStudentLink}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-indigo-600/10"
                >
                  {isRTL ? 'دخول' : 'Access'}
                </button>
              </div>
            </div>
          ) : (
            /* ACTIVE STUDENT EVALUATION FORM */
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl p-6 md:p-8 space-y-6 shadow-xl animate-in fade-in duration-200">
              <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-850 pb-4" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                <div style={{ textAlign: isRTL ? 'right' : 'left' }}>
                  <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs rounded-lg font-mono tracking-wider">
                    {activeStudentLink.code}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{activeStudentLink.course}</h3>
                  <p className="text-xs text-slate-500 mt-1">Instructor: <span className="font-semibold text-slate-700 dark:text-slate-300">{activeStudentLink.lecturer}</span></p>
                </div>
                <button 
                  onClick={() => setActiveStudentLink(null)} 
                  className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {studentError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-500 text-xs font-semibold flex items-center gap-2 justify-center">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{studentError}</span>
                </div>
              )}

              <form onSubmit={handleSubmitEvaluation} className="space-y-6 text-sm" style={{ textAlign: isRTL ? 'right' : 'left' }}>
                {/* Authorization credentials if not anonymous */}
                {!activeStudentLink.anonymous && (
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-slate-500 font-bold block">{isRTL ? 'رقم الهوية الجامعي (مطلوب)' : 'Student University ID'}</label>
                      <input
                        type="text"
                        required
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="e.g. STD-2026-98"
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {/* Password Protection */}
                {activeStudentLink.passwordProtected && (
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1">
                    <label className="text-xs text-slate-500 font-bold block">{isRTL ? 'الرمز السري للدخول للتقييم' : 'Evaluation Password (Required)'}</label>
                    <input
                      type="password"
                      required
                      value={studentPass}
                      onChange={(e) => setStudentPass(e.target.value)}
                      placeholder="••••"
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs font-mono"
                    />
                  </div>
                )}

                {/* Evaluative Dimensions */}
                <div className="space-y-6">
                  {activeStudentLink.lecturer.split(',').map(s => s.trim()).map((lecturerName, lectIdx) => (
                    <div key={lecturerName} className="p-5 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-xl space-y-4 shadow-sm" id={`lecturer-eval-card-${lectIdx}`}>
                      {/* Doctor Name displayed clearly above choices */}
                      <div className="border-b border-indigo-100 dark:border-indigo-950 pb-2 flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                        <span className="text-base text-indigo-600 dark:text-indigo-400">👤</span>
                        <h4 className="text-sm font-black text-indigo-600 dark:text-indigo-400" id={`lecturer-header-name-${lectIdx}`}>
                          {isRTL ? `تقييم الأستاذ / الدكتور: ${lecturerName}` : `Evaluation for Prof. / Dr. ${lecturerName}`}
                        </h4>
                      </div>

                      <div className="space-y-4">
                        {EVAL_QUESTIONS.map((q, qIdx) => {
                          const currentValue = evaluations[lecturerName]?.[q.id] || 'Excellent';
                          return (
                            <div key={q.id} className="space-y-2" id={`eval-question-container-${lectIdx}-${qIdx}`}>
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                {qIdx + 1}. {isRTL ? q.textAr : q.textEn}
                              </p>
                              
                              {/* Likert Scale Choices */}
                              <div className="grid grid-cols-4 gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800" id={`likert-options-grid-${lectIdx}-${qIdx}`}>
                                {LIKERT_OPTIONS.map(opt => {
                                  const isChecked = currentValue === opt.value;
                                  return (
                                    <label 
                                      key={opt.value} 
                                      id={`lbl-opt-${lectIdx}-${q.id}-${opt.value}`}
                                      className={`flex flex-col items-center justify-center p-2 rounded border text-center cursor-pointer transition-all ${
                                        isChecked 
                                          ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-400 text-indigo-700 dark:text-indigo-400 font-bold shadow-xs' 
                                          : 'border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850'
                                      }`}
                                    >
                                      <input
                                        type="radio"
                                        name={`${lecturerName}-${q.id}`}
                                        value={opt.value}
                                        checked={isChecked}
                                        onChange={() => handleRatingChange(lecturerName, q.id, opt.value)}
                                        className="sr-only"
                                      />
                                      <span className="text-[11px] font-semibold">{isRTL ? opt.labelAr : opt.labelEn}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div className="space-y-2">
                    <label className="font-bold text-slate-800 dark:text-slate-200 block">{isRTL ? 'ملاحظات ومقترحات إضافية للمقرر والمحاضرين' : 'Open-Ended Feedback / Comments'}</label>
                    <textarea
                      value={studentComments}
                      onChange={(e) => setStudentComments(e.target.value)}
                      rows={4}
                      placeholder={isRTL ? 'اكتب مقترحاتك وملاحظاتك لتحسين جودة العملية التعليمية للطلاب...' : 'Enter your constructive suggestions here...'}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs"
                      id="student-comments-textarea"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-850" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                  <button
                    type="button"
                    onClick={() => setActiveStudentLink(null)}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-xs rounded-lg"
                  >
                    {isRTL ? 'رجوع' : 'Back'}
                  </button>
                  <button
                    type="submit"
                    disabled={submittingEval}
                    className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm shadow-emerald-600/10 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submittingEval ? (isRTL ? 'جاري الإرسال...' : 'Submitting...') : (isRTL ? 'إرسال التقييم النهائي' : 'Submit Evaluation')}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* SUCCESS MODAL / QR CARD POPUP */}
      {generatedLink && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-sm w-full p-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-800 dark:text-white text-sm">{isRTL ? 'رابط التقييم النشط' : 'Active QR Code & URL'}</span>
              <button 
                onClick={() => setGeneratedLink(null)}
                className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl w-fit mx-auto">
                <img src={generatedLink.qrCodeUrl} alt="Evaluation QR Code" referrerPolicy="no-referrer" className="w-44 h-44 mx-auto bg-white p-2 rounded-lg" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">{isRTL ? 'كود التقييم المباشر' : 'Evaluation Access Code'}</span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 font-mono tracking-widest">{generatedLink.code}</span>
              </div>

              <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg text-xs break-all font-mono">
                <span className="text-[9px] text-slate-400 font-bold block">{isRTL ? 'الرابط المختصر للطلاب' : 'Short Student URL'}</span>
                <a href={generatedLink.shortUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline font-bold block mt-1">{generatedLink.shortUrl}</a>
              </div>
            </div>

            <button
              onClick={() => setGeneratedLink(null)}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-colors"
            >
              {isRTL ? 'إغلاق البوابة' : 'Close Details'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
