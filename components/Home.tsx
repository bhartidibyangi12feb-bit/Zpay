
import React, { useState } from 'react';
import { CreditCard, Send, Plus, Search, Bell, Smartphone, House, ShieldCheck, X, Zap } from 'lucide-react';

interface HomeProps {
  balance: number;
  onScan: () => void;
  onHistory: () => void;
  onAddMoney: (amount: number) => void;
}

const Home: React.FC<HomeProps> = ({ balance, onScan, onHistory, onAddMoney }) => {
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [addAmount, setAddAmount] = useState('');

  const handleConfirmAdd = () => {
    const val = parseFloat(addAmount);
    if (!isNaN(val) && val > 0) {
      onAddMoney(val);
      setAddAmount('');
      setShowAddMoney(false);
    }
  };

  return (
    <div className="p-6 space-y-7 h-full animate-fade-in overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-200">
            JS
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Good Morning</p>
            <p className="text-base font-black text-slate-900">John Smith</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all"><Search size={20} className="text-slate-600"/></button>
          <div className="relative">
            <button className="p-2.5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all"><Bell size={20} className="text-slate-600"/></button>
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </div>
        </div>
      </div>

      {/* Main Wallet Card */}
      <div className="relative overflow-hidden bg-[#4f46e5] rounded-[2.5rem] p-7 text-white shadow-[0_25px_50px_-12px_rgba(79,70,229,0.5)] group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-700">
          <Zap size={150} fill="white" />
        </div>
        
        <div className="flex justify-between items-start mb-10">
          <div className="space-y-1">
            <p className="text-indigo-100/70 text-[11px] font-bold uppercase tracking-widest">Total Balance</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-medium text-indigo-200/80">₹</span>
              <h2 className="text-4xl font-black tracking-tight">{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h2>
            </div>
          </div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
            <CreditCard size={20} />
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={onScan} className="flex-1 bg-white text-indigo-600 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 active:scale-[0.98] transition-all shadow-xl shadow-indigo-900/20">
            <Send size={16} /> Pay Now
          </button>
          <button onClick={() => setShowAddMoney(true)} className="flex-1 bg-white/10 backdrop-blur-md py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/20 active:scale-[0.98] transition-all">
            <Plus size={16} /> Add Money
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="space-y-4">
        <h3 className="font-black text-slate-900 text-lg flex items-center justify-between px-1">
          Smart Services
          <button className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">View All</button>
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: <Smartphone className="text-blue-500" />, label: 'Mobile' },
            { icon: <House className="text-orange-500" />, label: 'Electricity' },
            { icon: <Zap className="text-purple-500" />, label: 'Broadband' },
            { icon: <ShieldCheck className="text-emerald-500" />, label: 'Insurance' },
          ].map((item, i) => (
            <button key={i} className="flex flex-col items-center gap-3 active:scale-90 transition-transform">
              <div className="w-15 h-15 bg-white rounded-3xl shadow-[0_8px_15px_-3px_rgba(0,0,0,0.05)] border border-slate-50 flex items-center justify-center aspect-square w-full">
                {item.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity Mini-List */}
      <div className="space-y-4">
        <h3 className="font-black text-slate-900 text-lg px-1">Quick Pay</h3>
        <div className="flex gap-5 overflow-x-auto hide-scrollbar py-2">
          {['Rahul', 'Priya', 'Amit', 'Sonia', 'Vikram'].map((name, i) => (
            <button key={i} className="flex flex-col items-center gap-2.5 flex-shrink-0 group">
              <div className="w-16 h-16 rounded-[2rem] p-1 bg-white shadow-md border border-slate-100 group-active:scale-95 transition-all">
                <img src={`https://picsum.photos/seed/${name}/100`} className="w-full h-full rounded-[1.8rem] object-cover" alt={name} />
              </div>
              <span className="text-xs font-bold text-slate-600">{name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Add Money Modal */}
      {showAddMoney && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[200] flex items-end animate-fade-in">
          <div className="w-full bg-white rounded-t-[3rem] p-9 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.3)] animate-slide-up">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-slate-900">Add Cash</h3>
              <button onClick={() => setShowAddMoney(false)} className="p-2.5 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-colors"><X size={20} className="text-slate-600"/></button>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Deposit Amount</p>
                <div className="flex items-center gap-3 border-b-[3px] border-indigo-600 pb-4">
                  <span className="text-4xl font-black text-indigo-600">₹</span>
                  <input 
                    type="number" 
                    autoFocus
                    value={addAmount}
                    onChange={(e) => setAddAmount(e.target.value)}
                    placeholder="0.00"
                    className="text-5xl font-black text-slate-900 w-full outline-none placeholder:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[100, 500, 2000].map(amt => (
                  <button key={amt} onClick={() => setAddAmount(amt.toString())} className="py-2.5 bg-indigo-50 text-indigo-700 font-bold rounded-xl border border-indigo-100 hover:bg-indigo-100">
                    +₹{amt}
                  </button>
                ))}
              </div>

              <button 
                onClick={handleConfirmAdd}
                disabled={!addAmount || parseFloat(addAmount) <= 0}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-[0_15px_30px_-5px_rgba(79,70,229,0.4)] active:scale-[0.98] disabled:opacity-50 transition-all"
              >
                Proceed to Pay ₹{parseFloat(addAmount).toLocaleString() || '0'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default Home;
