import React, { useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from './app/guards';
import {
  clearAuthSession,
  getAuthSession,
  setAuthSession,
} from './features/auth/authStorage';
import type { AuthUser } from './features/auth/types';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import ForgotPasswordPage from './features/auth/ForgotPasswordPage';
import CheckEmailPage from './features/auth/CheckEmailPage';
import ResetPasswordPage from './features/auth/ResetPasswordPage';
import AuthSuccessPage from './features/auth/AuthSuccessPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import VerifyEmailPage from './features/auth/VeriefyEmailPage';
import ResendVerificationPage from './features/auth/ResendVerificationPage';

interface AppShellProps {
  user: AuthUser | null;
  onLogout: () => void;
}
const handleLogout = () => {
  localStorage.removeItem('token');
  Navigate('/login', { replace: true });
};

function AppShell({ user, onLogout }: AppShellProps) {
  return (
    <div className="flex h-screen bg-[#FAFAFB] text-gray-900 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header user={user} onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto px-8 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-500 mt-1">
        Sahifa skeleti tayyor — keyingi bosqichda mazmuni to&apos;ldiriladi.
      </p>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(() => getAuthSession());
  const isAuthenticated = Boolean(user);

  const handleAuthSuccess = (authUser: AuthUser) => {
    setAuthSession(authUser);
    setUser(authUser);
  };

  const handleLogout = () => {
    clearAuthSession();
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Bosh sahifa ("/") */}
        <Route
          path="/"
          element={
            <Navigate
              to={isAuthenticated ? '/dashboard' : '/login'}
              replace
            />
          }
        />

        {/* 1. OCHIQ SAHIFALAR (faqat login qilmaganlar uchun) */}
        <Route element={<PublicRoute isAuthenticated={isAuthenticated} />}>
          <Route
            path="/login"
            element={<LoginPage onAuthSuccess={handleAuthSuccess} />}
          />
          <Route
            path="/register"
            element={<RegisterPage onAuthSuccess={handleAuthSuccess} />}
          />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/check-email" element={<CheckEmailPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth-success" element={<AuthSuccessPage />} />
          <Route path="/check-email" element={<CheckEmailPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route
  path="/resend-verification"
  element={<ResendVerificationPage />}
/>
        </Route>

        {/* 2. HIMOYALANGAN SAHIFALAR (faqat login qilganlar uchun) */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route element={<AppShell user={user} onLogout={handleLogout} />}>
            <Route
              path="/dashboard"
              element={<PlaceholderPage title="Dashboard (/dashboard)" />}
            />
            <Route
              path="/workspaces"
              element={<PlaceholderPage title="Workspaces (/workspaces)" />}
            />
            <Route
              path="/workspaces/:id"
              element={<PlaceholderPage title="Workspace Detail (/workspaces/:id)" />}
            />
            <Route
              path="/projects/:id/board"
              element={<PlaceholderPage title="Kanban Board (/projects/:id/board)" />}
            />
            <Route
              path="/projects/:id/list"
              element={<PlaceholderPage title="Task List (/projects/:id/list)" />}
            />
            <Route
              path="/projects/:id/calendar"
              element={<PlaceholderPage title="Task Calendar (/projects/:id/calendar)" />}
            />
            <Route
              path="/tasks/:id"
              element={<PlaceholderPage title="Task Detail (/tasks/:id)" />}
            />
            <Route
              path="/team"
              element={<PlaceholderPage title="Team (/team)" />}
            />
            <Route
              path="/notifications"
              element={<PlaceholderPage title="Notifications (/notifications)" />}
            />
            <Route
              path="/activity"
              element={<PlaceholderPage title="Activity (/activity)" />}
            />
            <Route
              path="/settings/profile"
              element={<PlaceholderPage title="Profile Settings (/settings/profile)" />}
            />
            <Route
              path="/settings/workspace"
              element={<PlaceholderPage title="Workspace Settings (/settings/workspace)" />}
            />
          </Route>
        </Route>

        {/* 3. BOSHQA BARCHA MANZILLAR */}
        <Route
          path="*"
          element={
            <Navigate
              to={isAuthenticated ? '/dashboard' : '/login'}
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}