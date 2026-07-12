import { Routes, Route } from "react-router-dom";

import LandingPage from "../../pages/LandingPage";
import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";
import DashboardPage from "../../pages/DashboardPage";
import ComponentPlayground from "../../pages/ComponentPlayground";
import ChatPage from "../../pages/dashboard/ChatPage";
import ProtectedRoute from "../../components/auth/ProtectedRoute";
import BlogPage from "../../pages/dashboard/BlogPage";
import EmailPage from "../../pages/dashboard/EmailPage";
import InstagramPage from "../../pages/dashboard/InstagramPage";
import YouTubePage from "../../pages/dashboard/YouTubePage";
import SEOPage from "../../pages/dashboard/SEOPage";
import IdeasPage from "../../pages/dashboard/IdeasPage";
import HistoryPage from "../../pages/dashboard/HistoryPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard/chat"
  element={
    <ProtectedRoute>
      <ChatPage />
    </ProtectedRoute>
  }
/>
      <Route
        path="/playground"
        element={<ComponentPlayground />}
      />
      <Route
  path="/dashboard/blog"
  element={
    <ProtectedRoute>
      <BlogPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/email"
  element={
    <ProtectedRoute>
      <EmailPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/instagram"
  element={
    <ProtectedRoute>
      <InstagramPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/youtube"
  element={
    <ProtectedRoute>
      <YouTubePage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/seo"
  element={
    <ProtectedRoute>
      <SEOPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard/ideas"
  element={
    <ProtectedRoute>
      <IdeasPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/history"
  element={
    <ProtectedRoute>
      <HistoryPage />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default AppRouter;