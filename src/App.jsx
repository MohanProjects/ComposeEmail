import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import Contacts from './pages/Contacts';
import Automation from './pages/Automation';
import Library from './pages/Library';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Topbar from './components/Topbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import VerifyEmail from './pages/VerifyEmail';
import CreateEmailCampaign from './pages/CreateEmailCampaign';
import CampaignBuilder from './pages/CampaignBuilder';
import CreateContent from './pages/CreateContent';
import WelcomeTemplates from './pages/WelcomeTemplates';
import BasicTemplatesEditor from './pages/BasicTemplatesEditor';

// Protected route: checks localStorage token
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('nivohra_token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function AppLayout() {
  return (
    <div className="flex flex-col h-screen bg-[#f4f7fb] overflow-hidden text-gray-800 font-sans">
      <Topbar />
      <Navbar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/create-email-campaign" element={<CreateEmailCampaign />} />
            <Route path="/campaign-builder" element={<CampaignBuilder />} />
            <Route path="/create-content" element={<CreateContent />} />
            <Route path="/welcome-templates" element={<WelcomeTemplates />} />
            <Route path="/basic-templates-editor" element={<BasicTemplatesEditor />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/library" element={<Library />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

        {/* Floating chat icon */}
        <div className="fixed bottom-6 right-6 w-14 h-14 bg-[#0066ff] rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z" />
            <circle cx="8" cy="10" r="1.5" />
            <circle cx="12" cy="10" r="1.5" />
            <circle cx="16" cy="10" r="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Protected dashboard routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
