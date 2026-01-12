
import React, { useState, useEffect, useCallback } from 'react';
import { Screen, Transaction } from './types';
import Home from './components/Home';
import Scanner from './components/Scanner';
import PaymentFlow from './components/PaymentFlow';
import SuccessScreen from './components/SuccessScreen';
import History from './components/History';
import Profile from './components/Profile';
import { 
  Home as HomeIcon, 
  History as HistoryIcon, 
  Scan,
  Battery,
  Wifi,
  SignalHigh,
  CheckCircle2
} from 'lucide-react';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  
  // Persistence Logic
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem('zpay_balance');
    return saved ? parseFloat(saved) : 12540.50;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('zpay_txs');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'send', name: 'Zomato', amount: 450, date: '24 Oct, 02:20 PM', status: 'success', avatar: 'https://picsum.photos/seed/zomato/100' },
      { id: '2', type: 'receive', name: 'Rahul Sharma', amount: 1200, date: '23 Oct, 09:15 AM', status: 'success', avatar: 'https://picsum.photos/seed/rahul/100' },
      { id: '3', type: 'send', name: 'Airtel Bill', amount: 799, date: '22 Oct, 06:45 PM', status: 'success', avatar: 'https://picsum.photos/seed/airtel/100' },
    ];
  });

  const [scannedMerchant, setScannedMerchant] = useState('Unknown Merchant');
  const [toast, setToast] = useState<{message: string, visible: boolean}>({ message: '', visible: false });
  const [lastPayment, setLastPayment] = useState<Transaction | null>(null);
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('zpay_balance', balance.toString());
    localStorage.setItem('zpay_txs', JSON.stringify(transactions));
  }, [balance, transactions]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 3000);
  }, []);

  const handleAddMoney = (amount: number) => {
    setBalance(prev => prev + amount);
    const newTx: Transaction = {
      id: `ADD-${Date.now()}`,
      type: 'receive',
      name: 'Money Added to Wallet',
      amount: amount,
      date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      status: 'success',
      avatar: 'https://cdn-icons-png.flaticon.com/512/2489/2489756.png'
    };
    setTransactions(prev => [newTx, ...prev]);
    showToast(`₹${amount.toLocaleString()} added to ZPay Balance`);
  };

  const handlePaymentSuccess = (amount: number, receiver: string) => {
    const newTx: Transaction = {
      id: `TXN-${Date.now()}`,
      type: 'send',
      name: receiver,
      amount: amount,
      date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      status: 'success',
      avatar: `https://picsum.photos/seed/${receiver.split(' ')[0]}/100`
    };
    setBalance(prev => prev - amount);
    setTransactions(prev => [newTx, ...prev]);
    setLastPayment(newTx);
    setCurrentScreen('success');
  };

  const startPayment = (merchantName: string) => {
    setScannedMerchant(merchantName);
    setCurrentScreen('pay');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a] overflow-hidden antialiased">
      {/* Simulation Frame - Adjusted for better Iframe Support */}
      <div className="relative w-full max-w-[420px] h-[100dvh] md:h-[850px] md:max-h-[90vh] bg-white md:rounded-[3.5rem] md:border-[12px] border-[#1e293b] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
        
        {/* Native-style Status Bar */}
        <div className="bg-white h-12 flex items-center justify-between px-10 pt-4 z-[100] relative shrink-0">
          <span className="text-sm font-bold text-slate-900 tracking-tight">{time}</span>
          <div className="hidden md:block w-28 h-7 bg-black absolute left-1/2 -translate-x-1/2 top-0 rounded-b-3xl"></div>
          <div className="flex items-center gap-2">
            <SignalHigh size={14} className="text-slate-900" />
            <Wifi size={14} className="text-slate-900" />
            <div className="flex items-center border border-slate-300 rounded-[3px] p-[1px] px-[2px]">
               <div className="w-3 h-2 bg-slate-900 rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* Global Success Toast */}
        {toast.visible && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[200] w-auto animate-toast-in">
            <div className="bg-slate-900/95 backdrop-blur-md text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl border border-white/10">
              <CheckCircle2 size={18} className="text-green-400" />
              <span className="text-xs font-black tracking-tight whitespace-nowrap">{toast.message}</span>
            </div>
          </div>
        )}

        {/* Dynamic Screen Container */}
        <div className="flex-1 overflow-y-auto hide-scrollbar bg-slate-50 relative">
          {currentScreen === 'home' && <Home balance={balance} onScan={() => setCurrentScreen('scan')} onHistory={() => setCurrentScreen('history')} onAddMoney={handleAddMoney} />}
          {currentScreen === 'scan' && <Scanner onBack={() => setCurrentScreen('home')} onScanResult={startPayment} />}
          {currentScreen === 'pay' && <PaymentFlow receiverName={scannedMerchant} onBack={() => setCurrentScreen('scan')} onConfirm={handlePaymentSuccess} />}
          {currentScreen === 'success' && <SuccessScreen transaction={lastPayment} onDone={() => setCurrentScreen('home')} />}
          {currentScreen === 'history' && <History transactions={transactions} onBack={() => setCurrentScreen('home')} />}
          {currentScreen === 'profile' && <Profile onBack={() => setCurrentScreen('home')} />}
        </div>

        {/* Bottom Tab Bar */}
        {['home', 'history', 'profile'].includes(currentScreen) && (
          <div className="bg-white/90 backdrop-blur-xl border-t border-slate-100 px-10 py-4 flex items-center justify-between pb-8 shrink-0">
            <button onClick={() => setCurrentScreen('home')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 active:scale-90 ${currentScreen === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}>
              <HomeIcon size={22} className={currentScreen === 'home' ? 'fill-indigo-50' : ''} />
              <span className="text-[10px] font-black uppercase tracking-[0.15em]">Home</span>
            </button>
            <button onClick={() => setCurrentScreen('scan')} className="flex flex-col items-center gap-1 -mt-12 group">
              <div className="bg-indigo-600 p-4 rounded-full shadow-[0_15px_30px_-5px_rgba(79,70,229,0.5)] text-white ring-[8px] ring-white group-active:scale-90 transition-all duration-300">
                <Scan size={28} strokeWidth={2.5} />
              </div>
            </button>
            <button onClick={() => setCurrentScreen('history')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 active:scale-90 ${currentScreen === 'history' ? 'text-indigo-600' : 'text-slate-400'}`}>
              <HistoryIcon size={22} className={currentScreen === 'history' ? 'fill-indigo-50' : ''} />
              <span className="text-[10px] font-black uppercase tracking-[0.15em]">History</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes toast-in {
          0% { transform: translate(-50%, -30px); opacity: 0; filter: blur(4px); }
          100% { transform: translate(-50%, 0); opacity: 1; filter: blur(0); }
        }
        .animate-toast-in { animation: toast-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        /* Iframe scroll fix */
        body { overscroll-behavior: none; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
