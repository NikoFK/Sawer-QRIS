import { motion } from "framer-motion";
import { formatRupiah } from "@/lib/utils";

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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay, 
        type: "spring", 
        stiffness: 260, 
        damping: 20 
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative w-full overflow-hidden rounded-2xl glass-panel p-6 flex flex-col items-center justify-center gap-3
        transition-all duration-300 group
        ${isItem ? 'hover:box-glow-accent border-accent/20 hover:border-accent/60' : 'hover:box-glow-primary border-primary/20 hover:border-primary/60'}
      `}
    >
      {/* Background glow effect on hover */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${isItem ? 'bg-gradient-to-br from-accent to-transparent' : 'bg-gradient-to-br from-primary to-transparent'}`} />
      
      <span className="text-4xl filter drop-shadow-md z-10 animate-float">{icon}</span>
      
      <div className="z-10 text-center flex flex-col gap-1">
        {name && (
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{name}</span>
        )}
        <span className={`text-xl font-bold ${isItem ? 'text-accent text-glow-accent' : 'text-primary text-glow-primary'}`}>
          {formatRupiah(amount)}
        </span>
      </div>
    </motion.button>
  );
}
