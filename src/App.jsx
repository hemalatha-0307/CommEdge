import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Statistics from './components/home/Statistics';
import Features from './components/home/Features';
import LearningFlow from './components/home/LearningFlow';
import FAQ from './components/home/FAQ';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './components/dashboard/DashboardLayout';
import AdminDashboard from './components/dashboard/AdminDashboard';
import MentorDashboard from './components/dashboard/MentorDashboard';
import MenteeDashboard from './components/dashboard/MenteeDashboard';

function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setView(userData.role);
  };

  const handleSignOut = () => {
    setUser(null);
    setView('home');
  };

  const renderDashboard = () => {
    const dashboardContent = {
      admin: <AdminDashboard user={user} />,
      mentor: <MentorDashboard user={user} />,
      mentee: <MenteeDashboard user={user} />,
    };

    return (
      <DashboardLayout role={user?.role} user={user} onSignOut={handleSignOut}>
        {dashboardContent[user?.role]}
      </DashboardLayout>
    );
  };

  const renderContent = () => {
    switch (view) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'signup':
        return <Signup onBack={() => setView('home')} />;
      case 'admin':
      case 'mentor':
      case 'mentee':
        return renderDashboard();
      default:
        return (
          <>
            <Navbar onNavigate={setView} />
            <main>
              <Hero />
              <Statistics />
              <Features />
              <LearningFlow />
              <FAQ />
            </main>
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] selection:bg-soft-green/30">
      {renderContent()}
    </div>
  );
}

export default App;
