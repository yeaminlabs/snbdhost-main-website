import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { client } from './lib/appwrite';
import Layout from './components/Layout';
import Home from './pages/Home';
import N8NHosting from './pages/N8NHosting';
import DomainSearch from './pages/DomainSearch';
import SharedHosting from './pages/SharedHosting';
import VPSHosting from './pages/VPSHosting';
import Support from './pages/Support';
import Agent from './pages/Agent';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import AdminContent from './pages/admin/AdminContent';
import AdminSettings from './pages/admin/AdminSettings';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import ProtectedRoute from './components/ProtectedRoute';

import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { CMSProvider } from './contexts/CMSContext';
import { ThemeProvider } from './contexts/ThemeContext';



function App() {
  useEffect(() => {
    client.ping().then((response) => {
      console.log("Appwrite Check Connection: ", response);
    }, (error) => {
      console.log("Appwrite Check Connection: ", error);
    });
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <CMSProvider>
          <LanguageProvider>
            <ThemeProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/bn" element={<Home />} />

                  <Route path="/n8n-hosting" element={<N8NHosting />} />
                  <Route path="/bn/n8n-hosting" element={<N8NHosting />} />

                  <Route path="/domain" element={<DomainSearch />} />
                  <Route path="/bn/domain" element={<DomainSearch />} />

                  <Route path="/shared-hosting" element={<SharedHosting />} />
                  <Route path="/bn/shared-hosting" element={<SharedHosting />} />

                  <Route path="/vps" element={<VPSHosting />} />
                  <Route path="/bn/vps" element={<VPSHosting />} />

                  <Route path="/support" element={<Support />} />
                  <Route path="/bn/support" element={<Support />} />

                  <Route path="/agent" element={<Agent />} />
                  <Route path="/bn/agent" element={<Agent />} />


                  {/* User Dashboard */}
                  <Route path="/dashboard" element={<DashboardOverview />} />
                  <Route path="/bn/dashboard" element={<DashboardOverview />} />

                  {/* Admin Routes */}
                  <Route path="/admin/login" element={<AdminLogin />} />

                  <Route element={<ProtectedRoute />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/content" element={<AdminContent />} />
                    <Route path="/admin/settings" element={<AdminSettings />} />
                  </Route>
                </Routes>
              </Layout>
            </ThemeProvider>
          </LanguageProvider>
        </CMSProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
