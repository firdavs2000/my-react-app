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
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Sidebar + Header ni bitta qobiqqa oluvchi layout
function AppShell() {
  return (
    <div className="flex h-screen bg-[#FAFAFB] text-gray-900 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {/* Tanlangan ichki sahifa shu yerda ko'rinadi */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Hali tayyorlanayotgan sahifalar uchun vaqtinchalik komponent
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

  // handleLogout ni keyin Header yoki Sidebar ga prop qilib uzatamiz
  void handleLogout;

  return (
    <BrowserRouter>
      <Routes>
        {/* 1. OCHIQ SAHIFALAR (faqat login qilmaganlar uchun) */}
        <Route element={<PublicRoute isAuthenticated={isAuthenticated} />}>
          <Route
            path="/login"
            element={<LoginPage onAuthSuccess={handleAuthSuccess} />}
          />
          <Route
            path="/register"
            element={<PlaceholderPage title="Register (/register)" />}
          />
        </Route>

        {/* 2. HIMOYALANGAN SAHIFALAR (faqat login qilganlar uchun) */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route element={<AppShell />}>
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