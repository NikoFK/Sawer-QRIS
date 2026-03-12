import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { formatRupiah } from "@/lib/utils";
import { startSlotTick, stopSlotTick, playWin, playClick } from "@/utils/audio";

const SYMBOLS = [
  { emoji: "🍒", value: 5000, label: "Cherry" },
  { emoji: "🍋", value: 20000, label: "Lemon" },
  { emoji: "🍉", value: 50000, label: "Semangka" },
  { emoji: "💎", value: 100000, label: "Diamond" },
  { emoji: "🪙", value: 500000, label: "Koin" },
  { emoji: "⭐", value: 1000000, label: "Bintang" },
];

function calcReward(idx0: number, idx1: number, idx2: number): number {
  const s0 = SYMBOLS[idx0];
  const s1 = SYMBOLS[idx1];
  const s2 = SYMBOLS[idx2];
  if (idx0 === idx1 && idx1 === idx2) {
    return s0.value * 5;
  }
  if (idx0 === idx1 || idx1 === idx2 || idx0 === idx2) {
    const pair =
      idx0 === idx1 ? s0 : idx1 === idx2 ? s1 : s0;
    return pair.value * 2 + (idx0 === idx2 ? s1.value : 0);
  }
  return s0.value + s1.value + s2.value;
}

const REEL_ITEMS = [...SYMBOLS, ...SYMBOLS, ...SYMBOLS, ...SYMBOLS];
const ITEM_H = 80;

interface SlotMachineProps {
  onWin: (amount: number) => void;
}

export function SlotMachine({ onWin }: SlotMachineProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [reelPositions, setReelPositions] = useState([0, 0, 0]);
  const [reelTargets, setReelTargets] = useState<number[]>([0, 0, 0]);
  const [stopped, setStopped] = useState([true, true, true]);
  const resultRef = useRef<number[]>([0, 0, 0]);

  const spin = () => {
    if (isSpinning) return;
    playClick();
    setIsSpinning(true);
    setStopped([false, false, false]);
    startSlotTick();

    const targetIndexes = [
      Math.floor(Math.random() * SYMBOLS.length),
      Math.floor(Math.random() * SYMBOLS.length),
      Math.floor(Math.random() * SYMBOLS.length),
    ];
    resultRef.current = targetIndexes;

    const baseSpins = 4;
    const targets = targetIndexes.map(
      (idx) => -(baseSpins * SYMBOLS.length * ITEM_H + idx * ITEM_H)
    );

    setReelTargets(targets);

    const stopReel = (reelIdx: number, delay: number) => {
      setTimeout(() => {
        setStopped((prev) => {
          const next = [...prev];
          next[reelIdx] = true;
          return next;
        });
        if (reelIdx === 2) {
          stopSlotTick();
          setTimeout(() => {
            setIsSpinning(false);
            const [i0, i1, i2] = resultRef.current;
            const reward = calcReward(i0, i1, i2);
            playWin();
            setTimeout(() => onWin(reward), 400);
          }, 400);
        }
      }, delay);
    };

    stopReel(0, 1500);
    stopReel(1, 2500);
    stopReel(2, 3500);
  };

  const isJackpot =
    stopped[0] && stopped[1] && stopped[2] &&
    resultRef.current[0] === resultRef.current[1] &&
    resultRef.current[1] === resultRef.current[2] &&
    !isSpinning;

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      <div className="relative w-full rounded-[32px] p-6 md:p-8 mb-10 overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0a2010 0%, #061408 100%)",
          border: "3px solid rgba(50,200,80,0.3)",
          boxShadow: "0 0 60px rgba(20,150,60,0.2), inset 0 0 30px rgba(0,0,0,0.5)"
        }}>
        <div className="absolute inset-0 rounded-[30px] pointer-events-none"
          style={{ boxShadow: "inset 0 0 0 1px rgba(50,200,80,0.1)" }} />

        <div className="flex justify-center mb-6">
          <div className="px-8 py-2 rounded-xl"
            style={{ background: "rgba(5,15,8,0.8)", border: "1px solid rgba(50,200,80,0.25)" }}>
            <h3 className="text-xl font-display font-black tracking-widest gradient-text-gold">
              🎰 JACKPOT SEDEKAH
            </h3>
          </div>
        </div>

        <div className="relative flex gap-3 md:gap-4 justify-center h-[240px] rounded-2xl p-3"
          style={{ background: "rgba(0,0,0,0.6)", border: "2px solid rgba(50,200,80,0.2)" }}>
          <div className="absolute top-1/2 left-0 w-full h-[80px] -translate-y-1/2 pointer-events-none z-10"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(50,200,80,0.08), transparent)",
              borderTop: "1px solid rgba(50,200,80,0.4)",
              borderBottom: "1px solid rgba(50,200,80,0.4)"
            }} />

          {[0, 1, 2].map((reelIdx) => (
            <div key={reelIdx} className="flex-1 rounded-xl overflow-hidden relative"
              style={{ background: "rgba(5,15,8,0.9)", border: reelIdx === 1 ? "1px solid rgba(50,200,80,0.4)" : "1px solid rgba(50,200,80,0.15)" }}>
              <div className="absolute inset-0 z-10 pointer-events-none"
                style={{ boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)" }} />
              <motion.div
                className="absolute left-0 right-0"
                style={{ top: ITEM_H }}
                animate={stopped[reelIdx]
                  ? { y: reelTargets[reelIdx] }
                  : { y: [0, -(SYMBOLS.length * ITEM_H)] }
                }
                transition={stopped[reelIdx]
                  ? { duration: 0.5, ease: "easeOut" }
                  : { duration: 0.4, repeat: Infinity, ease: "linear" }
                }
              >
                {REEL_ITEMS.map((sym, idx) => (
                  <div key={idx} className="h-[80px] flex items-center justify-center text-4xl select-none">
                    {sym.emoji}
                  </div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        {isJackpot && (
          <div className="mt-4 text-center">
            <span className="text-2xl font-bold gradient-text-gold animate-pulse">
              🎉 JACKPOT! 🎉
            </span>
          </div>
        )}

        <div className="mt-6 flex justify-between px-6">
          {SYMBOLS.map((s) => (
            <div key={s.emoji} className="flex flex-col items-center gap-1">
              <span className="text-lg">{s.emoji}</span>
              <span className="text-[10px] text-muted-foreground font-bold">
                {s.value >= 1000000 ? `${s.value / 1000000}JT` : `${s.value / 1000}K`}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className="relative px-16 py-5 rounded-full font-display font-black text-2xl uppercase tracking-wider transition-all duration-200 overflow-hidden group"
        style={isSpinning ? {
          background: "#1a2a1a",
          color: "#4a6a4a",
          cursor: "not-allowed"
        } : {
          background: "linear-gradient(135deg, hsl(142,70%,40%) 0%, hsl(142,70%,55%) 100%)",
          color: "#0a2010",
          boxShadow: "0 0 40px hsla(142,70%,45%,0.5), 0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        {!isSpinning && (
          <div className="absolute inset-0 bg-white/20 -translate-y-full group-hover:translate-y-full transition-transform duration-700 pointer-events-none" />
        )}
        {isSpinning ? "Berputar..." : "🎰 SPIN"}
      </button>

      <div className="mt-6 glass-panel rounded-2xl px-6 py-3 text-center max-w-sm">
        <p className="text-xs text-muted-foreground">
          <span className="text-secondary font-bold">3 sama</span> = ×5 nilai &nbsp;|&nbsp;
          <span className="text-secondary font-bold">2 sama</span> = ×2 nilai &nbsp;|&nbsp;
          <span className="text-muted-foreground">Berbeda</span> = jumlah ketiga
        </p>
      </div>
    </div>
  );
}
