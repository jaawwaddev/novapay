import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

// Mock expense breakdown data
const EXPENSE_BREAKDOWN = [
  { name: 'Food', value: 450, fill: '#ec4899' },
  { name: 'Transport', value: 280, fill: '#6366f1' },
  { name: 'Shopping', value: 220, fill: '#f59e0b' },
  { name: 'Bills', value: 170, fill: '#10b981' },
];

export const StatisticsScreen: React.FC = () => {
  return (
    <div className="pb-32 px-6 pt-8 max-w-md mx-auto min-h-screen">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Financial Analysis</h1>
      
      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-indigo-100 mb-8 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        
        <h2 className="text-center text-sm font-semibold text-slate-500 mb-6">Expense Breakdown</h2>
        <div className="h-64 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={EXPENSE_BREAKDOWN}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                cornerRadius={10}
              >
                {EXPENSE_BREAKDOWN.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-slate-800">$1,120</span>
            <span className="text-xs text-slate-400">Total Spent</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
            {EXPENSE_BREAKDOWN.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                    <span className="text-sm font-bold text-slate-800 ml-auto">{Math.round((item.value / 1120) * 100)}%</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
