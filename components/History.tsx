
import React from 'react';
import { Transaction } from '../types';
import { ArrowLeft, Search, Filter, TrendingUp, TrendingDown } from 'lucide-react';

interface HistoryProps {
  transactions: Transaction[];
  onBack: () => void;
}

const History: React.FC<HistoryProps> = ({ transactions, onBack }) => {
  return (
    <div className="h-full bg-slate-50 flex flex-col">
      <div className="bg-white p-4 pt-6 sticky top-0 z-10 space-y-4 shadow-sm border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 text-slate-700">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-slate-800">History</h1>
          </div>
          <div className="flex gap-1">
             <button className="p-2 text-slate-500"><Search size={22} /></button>
             <button className="p-2 text-slate-500"><Filter size={22} /></button>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {['All', 'Paid', 'Received', 'Bills', 'Offers'].map((f) => (
            <button key={f} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${f === 'All' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-500'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="space-y-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Recent Transactions</p>
          
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div key={tx.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-slate-50 hover:border-indigo-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={tx.avatar} className="w-12 h-12 rounded-full object-cover border border-slate-100" alt={tx.name} />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white ring-2 ring-white ${tx.type === 'send' ? 'bg-rose-500' : 'bg-green-500'}`}>
                      {tx.type === 'send' ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{tx.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${tx.type === 'send' ? 'text-slate-800' : 'text-green-600'}`}>
                    {tx.type === 'send' ? '-' : '+'} ₹{tx.amount.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Success</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Month Summary Placeholder */}
        <div className="p-5 bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100 flex items-center justify-between">
           <div className="space-y-1">
             <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">October Spend</p>
             <h3 className="text-xl font-extrabold text-indigo-700">₹14,580</h3>
           </div>
           <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">vs Last Month</p>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-lg">+12%</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default History;
