import { useState, useRef, useEffect, useCallback } from "react";
import { formatRupiah } from "@/lib/utils";
import { startSlotTick, stopSlotTick, playWin, playClick, playReelStop } from "@/utils/audio";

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
  if (idx0 === idx1 && idx1 === idx2) return s0.value * 5;
  if (idx0 === idx1) return s0.value * 2 + s2.value;
  if (idx1 === idx2) return s1.value * 2 + s0.value;
  if (idx0 === idx2) return s0.value * 2 + s1.value;
  return s0.value + s1.value + s2.value;
}

const ITEM_H = 80;
const NUM_SYM = SYMBOLS.length;
const LOOP_H = NUM_SYM * ITEM_H;
const STRIP_COPIES = 6;
const STRIP = Array.from({ length: STRIP_COPIES }, () => SYMBOLS).flat();
const SPIN_SPEED = 14;

interface SlotMachineProps {
  onWin: (amount: number) => void;
}

export function SlotMachine({ onWin }: SlotMachineProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isJackpot, setIsJackpot] = useState(false);
  const [resultSymbols, setResultSymbols] = useState<number[]>([0, 0, 0]);
  const [stoppedMask, setStoppedMask] = useState([true, true, true]);

  const reel0Ref = useRef<HTMLDivElement>(null);
  const reel1Ref = useRef<HTMLDivElement>(null);
  const reel2Ref = useRef<HTMLDivElement>(null);
  const reelRefs = [reel0Ref, reel1Ref, reel2Ref];

  const yRefs = useRef([LOOP_H, LOOP_H + 20, LOOP_H + 40]);
  const spinActiveRef = useRef([false, false, false]);
  const rafRef = useRef<number>(0);

  const applyY = useCallback((i: number, y: number) => {
    const el = reelRefs[i].current;
    if (el) el.style.transform = `translateY(-${y}px)`;
  }, []);

  const runRaf = useCallback(() => {
    const tick = () => {
      if (!spinActiveRef.current.some(Boolean)) return;
      for (let i = 0; i < 3; i++) {
        if (!spinActiveRef.current[i]) continue;
        yRefs.current[i] += SPIN_SPEED;
        if (yRefs.current[i] >= LOOP_H * 2) yRefs.current[i] -= LOOP_H;
        applyY(i, yRefs.current[i]);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [applyY]);

  const stopReel = useCallback((reelIdx: number, targetIdx: number, delay: number, isLast: boolean) => {
    setTimeout(() => {
      spinActiveRef.current[reelIdx] = false;

      const currentY = yRefs.current[reelIdx];
      const currentMod = currentY % LOOP_H;
      const targetMod = targetIdx * ITEM_H;

      let delta = targetMod - currentMod;
      if (delta <= 0) delta += LOOP_H;
      delta += LOOP_H;

      const finalY = currentY + delta;
      const el = reelRefs[reelIdx].current;
      if (el) {
        el.style.transition = "transform 0.6s cubic-bezier(0.22, 0.61, 0.3, 1)";
        el.style.transform = `translateY(-${finalY}px)`;
      }
      yRefs.current[reelIdx] = finalY;

      playReelStop();

      setTimeout(() => {
        if (el) {
          const equiv = LOOP_H + (finalY % LOOP_H);
          el.style.transition = "none";
          el.style.transform = `translateY(-${equiv}px)`;
          yRefs.current[reelIdx] = equiv;
        }
        setStoppedMask(prev => {
          const next = [...prev];
          next[reelIdx] = true;
          return next;
        });
        if (isLast) {
          cancelAnimationFrame(rafRef.current);
        }
      }, 650);
    }, delay);
  }, [applyY]);

  const spin = () => {
    if (isSpinning) return;
    playClick();

    const targets = [
      Math.floor(Math.random() * NUM_SYM),
      Math.floor(Math.random() * NUM_SYM),
      Math.floor(Math.random() * NUM_SYM),
    ];
    setResultSymbols(targets);
    setIsJackpot(false);
    setIsSpinning(true);
    setStoppedMask([false, false, false]);

    spinActiveRef.current = [true, true, true];
    runRaf();
    startSlotTick();

    stopReel(0, targets[0], 1400, false);
    stopReel(1, targets[1], 2200, false);
    stopReel(2, targets[2], 3100, true);

    setTimeout(() => {
      stopSlotTick();
      const reward = calcReward(targets[0], targets[1], targets[2]);
      const jackpot = targets[0] === targets[1] && targets[1] === targets[2];
      setIsJackpot(jackpot);
      playWin();
      setIsSpinning(false);
      setTimeout(() => onWin(reward), 400);
    }, 3900);
  };

  useEffect(() => {
    for (let i = 0; i < 3; i++) {
      applyY(i, yRefs.current[i]);
    }
    return () => {
      cancelAnimationFrame(rafRef.current);
      spinActiveRef.current = [false, false, false];
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      <div className="relative w-full rounded-[32px] p-6 md:p-8 mb-10 overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0a2010 0%, #061408 100%)",
          border: "3px solid rgba(50,200,80,0.3)",
          boxShadow: "0 0 60px rgba(20,150,60,0.2), inset 0 0 30px rgba(0,0,0,0.5)"
        }}>

        <div className="flex justify-center mb-6">
          <div className="px-8 py-2 rounded-xl"
            style={{ background: "rgba(5,15,8,0.8)", border: "1px solid rgba(50,200,80,0.25)" }}>
            <h3 className="text-xl font-display font-black tracking-widest gradient-text-gold">
              🎰 JACKPOT SEDEKAH
            </h3>
          </div>
        </div>

        <div className="relative flex gap-3 md:gap-4 justify-center rounded-2xl p-3 overflow-hidden"
          style={{
            height: 240,
            background: "rgba(0,0,0,0.6)",
            border: "2px solid rgba(50,200,80,0.2)"
          }}>

          <div className="absolute top-1/2 left-0 w-full pointer-events-none z-10"
            style={{
              height: ITEM_H,
              transform: "translateY(-50%)",
              background: "linear-gradient(90deg, transparent, rgba(50,200,80,0.07), transparent)",
              borderTop: "1px solid rgba(50,200,80,0.45)",
              borderBottom: "1px solid rgba(50,200,80,0.45)"
            }} />

          {[0, 1, 2].map((reelIdx) => (
            <div key={reelIdx}
              className="flex-1 rounded-xl overflow-hidden relative"
              style={{
                height: 240,
                background: "rgba(5,15,8,0.9)",
                border: reelIdx === 1
                  ? "1px solid rgba(50,200,80,0.45)"
                  : "1px solid rgba(50,200,80,0.15)"
              }}>
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 28%, transparent 72%, rgba(0,0,0,0.75) 100%)"
                }} />

              <div
                ref={reelRefs[reelIdx]}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  willChange: "transform",
                  transform: `translateY(-${yRefs.current[reelIdx]}px)`
                }}
              >
                {STRIP.map((sym, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: ITEM_H,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 38,
                      userSelect: "none"
                    }}
                  >
                    {sym.emoji}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {isJackpot && stoppedMask.every(Boolean) && (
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
          <span className="text-secondary font-bold">2 sama</span> = ×2+lainnya &nbsp;|&nbsp;
          <span className="text-muted-foreground">Berbeda</span> = jumlah ketiga
        </p>
      </div>
    </div>
  );
}
