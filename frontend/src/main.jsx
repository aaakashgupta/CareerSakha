import { createRoot } from "react-dom/client";
import "./index.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext.jsx";

// Public Pages
import AppLayout from "./pages/public/AppLayout.jsx";
import HomePage from "./pages/public/HomePage.jsx";
import LoginPage from "./pages/public/LoginPage.jsx";
import SignupPage from "./pages/public/SignupPage.jsx";
import FeaturesPage from "./pages/public/FeaturesPage.jsx";

// Dashboard
import DashboardPage from "./pages/Protected/DashboardPage.jsx";
import DashboardHome from "./pages/Protected/DashboardHome.jsx";

// Protected Pages
import ProfilePage from "./pages/Protected/ProfilePage.jsx";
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

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <Toaster position="top-center" />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route path="features" element={<FeaturesPage />} />
          </Route>
          <Route path="hackathons" element={<HackathonsPage />} />
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardPage />}>
            <Route index element={<DashboardHome />} />

            <Route path="profile" element={<ProfilePage />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="internships" element={<InternshipsPage />} />
            <Route path="hackathons" element={<HackathonsPage />} />
            <Route path="quiz" element={<QuizPage />} />

            <Route
              path="career-assessment"
              element={<CareerAssessmentPage />}
            />

            <Route
              path="roadmap"
              element={<LearningRoadmapPage />}
            />

            <Route
              path="resume-analyzer"
              element={<ResumeAnalyzerPage />}
            />

            <Route
              path="resume-builder"
              element={<ResumeBuilder />}
            />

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

            <Route path="companies" element={<CompanyHub />} />

            <Route
              path="company/:companyName"
              element={<CompanyDetailsPage />}
            />

            <Route
              path="notifications"
              element={<NotificationsPage />}
            />

            <Route
              path="settings"
              element={<SettingsPage />}
            />
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={
              <h1
                style={{
                  textAlign: "center",
                  marginTop: "100px",
                  fontSize: "40px",
                }}
              >
                404 - Page Not Found
              </h1>
            }
          />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);