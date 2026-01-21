import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { MyCoursesPage } from './pages/MyCoursesPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage';
import { LessonPage } from './pages/LessonPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { SupportPage } from './pages/SupportPage';
import { ProgressPage } from './pages/ProgressPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { CalendarPage } from './pages/CalendarPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { CommunityPage } from './pages/CommunityPage';
import { BlogPage } from './pages/BlogPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import {
  FeaturesPage, AnalyticsPage, IntegrationsPage, SecurityPage,
  AboutPage, CareersPage, CustomersPage, ContactPage
} from './pages/PlaceholderPages';


import { StudentsPage } from './pages/StudentsPage';
import { AuthProvider } from './context/AuthContext';
import { GlobalProvider } from './context/GlobalContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <GlobalProvider>
        <HashRouter>
          <Routes>
            {/* --- Public Routes --- */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/TermsPage" element={<TermsPage />} />
            <Route path="/PrivacyPage" element={<PrivacyPage />} />

            {/* --- Footer Pages --- */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/help-center" element={<HelpCenterPage />} />

            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/security" element={<SecurityPage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* --- Protected Routes --- */}
            <Route path="dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
            <Route path="profile" element={<AppLayout><ProfilePage /></AppLayout>} />
            <Route path="settings" element={<AppLayout><SettingsPage /></AppLayout>} />
            <Route path="courses" element={<AppLayout><MyCoursesPage /></AppLayout>} />
            <Route path="courses/:courseId" element={<AppLayout><CourseDetailsPage /></AppLayout>} />
            <Route path="courses/:courseId/lessons/:lessonId" element={<AppLayout><LessonPage /></AppLayout>} />
            <Route path="courses/:courseId/assignments" element={<AppLayout><AssignmentsPage /></AppLayout>} />
            <Route path="progress" element={<AppLayout><ProgressPage /></AppLayout>} />
            <Route path="certificates" element={<AppLayout><CertificatesPage /></AppLayout>} />
            <Route path="calendar" element={<AppLayout><CalendarPage /></AppLayout>} />
            <Route path="bookmarks" element={<AppLayout><BookmarksPage /></AppLayout>} />
            <Route path="community" element={<AppLayout><CommunityPage /></AppLayout>} />
            <Route path="support" element={<AppLayout><SupportPage /></AppLayout>} />


          </Routes>
        </HashRouter>
      </GlobalProvider>
    </AuthProvider>
  );
};

export default App;
