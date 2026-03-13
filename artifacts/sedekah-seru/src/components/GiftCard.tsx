import { motion } from "framer-motion";
import { formatRupiah } from "@/lib/utils";
import { playHover } from "@/utils/audio";

interface GiftCardProps {
  amount: number;
  name?: string;
  icon?: string;
  delay?: number;
  onClick: () => void;
}

export function GiftCard({ amount, name, icon = "💵", delay = 0, onClick }: GiftCardProps) {
  const isItem = !!name;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, type: "spring", stiffness: 280, damping: 22 }}
      whileHover={{ scale: 1.07, y: -8 }}
      whileTap={{ scale: 0.93 }}
      onHoverStart={playHover}
      onClick={onClick}
      className="relative w-full overflow-hidden rounded-2xl p-5 flex flex-col items-center justify-center gap-3 group"
      style={{
        background: isItem
          ? "linear-gradient(145deg, rgba(15,35,15,0.97) 0%, rgba(8,28,12,0.93) 100%)"
          : "linear-gradient(145deg, rgba(10,35,18,0.97) 0%, rgba(6,22,10,0.93) 100%)",
        border: isItem
          ? "1px solid rgba(200,160,10,0.25)"
          : "1px solid rgba(50,200,80,0.25)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.45)"
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none rounded-2xl"
        style={{
          background: isItem
            ? "radial-gradient(circle at center, rgba(200,160,10,0.12) 0%, transparent 75%)"
            : "radial-gradient(circle at center, rgba(50,200,80,0.12) 0%, transparent 75%)",
          border: isItem
            ? "1px solid rgba(200,160,10,0.6)"
            : "1px solid rgba(50,200,80,0.6)",
          boxShadow: isItem
            ? "0 0 30px rgba(200,160,10,0.2), inset 0 0 20px rgba(200,160,10,0.05)"
            : "0 0 30px rgba(50,200,80,0.2), inset 0 0 20px rgba(50,200,80,0.05)"
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-px rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isItem
            ? "linear-gradient(90deg, transparent, rgba(200,160,10,0.8), transparent)"
            : "linear-gradient(90deg, transparent, rgba(50,200,80,0.8), transparent)"
        }} />

      <motion.span
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: delay * 2 }}
        className="text-4xl z-10 filter drop-shadow-lg"
      >
        {icon}
      </motion.span>

      <div className="z-10 text-center">
        {name && (
          <p className="text-xs font-bold uppercase tracking-wider mb-1"
            style={{ color: "hsl(45,70%,62%)" }}>{name}</p>
        )}
        <p className="text-base font-black"
          style={{
            color: isItem ? "hsl(45,95%,62%)" : "hsl(142,70%,58%)",
            textShadow: isItem
              ? "0 0 12px hsla(45,95%,52%,0.6)"
              : "0 0 12px hsla(142,70%,45%,0.6)"
          }}>
          {formatRupiah(amount)}
        </p>
      </div>
    </motion.button>
  );
}
