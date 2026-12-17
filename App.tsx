import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LayoutShell } from './components/LayoutShell';
import { LandingPage } from './pages/LandingPage';
import {
  ForgotPasswordPage,
  LoginPage,
  ProfilePage,
  RegisterPage,
  SettingsPage,
} from './pages/AuthPages';
import {
  AccessibilityPage,
  CompareFacilitiesPage,
  FacilityDetailPage,
  FindHealthcarePage,
} from './pages/DiscoveryPages';
import {
  AppointmentsPage,
  CareJourneyPage,
  CostPlannerPage,
  DocumentsPage,
  FamilyPage,
  FeedbackPage,
  InsurancePage,
  MedicalTimelinePage,
  ReferralsPage,
} from './pages/PatientPages';
import {
  HospitalAnalyticsPage,
  HospitalBedTurnoverPage,
  HospitalDashboardPage,
  HospitalDepartmentsPage,
  HospitalEquipmentPage,
  HospitalFacilitiesPage,
  HospitalForecastingPage,
  HospitalInventoryPage,
  HospitalOperationsPage,
  HospitalReferralsPage,
  HospitalResourcesPage,
  HospitalSimulatorPage,
  HospitalStaffPage,
  HospitalVerificationPage,
} from './pages/HospitalOpsPages';
import {
  IntelligenceAccessGapsPage,
  IntelligenceCommunitySignalsPage,
  IntelligenceDisasterPage,
  IntelligenceDisruptionsPage,
  IntelligenceExplainabilityPage,
  IntelligenceForecastPage,
  IntelligenceHubPage,
  IntelligenceProvenancePage,
  IntelligenceReliabilityPage,
  IntelligenceSeasonalPage,
} from './pages/IntelligencePages';
import {
  AdminAuditLogsPage,
  AdminDashboardPage,
  AdminDataSourcesPage,
  AdminFacilitiesPage,
  AdminSystemHealthPage,
  AdminUsersPage,
} from './pages/AdminPages';

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <LayoutShell>
            <Routes>
              {/* Public & Discovery */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/find-healthcare" element={<FindHealthcarePage />} />
              <Route path="/facility/:id" element={<FacilityDetailPage />} />
              <Route path="/compare" element={<CompareFacilitiesPage />} />
              <Route path="/accessibility" element={<AccessibilityPage />} />

              {/* Patient & Family Coordination */}
              <Route path="/care-journey" element={<CareJourneyPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/medical-timeline" element={<MedicalTimelinePage />} />
              <Route path="/referrals" element={<ReferralsPage />} />
              <Route path="/family" element={<FamilyPage />} />
              <Route path="/cost-planner" element={<CostPlannerPage />} />
              <Route path="/insurance" element={<InsurancePage />} />
              <Route path="/feedback" element={<FeedbackPage />} />

              {/* Authentication & Account */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* Hospital Operations */}
              <Route path="/hospital/dashboard" element={<HospitalDashboardPage />} />
              <Route path="/hospital/facilities" element={<HospitalFacilitiesPage />} />
              <Route path="/hospital/verification" element={<HospitalVerificationPage />} />
              <Route path="/hospital/departments" element={<HospitalDepartmentsPage />} />
              <Route path="/hospital/referrals" element={<HospitalReferralsPage />} />
              <Route path="/hospital/resources" element={<HospitalResourcesPage />} />
              <Route path="/hospital/staff" element={<HospitalStaffPage />} />
              <Route path="/hospital/equipment" element={<HospitalEquipmentPage />} />
              <Route path="/hospital/inventory" element={<HospitalInventoryPage />} />
              <Route path="/hospital/bed-turnover" element={<HospitalBedTurnoverPage />} />
              <Route path="/hospital/analytics" element={<HospitalAnalyticsPage />} />
              <Route path="/hospital/forecasting" element={<HospitalForecastingPage />} />
              <Route path="/hospital/operations" element={<HospitalOperationsPage />} />
              <Route path="/hospital/simulator" element={<HospitalSimulatorPage />} />

              {/* AI & Network Intelligence */}
              <Route path="/intelligence" element={<IntelligenceHubPage />} />
              <Route path="/intelligence/forecast" element={<IntelligenceForecastPage />} />
              <Route path="/intelligence/access-gaps" element={<IntelligenceAccessGapsPage />} />
              <Route path="/intelligence/reliability" element={<IntelligenceReliabilityPage />} />
              <Route path="/intelligence/explainability" element={<IntelligenceExplainabilityPage />} />
              <Route path="/intelligence/disruptions" element={<IntelligenceDisruptionsPage />} />
              <Route path="/intelligence/disaster-response" element={<IntelligenceDisasterPage />} />
              <Route path="/intelligence/community-signals" element={<IntelligenceCommunitySignalsPage />} />
              <Route path="/intelligence/seasonal-planning" element={<IntelligenceSeasonalPage />} />
              <Route path="/intelligence/provenance" element={<IntelligenceProvenancePage />} />

              {/* Platform Admin */}
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/facilities" element={<AdminFacilitiesPage />} />
              <Route path="/admin/data-sources" element={<AdminDataSourcesPage />} />
              <Route path="/admin/audit-logs" element={<AdminAuditLogsPage />} />
              <Route path="/admin/system-health" element={<AdminSystemHealthPage />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </LayoutShell>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
