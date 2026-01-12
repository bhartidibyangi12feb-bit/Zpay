
import React, { useEffect, useState } from 'react';
import { Transaction } from '../types';
import { Check, Share2, Download, ArrowRight, Star, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

interface SuccessScreenProps {
  transaction: Transaction | null;
  onDone: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ transaction, onDone }) => {
  const [showContent, setShowContent] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!transaction) return null;

  return (
    <div className="h-full bg-green-600 flex flex-col relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-green-500 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-green-400 rounded-full opacity-20 blur-3xl"></div>

      <div className="flex-1 flex flex-col items-center justify-center text-white px-8 pt-10">
        {/* Main Success Visual */}
        <div className={`flex flex-col items-center transition-all duration-1000 transform ${showContent ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
          <div className="relative mb-6">
            <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.4)] animate-pulse-gentle">
              <Check size={56} className="text-green-600 stroke-[4px]" />
            </div>
            <div className="absolute -top-2 -right-2 bg-yellow-400 p-2.5 rounded-full shadow-lg border-2 border-white animate-bounce">
              <Star size={18} className="text-white fill-white" />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold mb-1 tracking-tight">Success!</h2>
          <p className="text-green-100 font-semibold opacity-90 text-center max-w-[240px]">
            Paid successfully to <span className="text-white underline decoration-white/30">{transaction.name}</span>
          </p>
          
          <div className="flex items-center justify-center gap-2 mt-8 py-2 px-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
            <span className="text-2xl font-medium text-green-100">₹</span>
            <span className="text-6xl font-black tracking-tighter">{transaction.amount.toLocaleString('en-IN')}</span>
          </div>

          <p className="mt-8 text-[11px] font-bold text-green-950/40 uppercase tracking-[0.3em]">
            {new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>

      {/* Transaction Summary Card */}
      <div className={`bg-slate-50 p-6 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.1)] transition-all duration-700 transform ${showContent ? 'translate-y-0' : 'translate-y-full'}`}>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Star size={18} />
              </div>
              <div>
                <p className="text-[11px] font-black text-indigo-800 uppercase tracking-widest leading-none">Reward Won!</p>
                <p className="text-[10px] text-slate-500 font-medium">Tap to reveal scratch card</p>
              </div>
            </div>
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-xl">
              🎁
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
             <button 
               onClick={() => setShowDetails(!showDetails)}
               className="w-full flex items-center justify-between py-2 px-2 text-slate-600"
             >
               <span className="text-sm font-bold">Transaction Details</span>
               {showDetails ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
             </button>
             
             {showDetails && (
               <div className="mt-4 space-y-3 px-2 text-[13px] animate-fadeIn">
                 <div className="flex justify-between">
                   <span className="text-slate-400 font-medium">Transaction ID</span>
                   <span className="text-slate-800 font-bold uppercase">TXN{transaction.id.slice(-10)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-slate-400 font-medium">Paid Using</span>
                   <span className="text-slate-800 font-bold">ICICI Bank •••• 4022</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-slate-400 font-medium">UPI Ref No</span>
                   <span className="text-slate-800 font-bold">328409182390</span>
                 </div>
                 <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-2 text-blue-800 text-[11px]">
                   <ShieldCheck size={14} className="mt-0.5" />
                   <p>Your payment is 100% secured by UPI Standard Encryption and bank-level security.</p>
                 </div>
               </div>
             )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button className="flex items-center justify-center gap-2 p-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 text-sm hover:bg-slate-50 active:scale-95 transition-all">
            <Share2 size={18} /> Share
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 text-sm hover:bg-slate-50 active:scale-95 transition-all">
            <Download size={18} /> Receipt
          </button>
        </div>

        <button 
          onClick={onDone}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-slate-900/20 active:scale-95 transition-all"
        >
          Done <ArrowRight size={20} />
        </button>
      </div>

      <style>{`
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default SuccessScreen;
