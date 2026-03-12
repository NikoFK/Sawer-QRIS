import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Gift, RefreshCw, HandHeart } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { formatRupiah } from "@/lib/utils";

// --- CONFIRM MODAL ---
interface ConfirmModalProps {
  isOpen: boolean;
  amount: number;
  itemName?: string;
  icon?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ isOpen, amount, itemName, icon = "💵", onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md glass-panel-heavy rounded-3xl p-8 flex flex-col items-center text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary" />
            
            <span className="text-6xl mb-4 animate-float">{icon}</span>
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">Konfirmasi Sedekah</h3>
            <p className="text-muted-foreground mb-6">
              Apakah kamu ingin bersedekah {itemName ? `untuk ${itemName} sebesar ` : 'sebesar '}
              <span className="text-xl font-bold text-primary text-glow-primary block mt-2">
                {formatRupiah(amount)}?
              </span>
            </p>

            <div className="w-full flex flex-col gap-3">
              <button 
                onClick={onConfirm}
                className="w-full py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground box-glow-primary hover:bg-primary/90 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <HandHeart className="w-5 h-5" /> YA, Sedekah!
              </button>
              <button 
                onClick={onCancel}
                className="w-full py-3 rounded-xl font-medium text-foreground bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Cari Yang Lain
              </button>
            </div>
            
            <button onClick={onCancel} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// --- PAYMENT MODAL ---
interface PaymentModalProps {
  isOpen: boolean;
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export function PaymentModal({ isOpen, amount, onSuccess, onCancel }: PaymentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/90 backdrop-blur-md"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-sm glass-panel-heavy border-secondary/30 rounded-3xl p-6 flex flex-col items-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-primary" />
            
            <h3 className="text-xl font-display font-bold text-foreground mb-1 text-center">Scan QRIS untuk Sedekah</h3>
            <p className="text-sm text-muted-foreground mb-6 text-center">Merchant: FKS Projects, Rungkut</p>

            <div className="bg-white p-4 rounded-2xl w-full aspect-square flex items-center justify-center mb-6 shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 border-4 border-dashed border-secondary/20 rounded-2xl z-10 pointer-events-none" />
              <img 
                src={`${import.meta.env.BASE_URL}qris.png`} 
                alt="QRIS Code" 
                className="w-full h-full object-contain mix-blend-multiply"
                onError={(e) => {
                  // Fallback if image not found
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="text-black text-center"><p class="font-bold mb-2">QRIS PLACEHOLDER</p><p class="text-xs">Image not found at /qris.png</p></div>';
                }}
              />
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 w-full text-center mb-6">
              <p className="text-sm text-primary mb-1">Masukkan nominal saat transfer:</p>
              <p className="text-2xl font-bold text-primary text-glow-primary">{formatRupiah(amount)}</p>
            </div>

            <div className="w-full flex flex-col gap-3">
              <button 
                onClick={onSuccess}
                className="w-full py-4 rounded-xl font-bold text-lg bg-secondary text-secondary-foreground shadow-[0_0_20px_hsla(var(--secondary)/0.4)] hover:bg-secondary/90 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" /> Sudah Transfer
              </button>
              <button 
                onClick={onCancel}
                className="w-full py-3 rounded-xl font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-all active:scale-95"
              >
                Batal
              </button>
            </div>
            
            <p className="mt-6 text-xs text-center text-muted-foreground/60 max-w-[250px]">
              *QRIS ini adalah placeholder. Hubungi admin untuk QRIS dinamis.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// --- THANK YOU MODAL ---
interface ThankYouModalProps {
  isOpen: boolean;
  amount: number;
  onClose: () => void;
}

export function ThankYouModal({ isOpen, amount, onClose }: ThankYouModalProps) {
  
  useEffect(() => {
    if (isOpen) {
      // Fire confetti from both sides
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#a855f7', '#3b82f6', '#ec4899']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#a855f7', '#3b82f6', '#ec4899']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();

      // Auto close after 8s
      const timer = setTimeout(onClose, 8000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          />
          
          {/* Animated light rays behind */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-30">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-[200vw] h-[20vw] bg-gradient-to-r from-transparent via-primary to-transparent blur-3xl absolute" 
            />
            <motion.div 
              animate={{ rotate: -360 }} 
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-[20vw] h-[200vw] bg-gradient-to-b from-transparent via-accent to-transparent blur-3xl absolute" 
            />
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative z-10 flex flex-col items-center text-center max-w-lg"
          >
            <div className="text-5xl mb-6 flex gap-2">
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }}>🎉</motion.span>
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>✨</motion.span>
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>🌟</motion.span>
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.6 }}>💫</motion.span>
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.8 }}>🎊</motion.span>
            </div>

            <h2 className="text-6xl md:text-7xl font-black font-display gradient-text-primary mb-4">
              Terima Kasih!
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground mb-8">
              Sedekah ini sangat berarti bagi orang lain 💖
            </p>

            <div className="glass-panel rounded-2xl px-8 py-6 mb-10 border-accent/30 box-glow-accent">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-widest">Total Sedekah Kamu</p>
              <p className="text-4xl md:text-5xl font-bold text-accent text-glow-accent">
                {formatRupiah(amount)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <button 
                onClick={onClose}
                className="px-8 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-accent text-white shadow-[0_0_20px_hsla(var(--primary)/0.5)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Gift className="w-5 h-5" /> Sedekah Lagi
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
