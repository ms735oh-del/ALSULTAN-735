/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { AcademicsDirectoryView } from './components/AcademicsDirectoryView';
import { QualityEvaluationsView } from './components/QualityEvaluationsView';
import { OperationsRiskView } from './components/OperationsRiskView';
import { CommsReportsHubView } from './components/CommsReportsHubView';
import { QualityReviewView } from './components/QualityReviewView';
import { SelfStudyFormView } from './components/SelfStudyFormView';
import { SiteVisitAuditsView } from './components/SiteVisitAuditsView';
import { KPIAnalyticsView } from './components/KPIAnalyticsView';
import { AuditLogView } from './components/AuditLogView';
import { SettingsPanelView } from './components/SettingsPanelView';
import { SuperAdminView } from './components/SuperAdminView';
import { TempEvaluationLinksView } from './components/TempEvaluationLinksView';
import { APIPlatformView } from './components/APIPlatformView';
import { AIInsightsView } from './components/AIInsightsView';
import { UserManualView } from './components/UserManualView';

function AppContent() {
  const { language, activeInstitution } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'user-manual':
        return <UserManualView />;
      case 'ai-insights':
        return <AIInsightsView />;
      case 'super-admin':
        return <SuperAdminView />;
      case 'temp-links':
        return <TempEvaluationLinksView />;
      case 'api-platform':
        return <APIPlatformView />;
      case 'academics-directory':
        return <AcademicsDirectoryView />;
      case 'quality-evaluations':
        return <QualityEvaluationsView />;
      case 'ops-risk':
        return <OperationsRiskView />;
      case 'comms-reports':
        return <CommsReportsHubView />;
      case 'programs':
        return <QualityReviewView />;
      case 'selfStudy':
        return <SelfStudyFormView />;
      case 'externalAudits':
        return <SiteVisitAuditsView />;
      case 'kpiTracker':
        return <KPIAnalyticsView />;
      case 'securityLogs':
        return <AuditLogView />;
      case 'settings':
        return <SettingsPanelView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div 
      className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden font-sans transition-colors duration-300"
      style={{ flexDirection: language === 'ar' ? 'row-reverse' : 'row' }}
    >
      {/* SaaS Sidebar Panel */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Frame */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Client Workspace Area */}
        <div className="p-6 md:p-10 max-w-7xl w-full mx-auto space-y-6">
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
