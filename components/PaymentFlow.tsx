
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, ShieldCheck, Info, X, Delete, ChevronDown } from 'lucide-react';

interface PaymentFlowProps {
  receiverName: string;
  onBack: () => void;
  onConfirm: (amount: number, receiver: string) => void;
}

const PaymentFlow: React.FC<PaymentFlowProps> = ({ receiverName, onBack, onConfirm }) => {
  const [amount, setAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [step, setStep] = useState<'details' | 'pin' | 'processing'>('details');
  const [pin, setPin] = useState<string[]>([]);

  const handlePayClick = () => {
    if (amount && parseFloat(amount) > 0) setStep('pin');
  };

  const handlePinInput = (num: string) => {
    if (pin.length < 4) {
      const newPin = [...pin, num];
      setPin(newPin);
      if (newPin.length === 4) {
        setStep('processing');
        // NPCI realistic delay
        setTimeout(() => onConfirm(parseFloat(amount), receiverName), 2200);
      }
    }
  };

  const handlePinDelete = () => setPin(pin.slice(0, -1));

  if (step === 'processing') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 bg-white animate-fade-in">
        <div className="relative w-28 h-28 mb-8">
           <div className="absolute inset-0 border-[6px] border-indigo-50 rounded-full"></div>
           <div className="absolute inset-0 border-[6px] border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Securely Paying</h2>
        <p className="text-slate-500 text-center font-medium leading-relaxed">Verifying your UPI PIN with ICICI Bank systems...</p>
        
        <div className="mt-20 flex flex-col items-center gap-6">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" className="h-7 opacity-20" alt="UPI" />
          <div className="flex items-center gap-2.5 px-5 py-2.5 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border border-slate-100">
             <ShieldCheck size={16} /> Encrypted Session
          </div>
        </div>
      </div>
    );
  }

  if (step === 'pin') {
    return (
      <div className="h-full bg-slate-50 flex flex-col animate-fade-in overflow-hidden">
        {/* UPI Standard Header */}
        <div className="bg-[#1e293b] p-6 text-white">
          <div className="flex justify-between items-center mb-6">
            <button onClick={() => setStep('details')} className="p-2 bg-white/10 rounded-xl active:bg-white/20 transition-colors"><X size={20}/></button>
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" className="h-6 brightness-0 invert" alt="UPI" />
            <div className="w-10"></div>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">Paying To</p>
              <h3 className="text-lg font-black truncate max-w-[180px]">{receiverName}</h3>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">Amount</p>
              <h3 className="text-2xl font-black tracking-tight">₹{parseFloat(amount).toLocaleString()}</h3>
            </div>
          </div>
        </div>

        {/* PIN Entry Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white rounded-t-[3rem] -mt-6">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-10">Enter 4-Digit UPI PIN</h4>
          
          <div className="flex gap-6 mb-20">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${pin.length > i ? 'bg-indigo-600 border-indigo-600 scale-125 shadow-lg shadow-indigo-200' : 'bg-transparent border-slate-200'}`}></div>
            ))}
          </div>

          {/* Realistic NPCI Pin Pad */}
          <div className="grid grid-cols-3 gap-x-12 gap-y-10 w-full max-w-[280px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'].map((btn, i) => (
              <button 
                key={i} 
                onClick={() => btn === 'delete' ? handlePinDelete() : (btn !== '' && handlePinInput(btn))}
                className={`w-14 h-14 flex items-center justify-center text-3xl font-bold text-slate-800 rounded-full transition-all active:bg-slate-100 ${btn === '' ? 'pointer-events-none' : ''}`}
              >
                {btn === 'delete' ? <Delete size={28} className="text-slate-400" /> : btn}
              </button>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-8 flex flex-col items-center">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Secured by National Payments Corporation of India</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-indigo-50/30 flex flex-col animate-fade-in">
      <div className="p-6 flex items-center gap-4 pt-4">
        <button onClick={onBack} className="p-2.5 bg-white rounded-2xl shadow-sm border border-slate-100 active:scale-95 transition-all"><ArrowLeft size={24} className="text-slate-700" /></button>
        <h1 className="text-lg font-black text-slate-900">Send Payment</h1>
      </div>

      <div className="flex flex-col items-center pt-2 pb-8">
        <div className="relative mb-4 group">
          <div className="w-24 h-24 rounded-[2.5rem] border-4 border-white shadow-2xl p-1 bg-white overflow-hidden">
            <img src={`https://picsum.photos/seed/${receiverName.split(' ')[0]}/100`} className="w-full h-full rounded-[2.2rem] object-cover" alt={receiverName} />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-indigo-600 p-1.5 rounded-full border-4 border-indigo-50">
            <CheckCircle size={18} className="text-white fill-indigo-600" />
          </div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{receiverName}</h2>
        <div className="flex items-center gap-1.5 mt-1 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
          <span className="text-xs font-bold text-slate-400">{receiverName.toLowerCase().replace(/ /g, '')}@okaxis</span>
          <ChevronDown size={14} className="text-slate-300" />
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[3.5rem] p-9 space-y-9 shadow-[0_-30px_60px_-15px_rgba(0,0,0,0.05)] border-t border-slate-50">
        <div className="space-y-3 text-center">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Enter Amount</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-4xl font-black text-slate-200">₹</span>
            <input 
              type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00"
              className="text-6xl font-black text-slate-900 w-full text-center outline-none bg-transparent placeholder:text-slate-50" autoFocus
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="relative">
            <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What's this for? (Add note)"
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all placeholder:text-slate-300"
            />
          </div>
          
          <div className="flex items-center justify-between p-5 bg-indigo-50/50 rounded-3xl border border-indigo-100/50">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border border-indigo-100 flex items-center justify-center">
                <ShieldCheck size={22} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bank Account</p>
                <p className="text-sm font-black text-slate-900">ICICI Bank •••• 4022</p>
              </div>
            </div>
            <button className="text-[11px] font-black text-indigo-600 uppercase tracking-widest px-3 py-1 bg-white rounded-lg shadow-sm">Change</button>
          </div>
        </div>

        <button onClick={handlePayClick} disabled={!amount || parseFloat(amount) <= 0}
          className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-[0_20px_40px_-10px_rgba(79,70,229,0.5)] active:scale-[0.98] disabled:opacity-50 transition-all flex items-center justify-center gap-3"
        >
          Pay Securely <span className="opacity-40">|</span> ₹{parseFloat(amount).toLocaleString() || '0'}
        </button>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default PaymentFlow;
