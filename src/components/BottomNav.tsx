import React from 'react';
import { Home, Wallet, PieChart, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Wallet, label: 'Wallet', path: '/wallet' }, 
    { icon: PieChart, label: 'Stats', path: '/statistics' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 px-6 z-50 flex justify-center pointer-events-none">
      <div className="bg-white/90 backdrop-blur-xl border border-white/40 shadow-xl shadow-indigo-500/10 rounded-[2.5rem] px-6 py-4 flex items-center justify-between w-full max-w-md pointer-events-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="relative flex flex-col items-center justify-center w-14 h-12 group"
            >
              {isActive && (
                 <motion.div
                   layoutId="nav-pill"
                   className="absolute -top-6 w-1 h-1 bg-slate-900 rounded-full"
                   transition={{ type: "spring", stiffness: 500, damping: 30 }}
                 />
              )}
              <item.icon 
                size={24} 
                className={`transition-colors duration-300 ${isActive ? 'text-slate-900 stroke-[2.5px]' : 'text-slate-400 stroke-[2px]'}`} 
              />
              <span className={`text-[10px] mt-1 font-medium transition-colors duration-300 ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};