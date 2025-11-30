import React from 'react';
import { Eye, EyeOff, ArrowRightLeft, Plus, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { TRANSACTIONS } from '../utils/data';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = React.useState(true);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="pb-32 px-6 pt-8 max-w-md mx-auto min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
            {/* Logo/Brand placeholder */}
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-md">N</div>
            <span className="font-bold text-lg text-slate-800 tracking-tight">NovaPay</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
            <img src="https://picsum.photos/seed/user/100/100" alt="User" className="w-full h-full object-cover" />
        </div>
      </motion.div>

      {/* Wallet Balance Card */}
      <motion.div 
        variants={itemVariants} 
        className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white p-8 mb-8 shadow-xl shadow-indigo-500/30"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl transform -translate-x-10 translate-y-10" />
        
        <p className="text-indigo-100 text-sm font-medium mb-2">Total Balance</p>
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            {showBalance ? '$15,123.45' : '$ ••••••••'}
          </h1>
          <button onClick={() => setShowBalance(!showBalance)} className="opacity-70 hover:opacity-100 transition-opacity">
            {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        <div className="flex gap-4">
          <Button 
            variant="secondary"
            className="flex-1 bg-white text-slate-900 hover:bg-slate-50 text-sm py-3 rounded-xl"
            onClick={() => navigate('/wallet')}
          >
            Send
          </Button>
          <Button 
            variant="secondary"
            className="flex-1 bg-white text-slate-900 hover:bg-slate-50 border border-slate-100 shadow-sm text-sm py-3 rounded-xl"
            onClick={() => navigate('/wallet')}
          >
            Request
          </Button>
        </div>
      </motion.div>

      {/* Promo Banner */}
      <motion.div variants={itemVariants} className="bg-white/60 backdrop-blur-md rounded-2xl p-4 mb-8 flex items-center justify-between border border-white/50 shadow-sm">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <CreditCard size={18} />
            </div>
            <span className="text-sm font-semibold text-slate-800">New promo available!</span>
        </div>
        <Button size="sm" className="bg-indigo-600 text-white text-xs px-4 py-2 rounded-full h-auto shadow-md shadow-indigo-200">
            Get it
        </Button>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>
          <span className="text-xs text-slate-500 font-medium cursor-pointer">See All</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Transfer', icon: ArrowRightLeft, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Top Up', icon: Plus, color: 'text-orange-500', bg: 'bg-orange-50' },
            { label: 'Payment', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((action, idx) => (
            <button key={idx} className="flex flex-col items-center gap-3 group" onClick={() => navigate('/wallet')}>
              <div className={`w-16 h-16 ${action.bg} rounded-[1.5rem] flex items-center justify-center transition-transform duration-300 group-active:scale-95 shadow-sm`}>
                <action.icon size={24} className={action.color} />
              </div>
              <span className="text-xs font-medium text-slate-600">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Transactions */}
      <motion.div variants={itemVariants}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">Transactions</h2>
          <span className="text-xs text-slate-500 font-medium cursor-pointer">See All</span>
        </div>
        
        <div className="space-y-4">
          {TRANSACTIONS.map((tx) => (
            <motion.div 
                key={tx.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/transaction/${tx.id}`)}
                className="flex items-center justify-between bg-white/70 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm hover:bg-white transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <img src={tx.avatar} alt={tx.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{tx.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-sm ${tx.type === 'income' ? 'text-emerald-600' : 'text-slate-800'}`}>
                  {tx.type === 'income' ? '+' : ''}${tx.amount.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{tx.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};