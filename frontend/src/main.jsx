
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

import { AuthProvider, useAuthContext } from "./context/AuthContext.jsx";

// SAKHAAI CHATBOT
import SakhaAI from "./components/chatbot/SakhaAI.jsx";

// PUBLIC PAGES
import AppLayout from "./pages/public/AppLayout.jsx";
import HomePage from "./pages/public/HomePage.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import SignupPage from "./pages/public/SignupPage.jsx";
import FeaturesPage from "./pages/public/FeaturesPage.jsx";

// DASHBOARD
import DashboardPage from "./pages/Protected/DashboardPage.jsx";
import DashboardHome from "./pages/Protected/DashboardHome.jsx";

// PROTECTED PAGES
import AICareerTwinPage from "./pages/Protected/AICareerTwinPage.jsx";
import ProfilePage from "./pages/Protected/ProfilePage.jsx";
import JobsPage from "./pages/Protected/JobsPage.jsx";
import InternshipsPage from "./pages/Protected/InternshipsPage.jsx";
import HackathonsPage from "./pages/Protected/HackathonsPage.jsx";
import QuizPage from "./pages/Protected/QuizPage.jsx";
import WeeklyCheckpointPage from "./pages/Protected/WeeklyCheckpointPage.jsx";
import CompanyChallengeArenaPage from "./pages/Protected/CompanyChallengeArenaPage.jsx";
import CareerAssessmentPage from "./pages/Protected/CareerAssessmentPage.jsx";
import LearningRoadmapPage from "./pages/Protected/LearningRoadmapPage.jsx";
import ResumeAnalyzerPage from "./pages/Protected/ResumeAnalyzerPage.jsx";
import ResumeBuilder from "./pages/resume/ResumeBuilder.jsx";
import MockInterviewPage from "./pages/Protected/MockInterviewPage.jsx";
import EnglishSpeakingPage from "./pages/Protected/EnglishSpeakingPage.jsx";
import InterviewSessionPage from "./pages/Protected/InterviewSessionPage.jsx";
import InterviewResultPage from "./pages/Protected/InterviewResultPage.jsx";
import CompanyHub from "./pages/Protected/CompanyHub.jsx";
import CompanyDetailsPage from "./pages/Protected/CompanyDetailsPage.jsx";
import NotificationsPage from "./pages/Protected/NotificationsPage.jsx";
import SettingsPage from "./pages/Protected/SettingsPage.jsx";

// ORGANIZER PAGE
import OrganizerPortalPage from "./pages/Protected/OrganizerPortalPage.jsx";

// ADMIN PAGES
import AdminDashboardPage from "./pages/Protected/AdminDashboardPage.jsx";
import AdminAddQuizPage from "./pages/Protected/AdminAddQuizPage.jsx";
import ManageQuizPage from "./pages/Protected/ManageQuizPage.jsx";
import ManageUsersPage from "./pages/Protected/ManageUsersPage.jsx";
import AdminCompetitionReviewPage from "./pages/Protected/AdminCompetitionReviewPage.jsx";

// AUTHENTICATION GUARD
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthContext();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

// APP ROUTES
function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="features" element={<FeaturesPage />} />
      </Route>

      {/* PROTECTED DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />

        {/* STUDENT PROFILE */}
        <Route path="profile" element={<ProfilePage />} />

        {/* OPPORTUNITIES */}
        <Route path="jobs" element={<JobsPage />} />
        <Route path="internships" element={<InternshipsPage />} />
        <Route path="hackathons" element={<HackathonsPage />} />

        {/* QUIZ */}
        <Route path="quiz" element={<QuizPage />} />
        <Route
          path="weekly-checkpoint"
          element={<WeeklyCheckpointPage />}
        />

        {/* COMPANY CHALLENGE ARENA */}
        <Route
          path="company-challenges"
          element={<CompanyChallengeArenaPage />}
        />

        {/* COMPANIES */}
        <Route path="companies" element={<CompanyHub />} />
        <Route path="company/:companyName" element={<CompanyDetailsPage />} />

        {/* CAREER PREPARATION */}
        <Route path="ai-career-twin" element={<AICareerTwinPage />} />
        <Route path="career-assessment" element={<CareerAssessmentPage />} />
        <Route path="roadmap" element={<LearningRoadmapPage />} />

        {/* RESUME */}
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="resume-analyzer" element={<ResumeAnalyzerPage />} />

        {/* INTERVIEW */}
        <Route path="mock-interview" element={<MockInterviewPage />} />
        <Route
          path="mock-interview/session"
          element={<InterviewSessionPage />}
        />
        <Route path="mock-interview/result" element={<InterviewResultPage />} />

        {/* ENGLISH SPEAKING */}
        <Route path="english-speaking" element={<EnglishSpeakingPage />} />

        {/* NOTIFICATIONS AND SETTINGS */}
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<SettingsPage />} />

        {/* ORGANIZER PORTAL */}
        <Route
          path="organizer-portal"
          element={<OrganizerPortalPage />}
        />

        {/* ADMIN */}
        <Route path="admin" element={<AdminDashboardPage />} />
        <Route path="admin/add-quiz" element={<AdminAddQuizPage />} />
        <Route path="admin/quizzes" element={<ManageQuizPage />} />
        <Route path="admin/users" element={<ManageUsersPage />} />
        <Route
          path="admin/competition-review"
          element={<AdminCompetitionReviewPage />}
        />
      </Route>

      {/* 404 PAGE */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
              <h1 className="text-5xl font-bold">404</h1>
              <p className="mt-3 text-muted-foreground">Page Not Found</p>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

// APPLICATION ROOT
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <Toaster position="top-center" />
        <AppRoutes />
        <SakhaAI />
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>,
);
