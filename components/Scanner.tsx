
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Flashlight, Image as ImageIcon, X, Loader2, Zap, QrCode } from 'lucide-react';

interface ScannerProps {
  onBack: () => void;
  onScanResult: (name: string) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onBack, onScanResult }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const merchants = [
    "Starbucks Reserve", "Blue Tokai Coffee", "Nature's Basket", 
    "Big Bazaar Supercenter", "Reliance Trends", "Apollo Pharmacy",
    "Pizza Hut Express", "Local Kirana Store"
  ];

  const handleDetected = () => {
    setIsProcessing(true);
    // Mimic real AI processing
    setTimeout(() => {
      const randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];
      onScanResult(randomMerchant);
    }, 2000);
  };

  useEffect(() => {
    let stream: MediaStream | null = null;
    async function initCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        setError("Camera access is required for scanning. Please check permissions.");
      }
    }
    if (!isProcessing) initCamera();
    return () => stream?.getTracks().forEach(t => t.stop());
  }, [isProcessing]);

  return (
    <div className="h-full bg-[#020617] relative flex flex-col overflow-hidden animate-fade-in">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={() => handleDetected()} 
        accept="image/*" 
        className="hidden" 
      />
      
      {/* Floating HUD Navigation */}
      <div className="absolute top-8 left-6 right-6 flex items-center justify-between z-50">
        <button 
          onClick={onBack} 
          className="p-3 bg-white/10 backdrop-blur-2xl rounded-2xl text-white border border-white/10 active:scale-90 transition-all"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="flex flex-col items-center">
          <div className="px-5 py-2.5 bg-indigo-600 rounded-2xl border border-white/20 flex items-center gap-2.5 shadow-2xl shadow-indigo-600/30">
            <QrCode size={18} className="text-white" />
            <span className="text-white font-black text-[11px] uppercase tracking-[0.25em]">Scanning</span>
          </div>
        </div>
        <button className="p-3 bg-white/10 backdrop-blur-2xl rounded-2xl text-white border border-white/10 active:scale-90 transition-all">
          <Flashlight size={22} />
        </button>
      </div>

      <div className="flex-1 relative flex flex-col">
        {isProcessing ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-white space-y-8 px-10">
            <div className="relative">
              <div className="w-20 h-20 border-[6px] border-indigo-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-[6px] border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={24} className="text-indigo-400 fill-indigo-400" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-black text-2xl tracking-tight">Processing QR</h3>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] leading-relaxed">
                Authenticating Merchant with NPCI...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-white space-y-8">
            <div className="w-24 h-24 bg-rose-500/10 rounded-[2.5rem] border border-rose-500/20 flex items-center justify-center">
              <X size={48} className="text-rose-500" />
            </div>
            <div className="space-y-2">
              <p className="font-black text-xl text-slate-200">Camera Unavailable</p>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{error}</p>
            </div>
            <button 
              onClick={onBack} 
              className="w-full bg-white text-slate-950 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl active:scale-95 transition-all"
            >
              Go Back
            </button>
          </div>
        ) : (
          <>
            <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[0.5]" />
            
            {/* Scanners Overlay HUD */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
              <div className="relative w-full aspect-square max-w-[280px]">
                {/* Corners with Glow */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-indigo-500 rounded-tl-[3rem] shadow-[-5px_-5px_20px_rgba(79,70,229,0.4)]"></div>
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-indigo-500 rounded-tr-[3rem] shadow-[5px_-5px_20px_rgba(79,70,229,0.4)]"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-indigo-500 rounded-bl-[3rem] shadow-[-5px_5px_20px_rgba(79,70,229,0.4)]"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-indigo-500 rounded-br-[3rem] shadow-[5px_5px_20px_rgba(79,70,229,0.4)]"></div>
                
                {/* Dynamic Laser Line */}
                <div className="absolute top-0 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_25px_#6366f1] animate-laser-move"></div>
                
                {/* Inner Guide */}
                <div className="absolute inset-8 border border-white/5 bg-white/[0.02] rounded-[2rem] backdrop-blur-[1px]"></div>
              </div>

              <div className="mt-20 w-full space-y-8">
                <div className="text-center space-y-2">
                  <p className="text-white font-bold text-lg tracking-tight">Point at any QR code</p>
                  <p className="text-indigo-400/60 text-[10px] font-black uppercase tracking-[0.3em]">BharatQR • UPI • GPay • PhonePe</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => fileInputRef.current?.click()} 
                    className="flex-1 py-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-center gap-3 active:scale-95 transition-all"
                  >
                    <ImageIcon size={20} className="text-white" />
                    <span className="text-[11px] font-black text-white uppercase tracking-widest">Gallery</span>
                  </button>
                  <button 
                    onClick={handleDetected} 
                    className="flex-[1.5] bg-white text-indigo-950 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl active:scale-95 transition-all"
                  >
                    Test Scan
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes laser-move {
          0% { top: 10%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 90%; opacity: 0; }
        }
        .animate-laser-move { animation: laser-move 2.5s infinite cubic-bezier(0.4, 0, 0.2, 1); }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default Scanner;
