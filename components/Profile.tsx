
import React from 'react';
import { ArrowLeft, Settings, Shield, Bell, HelpCircle, LogOut, ChevronRight, CreditCard } from 'lucide-react';

interface ProfileProps {
  onBack: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onBack }) => {
  const menuItems = [
    { icon: <CreditCard className="text-blue-500" />, label: 'Bank Accounts', sub: 'Linked Banks & Cards' },
    { icon: <Shield className="text-green-500" />, label: 'Security & Privacy', sub: 'Passcode, Biometrics' },
    { icon: <Bell className="text-orange-500" />, label: 'Notifications', sub: 'Payment Alerts, Offers' },
    { icon: <HelpCircle className="text-indigo-500" />, label: 'Help & Support', sub: 'FAQs, Contact Us' },
  ];

  return (
    <div className="h-full bg-slate-50 flex flex-col">
      <div className="p-4 pt-6 flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm">
          <ArrowLeft size={24} className="text-slate-700" />
        </button>
        <button className="p-2 bg-white rounded-full shadow-sm">
          <Settings size={24} className="text-slate-700" />
        </button>
      </div>

      <div className="px-8 pb-8 pt-4 flex flex-col items-center">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl">
             <img src="https://picsum.photos/seed/profile/200" className="w-full h-full rounded-full object-cover" alt="Profile" />
          </div>
          <div className="absolute bottom-0 right-0 bg-indigo-600 p-1.5 rounded-full ring-2 ring-white">
            <Settings size={14} className="text-white" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-slate-800">John Smith</h2>
        <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">john.smith@okaxis</p>
        
        <div className="mt-6 flex gap-3">
          <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Trust</p>
            <p className="text-sm font-bold text-indigo-600">Level 4</p>
          </div>
          <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
             <p className="text-[10px] font-bold text-slate-400 uppercase">Badges</p>
             <p className="text-sm font-bold text-indigo-600">12 Won</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[3rem] p-8 shadow-2xl">
        <div className="space-y-2">
          {menuItems.map((item, i) => (
            <button key={i} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-white transition-colors">
                  {item.icon}
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">{item.label}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          ))}
        </div>

        <button className="w-full mt-8 flex items-center justify-center gap-2 p-4 text-rose-500 font-bold border-t border-slate-50">
          <LogOut size={20} /> Logout Account
        </button>
      </div>
    </div>
  );
};

export default Profile;
