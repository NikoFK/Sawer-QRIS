import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Gift, RefreshCw, HandHeart } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";
import { formatRupiah } from "@/lib/utils";
import { generateDynamicQRIS, STATIC_QRIS_STRING } from "@/utils/qris";
import { playClick, playWin } from "@/utils/audio";
import { QRCodeCanvas } from "qrcode.react";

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
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "rgba(5,15,8,0.8)" }}
          />
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="relative w-full max-w-md rounded-3xl p-8 flex flex-col items-center text-center overflow-hidden"
            style={{
              background: "rgba(5,20,10,0.92)",
              border: "1px solid rgba(50,200,80,0.3)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(50,200,80,0.1)"
            }}
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
              style={{ background: "linear-gradient(90deg, hsl(142,70%,45%), hsl(45,95%,52%))" }} />

            <motion.span
              animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4">{icon}
            </motion.span>
            <h3 className="text-2xl font-display font-bold mb-2" style={{ color: "hsl(45,90%,88%)" }}>
              Konfirmasi Sedekah
            </h3>
            <p className="text-muted-foreground mb-6">
              {itemName ? `Sedekah ${itemName} sebesar` : "Apakah kamu ingin bersedekah sebesar"}
              <span className="text-2xl font-black block mt-2 gradient-text-gold">
                {formatRupiah(amount)}
              </span>
            </p>

            <div className="w-full flex flex-col gap-3">
              <button
                onClick={() => { playClick(); onConfirm(); }}
                className="w-full py-4 rounded-xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, hsl(142,70%,35%) 0%, hsl(142,70%,50%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 20px hsla(142,70%,45%,0.4)"
                }}
              >
                <HandHeart className="w-5 h-5" /> ✅ YA, Sedekah!
              </button>
              <button
                onClick={() => { playClick(); onCancel(); }}
                className="w-full py-3 rounded-xl font-medium transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{ background: "rgba(50,200,80,0.06)", border: "1px solid rgba(50,200,80,0.15)", color: "hsl(142,20%,65%)" }}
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

interface PaymentModalProps {
  isOpen: boolean;
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export function PaymentModal({ isOpen, amount, onSuccess, onCancel }: PaymentModalProps) {
  const [dynamicQrisStr, setDynamicQrisStr] = useState<string>("");
  const [qrError, setQrError] = useState(false);

  useEffect(() => {
    if (!isOpen || amount <= 0) return;
    setDynamicQrisStr("");
    setQrError(false);
    try {
      const str = generateDynamicQRIS(STATIC_QRIS_STRING, amount);
      setDynamicQrisStr(str);
    } catch {
      setQrError(true);
    }
  }, [isOpen, amount]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 backdrop-blur-md"
            style={{ background: "rgba(3,12,6,0.9)" }}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-sm rounded-3xl p-6 flex flex-col items-center overflow-hidden"
            style={{
              background: "rgba(5,20,10,0.95)",
              border: "1px solid rgba(50,200,80,0.3)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 50px rgba(50,200,80,0.08)"
            }}
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
              style={{ background: "linear-gradient(90deg, hsl(45,95%,52%), hsl(142,70%,45%))" }} />

            <h3 className="text-xl font-display font-bold mb-1 text-center" style={{ color: "hsl(45,90%,88%)" }}>
              🔐 Scan QRIS untuk Sedekah
            </h3>
            <p className="text-xs text-muted-foreground mb-4 text-center">
              FKS Projects, Rungkut · NMID: ID1025372426292
            </p>

            <div className="bg-white p-3 rounded-2xl w-full flex items-center justify-center mb-5 relative overflow-hidden"
              style={{ boxShadow: "0 0 30px rgba(50,200,80,0.2)", aspectRatio: "1" }}>
              {dynamicQrisStr ? (
                <QRCodeCanvas
                  value={dynamicQrisStr}
                  size={260}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#000000"
                  style={{ width: "100%", height: "auto" }}
                />
              ) : qrError ? (
                <div className="text-black text-center p-4">
                  <p className="font-bold text-sm mb-1">⚠️ Gagal generate QRIS</p>
                  <img src={`${import.meta.env.BASE_URL}qris.png`} alt="QRIS Static" className="w-full h-auto mt-2 mix-blend-multiply" />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-400">
                  <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs">Memuat QRIS...</p>
                </div>
              )}
            </div>

            {dynamicQrisStr && (
              <div className="w-full rounded-xl px-4 py-2 mb-4 text-center text-xs text-green-400"
                style={{ background: "rgba(50,200,80,0.08)", border: "1px solid rgba(50,200,80,0.2)" }}>
                ✅ QRIS Dinamis — Nominal sudah termasuk otomatis
              </div>
            )}

            <div className="rounded-xl px-4 py-3 w-full text-center mb-5"
              style={{ background: "rgba(200,160,10,0.12)", border: "1px solid rgba(200,160,10,0.3)" }}>
              <p className="text-xs mb-1" style={{ color: "hsl(45,70%,60%)" }}>Nominal Sedekah</p>
              <p className="text-2xl font-black gradient-text-gold">{formatRupiah(amount)}</p>
            </div>

            <div className="w-full flex flex-col gap-3">
              <button
                onClick={() => { playClick(); onSuccess(); }}
                className="w-full py-4 rounded-xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, hsl(142,70%,35%) 0%, hsl(142,70%,50%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 20px hsla(142,70%,45%,0.4)"
                }}
              >
                <CheckCircle2 className="w-5 h-5" /> ✅ Sudah Transfer
              </button>
              <button
                onClick={() => { playClick(); onCancel(); }}
                className="w-full py-3 rounded-xl font-medium transition-all active:scale-95"
                style={{ color: "hsl(142,20%,55%)" }}
              >
                Batal
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ThankYouModalProps {
  isOpen: boolean;
  amount: number;
  onClose: () => void;
}

export function ThankYouModal({ isOpen, amount, onClose }: ThankYouModalProps) {
  useEffect(() => {
    if (isOpen) {
      playWin();

      const colors = ["#22c55e", "#eab308", "#16a34a", "#ca8a04", "#4ade80", "#fbbf24"];
      const duration = 4000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 6,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
          colors,
          gravity: 0.8,
        });
        confetti({
          particleCount: 6,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
          colors,
          gravity: 0.8,
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();

      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.5 },
        colors,
        scalar: 1.2,
      });

      const timer = setTimeout(onClose, 9000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 backdrop-blur-xl"
            style={{ background: "rgba(3,12,6,0.97)" }}
          />

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-[200vw] h-[10vw] blur-3xl opacity-15 -top-[5vw] left-[-50vw]"
              style={{ background: "linear-gradient(90deg, transparent, hsl(142,70%,45%), transparent)" }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-[10vw] h-[200vh] blur-3xl opacity-15 left-[45vw] -top-[50vh]"
              style={{ background: "linear-gradient(180deg, transparent, hsl(45,95%,52%), transparent)" }}
            />
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative z-10 flex flex-col items-center text-center max-w-lg px-4"
          >
            <div className="flex gap-3 mb-8 text-5xl">
              {["🎉", "🪙", "💎", "🪙", "🎊"].map((e, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }}
                >{e}</motion.span>
              ))}
            </div>

            <h2 className="text-6xl md:text-7xl font-black font-display mb-4 gradient-text-gold">
              Terima Kasih!
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10">
              Sedekah ini sangat berarti bagi orang lain 💚
            </p>

            <div className="glass-panel rounded-2xl px-10 py-6 mb-10 coin-shine"
              style={{ border: "1px solid rgba(200,160,10,0.4)", boxShadow: "0 0 40px rgba(200,160,10,0.2)" }}>
              <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">Total Sedekah Kamu</p>
              <p className="text-4xl md:text-5xl font-black gradient-text-gold">
                {formatRupiah(amount)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <button
                onClick={() => { playClick(); onClose(); }}
                className="px-10 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, hsl(142,70%,35%) 0%, hsl(45,95%,45%) 100%)",
                  color: "#0a2010",
                  boxShadow: "0 0 25px rgba(50,200,80,0.4)"
                }}
              >
                <Gift className="w-5 h-5" /> 🎁 Sedekah Lagi
              </button>
            </div>

            <p className="mt-6 text-xs text-muted-foreground opacity-60">
              Semoga sedekahmu membawa keberkahan ✨
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
