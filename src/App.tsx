import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './pages/HomeScreen';
import { TransactionDetailScreen } from './pages/TransactionDetailScreen';
import { PaymentScreen } from './pages/PaymentScreen';
import { StatisticsScreen } from './pages/StatisticsScreen';
import { ProfileScreen } from './pages/ProfileScreen';

const AppContent: React.FC = () => {
  const location = useLocation();
  
  // Hide bottom nav on detail screens
  const showBottomNav = !location.pathname.includes('/transaction/');

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 overflow-x-hidden font-sans relative">
        {/* Background Gradients (Global) */}
        <div className="fixed top-0 left-0 w-full h-screen overflow-hidden pointer-events-none z-0">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/30 rounded-full blur-[100px] animate-blob" />
             <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-pink-200/30 rounded-full blur-[100px] animate-blob animation-delay-2000" />
             <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-purple-200/30 rounded-full blur-[100px] animate-blob animation-delay-4000" />
        </div>

        <div className="relative z-10">
            <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route path="/wallet" element={<PaymentScreen />} />
                <Route path="/transaction/:id" element={<TransactionDetailScreen />} />
                <Route path="/statistics" element={<StatisticsScreen />} />
                <Route path="/profile" element={<ProfileScreen />} />
            </Routes>
        </div>
        
        {showBottomNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
