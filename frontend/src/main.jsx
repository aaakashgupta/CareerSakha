import { createRoot } from "react-dom/client";
import "./index.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext.jsx";

// ================= PUBLIC PAGES =================

import AppLayout from "./pages/public/AppLayout.jsx";
import HomePage from "./pages/public/HomePage.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import SignupPage from "./pages/public/SignupPage.jsx";
import FeaturesPage from "./pages/public/FeaturesPage.jsx";

// ================= DASHBOARD =================

import DashboardPage from "./pages/Protected/DashboardPage.jsx";
import DashboardHome from "./pages/Protected/DashboardHome.jsx";

// ================= PROTECTED PAGES =================

// ⭐ NEW PROFILE PAGE
import ProfilePage from "./pages/profile/Profile.jsx";

import JobsPage from "./pages/Protected/JobsPage.jsx";
import InternshipsPage from "./pages/Protected/InternshipsPage.jsx";
import HackathonsPage from "./pages/Protected/HackathonsPage.jsx";
import QuizPage from "./pages/Protected/QuizPage.jsx";
import CareerAssessmentPage from "./pages/Protected/CareerAssessmentPage.jsx";
import LearningRoadmapPage from "./pages/Protected/LearningRoadmapPage.jsx";
import ResumeAnalyzerPage from "./pages/Protected/ResumeAnalyzerPage.jsx";

import ResumeBuilder from "./pages/resume/ResumeBuilder.jsx";

import MockInterviewPage from "./pages/Protected/MockInterviewPage.jsx";
import InterviewSessionPage from "./pages/Protected/InterviewSessionPage.jsx";
import InterviewResultPage from "./pages/Protected/InterviewResultPage.jsx";

import CompanyHub from "./pages/Protected/CompanyHub.jsx";
import CompanyDetailsPage from "./pages/Protected/CompanyDetailsPage.jsx";

import NotificationsPage from "./pages/Protected/NotificationsPage.jsx";
import SettingsPage from "./pages/Protected/SettingsPage.jsx";

// ================= ADMIN PAGES =================

import AdminDashboardPage from "./pages/Protected/AdminDashboardPage.jsx";
import AdminAddQuizPage from "./pages/Protected/AdminAddQuizPage.jsx";

// ==================================================
// APP
// ==================================================

createRoot(document.getElementById("root")).render(
  <BrowserRouter>

    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
    >

      <AuthProvider>

        {/* Toast Notifications */}
        <Toaster position="top-center" />

        <Routes>

          {/* ==================================================
              PUBLIC ROUTES
          ================================================== */}

          <Route
            path="/"
            element={<AppLayout />}
          >

            <Route
              index
              element={<HomePage />}
            />

            <Route
              path="login"
              element={<LoginPage />}
            />

            <Route
              path="signup"
              element={<SignupPage />}
            />

            <Route
              path="features"
              element={<FeaturesPage />}
            />

          </Route>


          {/* ==================================================
              DASHBOARD
          ================================================== */}

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          >

            {/* Dashboard Home */}

            <Route
              index
              element={<DashboardHome />}
            />


            {/* =================================================
                PROFILE
            ================================================= */}

            <Route
              path="profile"
              element={<ProfilePage />}
            />


            {/* =================================================
                JOBS
            ================================================= */}

            <Route
              path="jobs"
              element={<JobsPage />}
            />


            {/* =================================================
                INTERNSHIPS
            ================================================= */}

            <Route
              path="internships"
              element={<InternshipsPage />}
            />


            {/* =================================================
                HACKATHONS
            ================================================= */}

            <Route
              path="hackathons"
              element={<HackathonsPage />}
            />


            {/* =================================================
                QUIZ
            ================================================= */}

            <Route
              path="quiz"
              element={<QuizPage />}
            />


            {/* =================================================
                COMPANIES
            ================================================= */}

            <Route
              path="companies"
              element={<CompanyHub />}
            />

            <Route
              path="company/:companyName"
              element={<CompanyDetailsPage />}
            />


            {/* =================================================
                CAREER ASSESSMENT
            ================================================= */}

            <Route
              path="career-assessment"
              element={<CareerAssessmentPage />}
            />


            {/* =================================================
                ROADMAP
            ================================================= */}

            <Route
              path="roadmap"
              element={<LearningRoadmapPage />}
            />


            {/* =================================================
                RESUME BUILDER
            ================================================= */}

            <Route
              path="resume-builder"
              element={<ResumeBuilder />}
            />


            {/* =================================================
                RESUME ANALYZER
            ================================================= */}

            <Route
              path="resume-analyzer"
              element={<ResumeAnalyzerPage />}
            />


            {/* =================================================
                MOCK INTERVIEW
            ================================================= */}

            <Route
              path="mock-interview"
              element={<MockInterviewPage />}
            />

            <Route
              path="mock-interview/session"
              element={<InterviewSessionPage />}
            />

            <Route
              path="mock-interview/result"
              element={<InterviewResultPage />}
            />


            {/* =================================================
                NOTIFICATIONS
            ================================================= */}

            <Route
              path="notifications"
              element={<NotificationsPage />}
            />


            {/* =================================================
                SETTINGS
            ================================================= */}

            <Route
              path="settings"
              element={<SettingsPage />}
            />


            {/* =================================================
                ADMIN
            ================================================= */}

            <Route
              path="admin"
              element={<AdminDashboardPage />}
            />

            <Route
              path="admin/add-quiz"
              element={<AdminAddQuizPage />}
            />

          </Route>


          {/* ==================================================
              404 PAGE
          ================================================== */}

          <Route
            path="*"
            element={
              <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <div className="text-center">

                  <h1 className="text-6xl font-bold text-gray-900">
                    404
                  </h1>

                  <p className="mt-3 text-gray-500">
                    Page Not Found
                  </p>

                </div>

              </div>
            }
          />

        </Routes>

      </AuthProvider>

    </ThemeProvider>

  </BrowserRouter>
);