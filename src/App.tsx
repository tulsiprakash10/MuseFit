import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Sidebar, MobileNav } from './components/Navigation';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { WardrobePage } from './pages/WardrobePage';
import { AIMusePage } from './pages/AIMusePage';
import { OutfitDetailPage } from './pages/OutfitDetailPage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import { LogoutPage } from './pages/LogoutPage';
import CloudinaryUpload from './components/CloudinaryUpload';

const AppContent = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const isAuth = ['/login', '/signup', '/logout'].includes(location.pathname);
  const showNav = !isLanding && !isAuth;

  return (
    <div className="min-h-screen bg-background">
      {<Header />}
      
      <div className="flex">
        {showNav && <Sidebar />}
        <main className={`flex-1 transition-all px-6 py-8 ${showNav ? 'md:ml-64 md:px-12 lg:px-24 pt-24' : 'pt-20'}`}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/wardrobe" element={<WardrobePage />} />
            <Route path="/ai-muse" element={<AIMusePage />} />
            <Route path="/outfit/:id" element={<OutfitDetailPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/logout" element={<LogoutPage />} />
            <Route
              path="/upload"
              element={
                <div>
                  <h1 className="text-3xl font-headline font-bold text-on-surface mb-4">Upload Image</h1>
                  <CloudinaryUpload />
                </div>
              }
            />
          </Routes>
        </main>
      </div>

      {showNav && <MobileNav />}
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
