import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// Mock bill data
const BILLS = [
  { id: 1, name: 'Electricity', cardNumber: '1234', amount: 120.50, daysLeft: 5, color: 'from-amber-200 to-orange-300' },
  { id: 2, name: 'Internet', cardNumber: '5678', amount: 89.99, daysLeft: 12, color: 'from-blue-200 to-indigo-300' },
  { id: 3, name: 'Water', cardNumber: '9012', amount: 45.00, daysLeft: 8, color: 'from-cyan-200 to-blue-300' },
];

export const PaymentScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-32 px-6 pt-8 max-w-md mx-auto min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-slate-100 rounded-full">
            <ArrowLeft className="text-slate-800" />
        </button>
        <h1 className="text-lg font-bold text-slate-900">Payment</h1>
        <div className="w-8" />
      </div>

      <div className="space-y-6">
        {/* Bill Cards (Horizontal Scroll) */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar">
            {BILLS.map((bill) => (
                <motion.div 
                    key={bill.id}
                    className={`min-w-[280px] h-[180px] rounded-[2rem] bg-gradient-to-br ${bill.color} p-6 relative overflow-hidden shadow-lg shadow-indigo-500/10`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    {/* Abstract Pattern */}
                    <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay" />

                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-xs font-semibold text-slate-800 opacity-60 uppercase tracking-wider">{bill.name}</p>
                            <p className="font-bold text-lg text-slate-900 mt-1">xxxx xxxx {bill.cardNumber}</p>
                        </div>
                        <div className="bg-white/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                            <p className="text-[10px] font-bold text-slate-800">Due in {bill.daysLeft} days</p>
                        </div>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                        <div>
                            <p className="text-xs text-slate-800 opacity-60 mb-1">Amount Due</p>
                            <p className="text-2xl font-bold text-slate-900">${bill.amount.toFixed(2)}</p>
                        </div>
                        {/* Pure CSS/SVG Donut visualization placeholder */}
                         <div className="relative w-12 h-12">
                             <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                                <path className="text-white/30" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                <path className="text-slate-900" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                             </svg>
                         </div>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mb-8">
            <div className="w-6 h-1.5 bg-slate-800 rounded-full" />
            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
        </div>

        {/* Statistic Section */}
        <div>
            <h2 className="text-lg font-bold text-slate-800 mb-4">Statistic</h2>
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="w-20 h-20">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={[{value: 40}, {value: 60}]}
                                innerRadius={25}
                                outerRadius={35}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                <Cell fill="#fcd34d" />
                                <Cell fill="#10b981" />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex-1 ml-6 flex justify-around">
                     <div>
                         <div className="flex items-center gap-2 mb-1">
                             <div className="w-2 h-2 rounded-full bg-emerald-500" />
                             <span className="text-xs text-slate-500">Income</span>
                         </div>
                         <p className="font-bold text-slate-900">$680</p>
                     </div>
                     <div>
                         <div className="flex items-center gap-2 mb-1">
                             <div className="w-2 h-2 rounded-full bg-amber-300" />
                             <span className="text-xs text-slate-500">Expense</span>
                         </div>
                         <p className="font-bold text-slate-900">$1,120</p>
                     </div>
                </div>
            </div>
        </div>

        {/* Payment History List */}
        <div>
            <div className="flex justify-between items-center mb-4 mt-8">
                <h2 className="text-lg font-bold text-slate-800">History</h2>
                <span className="text-xs text-slate-500 font-medium">See More</span>
            </div>
            {/* Reusing a couple items from mock data for visual */}
             <div className="space-y-4">
                 <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                         <img src="https://picsum.photos/seed/mia/100/100" className="w-10 h-10 rounded-full" />
                         <div>
                             <p className="font-bold text-sm text-slate-800">Mia Park</p>
                             <p className="text-xs text-slate-400">08 Nov 2025</p>
                         </div>
                     </div>
                     <div className="text-right">
                         <p className="font-bold text-sm text-slate-800">+$120.00</p>
                         <p className="text-xs text-slate-400">Transfer In</p>
                     </div>
                 </div>
                 <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                         <img src="https://picsum.photos/seed/netflix/100/100" className="w-10 h-10 rounded-full" />
                         <div>
                             <p className="font-bold text-sm text-slate-800">Netflix</p>
                             <p className="text-xs text-slate-400">06 Nov 2025</p>
                         </div>
                     </div>
                     <div className="text-right">
                         <p className="font-bold text-sm text-slate-800">-$13.99</p>
                         <p className="text-xs text-slate-400">Subscription</p>
                     </div>
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
};
