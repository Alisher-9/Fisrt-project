import { createBrowserRouter, Navigate } from 'react-router';
import { DashboardLayout } from './components/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { VisitorsPage } from './pages/VisitorsPage';
import { MessagesPage } from './pages/MessagesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CVManagerPage } from './pages/CVManagerPage';
import { SiteSettingsPage } from './pages/SiteSettingsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginPage />,
  },
  {
    path: '/dashboard',
    element: (
      <DashboardLayout>
        <DashboardPage />
      </DashboardLayout>
    ),
  },
  {
    path: '/visitors',
    element: (
      <DashboardLayout>
        <VisitorsPage />
      </DashboardLayout>
    ),
  },
  {
    path: '/messages',
    element: (
      <DashboardLayout>
        <MessagesPage />
      </DashboardLayout>
    ),
  },
  {
    path: '/projects',
    element: (
      <DashboardLayout>
        <ProjectsPage />
      </DashboardLayout>
    ),
  },
  {
    path: '/cv-manager',
    element: (
      <DashboardLayout>
        <CVManagerPage />
      </DashboardLayout>
    ),
  },
  {
    path: '/site-settings',
    element: (
      <DashboardLayout>
        <SiteSettingsPage />
      </DashboardLayout>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
