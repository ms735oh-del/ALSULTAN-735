/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Institution } from '../types';
import {
  Building2,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  AlertTriangle,
  Database,
  Cpu,
  Users,
  Shield,
  RefreshCw,
  Sliders,
  DollarSign,
  Key,
  Check,
  Globe2
} from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  ip: string;
  action: string;
  institution: string;
  user: string;
  details: string;
}

export const SuperAdminView: React.FC = () => {
  const { language, institutions, setActiveInstitution, activeInstitution, actingRole } = useApp();
  
  // Local State for live institutions list to allow quick editing/deletion
  const [insts, setInsts] = useState<Institution[]>(institutions);
  const [systemLogs, setSystemLogs] = useState<LogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  // Form State for creating/editing institution
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInst, setEditingInst] = useState<Institution | null>(null);
  const [name, setName] = useState('');
  const [arabicName, setArabicName] = useState('');
  const [logo, setLogo] = useState('🎓');
  const [domain, setDomain] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#0f172a');
  const [secondaryColor, setSecondaryColor] = useState('#3b82f6');
  const [studentCount, setStudentCount] = useState(5000);
  const [facultyCount, setFacultyCount] = useState(300);
  const [activePrograms, setActivePrograms] = useState(15);
  const [accreditationStatus, setAccreditationStatus] = useState<'Accredited' | 'Conditional' | 'Under Review' | 'Not Accredited'>('Accredited');

  // Subscription state
  const [subscriptions, setSubscriptions] = useState([
    { instId: 'oxford-global', tier: 'Enterprise Plus', revenue: 4999, licenses: 1500, active: true },
    { instId: 'cairo-national', tier: 'SaaS Professional', revenue: 2499, licenses: 800, active: true },
    { instId: 'apex-tech', tier: 'Starter Pack', revenue: 999, licenses: 300, active: true }
  ]);

  // Global system config state
  const [academicYear, setAcademicYear] = useState('2026/2027');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [apiQuotaGlobal, setApiQuotaGlobal] = useState(50000);
  const [maxStorageGlobal, setMaxStorageGlobal] = useState(500); // GB

  const fetchLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch('/api/server-logs');
      const data = await res.json();
      if (data.success) {
        setSystemLogs(data.logs);
      }
    } catch (e) {
      console.error('Error fetching logs:', e);
    } finally {
      setLoadingLogs(false);
    }
  };

  const addLog = async (action: string, details: string) => {
    try {
      await fetch('/api/server-logs/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          institution: 'Super Administration',
          user: 'Super Admin',
          details
        })
      });
      fetchLogs();
    } catch (e) {
      console.error('Failed to write log:', e);
    }
  };

  useEffect(() => {
    fetchLogs();
    // Auto-refresh logs every 10 seconds
    const interval = setInterval(fetchLogs, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenCreate = () => {
    setEditingInst(null);
    setName('');
    setArabicName('');
    setLogo('🏫');
    setDomain('');
    setPrimaryColor('#1e3a8a');
    setSecondaryColor('#3b82f6');
    setStudentCount(3000);
    setFacultyCount(150);
    setActivePrograms(10);
    setAccreditationStatus('Accredited');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (inst: Institution) => {
    setEditingInst(inst);
    setName(inst.name);
    setArabicName(inst.arabicName);
    setLogo(inst.logo);
    setDomain(inst.domain);
    setPrimaryColor(inst.primaryColor);
    setSecondaryColor(inst.secondaryColor);
    setStudentCount(inst.studentCount);
    setFacultyCount(inst.facultyCount);
    setActivePrograms(inst.activePrograms);
    setAccreditationStatus(inst.accreditationStatus);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!name || !domain) {
      alert('Please enter Name and Domain.');
      return;
    }

    if (editingInst) {
      // Update
      const updated = insts.map(i => {
        if (i.id === editingInst.id) {
          return {
            ...i,
            name,
            arabicName: arabicName || name,
            logo,
            domain,
            primaryColor,
            secondaryColor,
            studentCount: Number(studentCount),
            facultyCount: Number(facultyCount),
            activePrograms: Number(activePrograms),
            accreditationStatus,
            arabicAccreditationStatus: accreditationStatus === 'Accredited' ? 'معتمدة' : accreditationStatus === 'Conditional' ? 'اعتماد مشروط' : 'تحت المراجعة'
          };
        }
        return i;
      });
      setInsts(updated);
      // Persist in localStorage to be shared globally with the app
      localStorage.setItem('saas_quality_inst_data', JSON.stringify(updated));
      addLog('Edit Institution', `Modified parameters for ${name} (${domain})`);
    } else {
      // Create new
      const newId = 'inst-' + Math.random().toString(36).substring(2, 9);
      const newInst: Institution = {
        id: newId,
        name,
        arabicName: arabicName || name,
        logo,
        domain,
        primaryColor,
        secondaryColor,
        studentCount: Number(studentCount),
        facultyCount: Number(facultyCount),
        activePrograms: Number(activePrograms),
        accreditationStatus,
        arabicAccreditationStatus: accreditationStatus === 'Accredited' ? 'معتمدة' : accreditationStatus === 'Conditional' ? 'اعتماد مشروط' : 'تحت المراجعة'
      };
      const updated = [...insts, newInst];
      setInsts(updated);
      localStorage.setItem('saas_quality_inst_data', JSON.stringify(updated));

      // Append standard subscription
      setSubscriptions([
        ...subscriptions,
        { instId: newId, tier: 'SaaS Professional', revenue: 1999, licenses: 500, active: true }
      ]);
      addLog('Create Institution', `Provisioned new tenant: ${name} with domain ${domain}`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to permanently delete and isolate the tenant "${name}"?`)) {
      const updated = insts.filter(i => i.id !== id);
      setInsts(updated);
      localStorage.setItem('saas_quality_inst_data', JSON.stringify(updated));
      addLog('Delete Institution', `Permanently deleted tenant database for ${name}`);
    }
  };

  const handleToggleSuspend = (instId: string) => {
    const updatedSubs = subscriptions.map(sub => {
      if (sub.instId === instId) {
        const nextState = !sub.active;
        addLog(
          nextState ? 'Activate Subscription' : 'Suspend Subscription',
          `Changed subscription state for institution code: ${instId}`
        );
        return { ...sub, active: nextState };
      }
      return sub;
    });
    setSubscriptions(updatedSubs);
  };

  const isRTL = language === 'ar';

  return (
    <div className="space-y-8" id="super-admin-root" style={{ textAlign: isRTL ? 'right' : 'left' }}>
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-150 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            <span>{isRTL ? 'منصة المشرف العام للنظام' : 'Super Admin Suite'}</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isRTL 
              ? 'إدارة اشتراكات الجامعات، رصد استهلاك الـ API، الإشراف على حزم الأمان والنسخ الاحتياطي' 
              : 'Global administration: provision tenants, monitor storage workloads, regulate API gateways, and view core audit streams.'}
          </p>
        </div>
        <button
          id="btn-add-inst"
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg shadow-sm shadow-indigo-600/10 transition-all self-start md:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>{isRTL ? 'إنشاء جامعة جديدة' : 'Register New Institution'}</span>
        </button>
      </div>

      {/* Analytics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
              {isRTL ? 'الجامعات المسجلة' : 'Total Tenants'}
            </p>
            <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">{insts.length}</p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
              {isRTL ? 'المستخدمين النشطين' : 'Active System Users'}
            </p>
            <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">3,420</p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-violet-500/10 text-violet-500 rounded-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
              {isRTL ? 'إجمالي السعة التخزينية' : 'Global Storage Load'}
            </p>
            <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">19.3 GB <span className="text-xs font-normal text-slate-500">/ 500GB</span></p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
              {isRTL ? 'استهلاك الـ API اليومي' : 'Global API Workload'}
            </p>
            <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">906 <span className="text-xs font-normal text-slate-500">/ 50k reqs</span></p>
          </div>
        </div>
      </div>

      {/* Main SaaS Administration Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Institutions List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-150 dark:border-slate-800 overflow-hidden">
            <div className="p-5 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-500" />
                <span>{isRTL ? 'إشراف ومراقبة الجامعات النشطة' : 'Active Tenant Directory'}</span>
              </h3>
              <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full font-medium text-slate-600 dark:text-slate-400">
                {insts.length} {isRTL ? 'جامعات' : 'Registered'}
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {insts.map(inst => {
                const sub = subscriptions.find(s => s.instId === inst.id);
                const isSuspended = sub ? !sub.active : false;

                return (
                  <div key={inst.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                    <div className="flex items-start gap-3" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                      <span className="text-3xl bg-slate-100 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-150 dark:border-slate-800 flex-shrink-0">
                        {inst.logo}
                      </span>
                      <div style={{ textAlign: isRTL ? 'right' : 'left' }}>
                        <div className="flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                          <h4 className="font-bold text-slate-900 dark:text-white text-base">
                            {isRTL ? inst.arabicName : inst.name}
                          </h4>
                          {isSuspended ? (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20 uppercase">
                              {isRTL ? 'موقوف' : 'Suspended'}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase">
                              {isRTL ? 'نشط' : 'Active'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">{inst.domain}</p>
                        
                        {/* Meta Tags */}
                        <div className="flex flex-wrap gap-2 mt-2.5">
                          <span className="px-2 py-0.5 text-[10px] rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-medium">
                            {sub?.tier || 'Professional SaaS'}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                            {inst.studentCount.toLocaleString()} {isRTL ? 'طالب' : 'Students'}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                            {inst.activePrograms} {isRTL ? 'برنامج أكاديمي' : 'Programs'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-2 self-end md:self-center">
                      <button
                        onClick={() => handleToggleSuspend(inst.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                          isSuspended 
                            ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 border-emerald-500/20' 
                            : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 border-amber-500/20'
                        }`}
                      >
                        {isSuspended ? (isRTL ? 'تنشيط' : 'Activate') : (isRTL ? 'تعليق الاشتراك' : 'Suspend')}
                      </button>
                      <button
                        onClick={() => handleOpenEdit(inst)}
                        className="p-2 text-slate-500 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent"
                        title={isRTL ? 'تعديل البيانات' : 'Edit parameters'}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(inst.id, inst.name)}
                        className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors border border-transparent"
                        title={isRTL ? 'حذف من السيرفر' : 'Permanently Delete'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subscriptions & License Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-150 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <DollarSign className="w-5 h-5 text-indigo-500" />
              <span>{isRTL ? 'إدارة الخطط والاشتراكات والترخيص' : 'Billing & Licensing Panel'}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">{isRTL ? 'العوائد الشهرية المتوقعة' : 'Monthly MRR'}</span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 block mt-1">$8,497</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">{isRTL ? 'متوسط مقاعد التراخيص' : 'Allocated Seats'}</span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 block mt-1">2,600 / 5,000</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block">{isRTL ? 'متوسط الفواتير المدفوعة' : 'Invoice Payment Rate'}</span>
                <span className="text-xl font-black text-blue-600 dark:text-blue-400 block mt-1">100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Global Configurations & Security Logs Stream */}
        <div className="space-y-6">
          {/* Global Config Settings */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-150 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <Sliders className="w-5 h-5 text-indigo-500" />
              <span>{isRTL ? 'إعدادات النظام الشاملة' : 'Global Settings & Overrides'}</span>
            </h3>
            
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">{isRTL ? 'العام الأكاديمي النشط' : 'Active Academic Year'}</label>
                <select 
                  value={academicYear} 
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                >
                  <option value="2025/2026">2025/2026</option>
                  <option value="2026/2027">2026/2027</option>
                  <option value="2027/2028">2027/2028</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-rose-500/5 rounded-lg border border-rose-500/10">
                <div>
                  <span className="font-bold text-slate-800 dark:text-white text-xs block">{isRTL ? 'وضع الصيانة العالمي' : 'Maintenance Mode Override'}</span>
                  <span className="text-[10px] text-slate-500">{isRTL ? 'تعليق الوصول لجميع العملاء لأعمال البرمجة' : 'Blocks non-admin client workspaces.'}</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={maintenanceMode}
                  onChange={(e) => {
                    setMaintenanceMode(e.target.checked);
                    addLog(
                      e.target.checked ? 'Enable Maintenance Mode' : 'Disable Maintenance Mode',
                      'Global administrative override updated'
                    );
                  }}
                  className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" 
                />
              </div>

              <div>
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">{isRTL ? 'الحد الأقصى لاستدعاء الـ API' : 'Global API Rate Limit Guard'}</label>
                <input 
                  type="number" 
                  value={apiQuotaGlobal} 
                  onChange={(e) => setApiQuotaGlobal(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white font-mono" 
                />
              </div>

              <div>
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider block mb-1">{isRTL ? 'الحد الأقصى للتخزين (جيجابايت)' : 'Global Storage Quota (GB)'}</label>
                <input 
                  type="number" 
                  value={maxStorageGlobal} 
                  onChange={(e) => setMaxStorageGlobal(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white font-mono" 
                />
              </div>
            </div>
          </div>

          {/* Core Logs Stream (Server Side Audits) */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-150 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <RefreshCw className={`w-4 h-4 text-indigo-500 ${loadingLogs ? 'animate-spin' : ''}`} />
                <span>{isRTL ? 'سجل العمليات والـ API المباشر' : 'Live System Audits'}</span>
              </h3>
              <button 
                onClick={fetchLogs}
                className="text-xs text-indigo-500 hover:text-indigo-600 font-bold"
              >
                {isRTL ? 'تحديث' : 'Refresh'}
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
              {systemLogs.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8">{isRTL ? 'لا توجد سجلات بعد' : 'No logs recorded.'}</p>
              ) : (
                systemLogs.map(log => (
                  <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] font-mono space-y-1">
                    <div className="flex justify-between text-slate-400 text-[9px]" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                      <span>IP: {log.ip}</span>
                    </div>
                    <div className="font-bold text-slate-700 dark:text-slate-300" style={{ textAlign: isRTL ? 'right' : 'left' }}>{log.action}</div>
                    <p className="text-slate-500 mt-0.5" style={{ textAlign: isRTL ? 'right' : 'left' }}>{log.details}</p>
                    <div className="flex justify-between text-[9px] text-indigo-500" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                      <span>Tenant: {log.institution}</span>
                      <span>User: {log.user}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL FORM FOR REGISTER/EDIT INSTITUTION */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-xl w-full p-6 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3" style={{ textAlign: isRTL ? 'right' : 'left' }}>
              {editingInst ? (isRTL ? 'تعديل بيانات الجامعة' : 'Modify Registered Institution') : (isRTL ? 'تسجيل جامعة جديدة بالنظام' : 'Provision New University Tenant')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs" style={{ textAlign: isRTL ? 'right' : 'left' }}>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'اسم الجامعة (English)' : 'University Name (English)'}</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                  placeholder="e.g. Stanford University"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'اسم الجامعة (العربية)' : 'University Name (Arabic)'}</label>
                <input 
                  type="text" 
                  value={arabicName} 
                  onChange={(e) => setArabicName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                  placeholder="مثال: جامعة ستانفورد"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'النطاق / الدومين' : 'Internet Domain'}</label>
                <input 
                  type="text" 
                  value={domain} 
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white font-mono"
                  placeholder="e.g. stanford.edu"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'أيقونة اللوجو' : 'Branding Emoji Logo'}</label>
                <input 
                  type="text" 
                  value={logo} 
                  onChange={(e) => setLogo(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                  placeholder="e.g. 🏫, 🏛️, 🎓"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'اللون الرئيسي' : 'Primary Branding Color'}</label>
                <input 
                  type="color" 
                  value={primaryColor} 
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg h-10 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'اللون الثانوي' : 'Secondary Branding Color'}</label>
                <input 
                  type="color" 
                  value={secondaryColor} 
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg h-10 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'عدد الطلاب التقديري' : 'Projected Student Enrollment'}</label>
                <input 
                  type="number" 
                  value={studentCount} 
                  onChange={(e) => setStudentCount(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-600 dark:text-slate-400 block">{isRTL ? 'حالة الاعتماد المؤسسي' : 'Accreditation Status'}</label>
                <select 
                  value={accreditationStatus} 
                  onChange={(e) => setAccreditationStatus(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs text-slate-800 dark:text-white"
                >
                  <option value="Accredited">Accredited (معتمدة)</option>
                  <option value="Conditional">Conditional (اعتماد مشروط)</option>
                  <option value="Under Review">Under Review (تحت المراجعة)</option>
                  <option value="Not Accredited">Not Accredited (غير معتمدة)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-lg transition-all"
              >
                {isRTL ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg shadow-sm shadow-indigo-600/10 transition-all"
              >
                {isRTL ? 'حفظ وإجراء العمليات' : 'Deploy Tenant'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
