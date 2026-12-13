import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AdminToastProvider } from './components/AdminUI';
import { AdminLayout } from './components/AdminLayout';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminContentPage } from './pages/AdminContentPage';
import { AdminFactsPage } from './pages/AdminFactsPage';
import { AdminPlanetsPage } from './pages/AdminPlanetsPage';
import { AdminGalaxiesPage } from './pages/AdminGalaxiesPage';
import { AdminStarsPage } from './pages/AdminStarsPage';
import { AdminMissionsPage } from './pages/AdminMissionsPage';
import { AdminSpeciesPage } from './pages/AdminSpeciesPage';
import { AdminEvolutionPage } from './pages/AdminEvolutionPage';
import { AdminAtlasPage } from './pages/AdminAtlasPage';
import { AdminMediaPage } from './pages/AdminMediaPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminAnalyticsPage } from './pages/AdminAnalyticsPage';
import { AdminInquiriesPage } from './pages/AdminInquiriesPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { AdminProfilePage } from './pages/AdminProfilePage';

export const AdminRouter: React.FC = () => {
  return (
    <AdminAuthProvider>
      <AdminToastProvider>
        <Routes>
          <Route path="/universefactcontrol" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="facts" element={<AdminFactsPage />} />
            <Route path="planets" element={<AdminPlanetsPage />} />
            <Route path="galaxies" element={<AdminGalaxiesPage />} />
            <Route path="stars" element={<AdminStarsPage />} />
            <Route path="missions" element={<AdminMissionsPage />} />
            <Route path="species" element={<AdminSpeciesPage />} />
            <Route path="evolution" element={<AdminEvolutionPage />} />
            <Route path="atlas" element={<AdminAtlasPage />} />
            <Route path="media" element={<AdminMediaPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/universefactcontrol" replace />} />
        </Routes>
      </AdminToastProvider>
    </AdminAuthProvider>
  );
};

export default AdminRouter;
