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

export function GiftCard({ amount, name, icon = "🪙", delay = 0, onClick }: GiftCardProps) {
  const isItem = !!name;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, type: "spring", stiffness: 280, damping: 22 }}
      whileHover={{ scale: 1.06, y: -6 }}
      whileTap={{ scale: 0.94 }}
      onHoverStart={playHover}
      onClick={onClick}
      className="relative w-full overflow-hidden rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition-colors duration-300 group coin-shine"
      style={{
        background: isItem
          ? "linear-gradient(145deg, rgba(10,35,15,0.95) 0%, rgba(8,28,12,0.9) 100%)"
          : "linear-gradient(145deg, rgba(8,30,12,0.95) 0%, rgba(6,22,10,0.9) 100%)",
        border: isItem
          ? "1px solid rgba(200,160,10,0.2)"
          : "1px solid rgba(50,200,80,0.2)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)"
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isItem
            ? "radial-gradient(circle at center, rgba(200,160,10,0.1) 0%, transparent 70%)"
            : "radial-gradient(circle at center, rgba(50,200,80,0.1) 0%, transparent 70%)",
          border: isItem
            ? "1px solid rgba(200,160,10,0.5)"
            : "1px solid rgba(50,200,80,0.5)",
          boxShadow: isItem
            ? "0 0 20px rgba(200,160,10,0.25)"
            : "0 0 20px rgba(50,200,80,0.25)"
        }}
      />

      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: delay * 2 }}
        className="text-4xl z-10"
      >
        {icon}
      </motion.span>

      <div className="z-10 text-center">
        {name && (
          <p className="text-xs font-bold uppercase tracking-wider mb-1"
            style={{ color: "hsl(45,60%,60%)" }}>{name}</p>
        )}
        <p className="text-base font-black"
          style={{
            color: isItem ? "hsl(45,95%,60%)" : "hsl(142,70%,55%)",
            textShadow: isItem
              ? "0 0 10px hsla(45,95%,52%,0.5)"
              : "0 0 10px hsla(142,70%,45%,0.5)"
          }}>
          {formatRupiah(amount)}
        </p>
      </div>
    </motion.button>
  );
}
