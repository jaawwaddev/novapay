import React from 'react';
import { Settings, Shield, Bell, HelpCircle, LogOut } from 'lucide-react';
import { Button } from '../components/Button';

export const ProfileScreen: React.FC = () => {
  return (
    <div className="pb-32 px-6 pt-8 max-w-md mx-auto min-h-screen">
        <h1 className="text-2xl font-bold text-slate-800 mb-8">Profile</h1>
        
        <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-indigo-400 to-pink-400 mb-4">
                <img src="https://picsum.photos/seed/user/200/200" className="w-full h-full rounded-full object-cover border-4 border-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Alex Johnson</h2>
            <p className="text-slate-500">@alexj_wallet</p>
        </div>

        <div className="space-y-3">
            {[
                { icon: Settings, label: 'Preferences' },
                { icon: Shield, label: 'Security' },
                { icon: Bell, label: 'Notifications' },
                { icon: HelpCircle, label: 'Support' },
            ].map((item) => (
                <button key={item.label} className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-slate-100 rounded-xl text-slate-600">
                            <item.icon size={20} />
                        </div>
                        <span className="font-medium text-slate-700">{item.label}</span>
                    </div>
                </button>
            ))}

            <Button variant="ghost" className="w-full mt-8 text-rose-500 hover:bg-rose-50 hover:text-rose-600">
                <LogOut size={18} className="mr-2" /> Log Out
            </Button>
        </div>
    </div>
  );
};
