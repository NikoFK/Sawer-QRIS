import { useState, useRef, useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { formatRupiah } from "@/lib/utils";

const VALUES = [5000, 20000, 50000, 100000, 500000, 1000000, 2000000, 3000000, 5000000, 10000000];
const ITEM_HEIGHT = 80;

interface SlotMachineProps {
  onWin: (amount: number) => void;
}

export function SlotMachine({ onWin }: SlotMachineProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [results, setResults] = useState([0, 0, 0]);
  
  const controls1 = useAnimationControls();
  const controls2 = useAnimationControls();
  const controls3 = useAnimationControls();

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);

    // Pick random winning index (we will force all 3 to be the same to guarantee a "win" for the gamification, 
    // or we can make them random and pick the middle one. Let's make it random but visually aligned to the middle)
    const targetIndexes = [
      Math.floor(Math.random() * VALUES.length),
      Math.floor(Math.random() * VALUES.length),
      Math.floor(Math.random() * VALUES.length)
    ];
    
    // For fun, 30% chance they all match
    if (Math.random() > 0.7) {
      targetIndexes[1] = targetIndexes[0];
      targetIndexes[2] = targetIndexes[0];
    }

    const spins = 5; // number of full rotations

    const animateReel = async (controls: any, targetIndex: number, delay: number, duration: number) => {
      // Calculate total distance to move
      // We assume we render the list multiple times to loop it
      const targetY = -(spins * VALUES.length * ITEM_HEIGHT + targetIndex * ITEM_HEIGHT);
      
      // Reset position to 0 instantly before spin
      await controls.set({ y: 0 });
      
      return controls.start({
        y: targetY,
        transition: {
          duration: duration,
          delay: delay,
          ease: [0.1, 0.1, 0.1, 1], // easeOut to slow down
        }
      });
    };

    // Animate concurrently
    await Promise.all([
      animateReel(controls1, targetIndexes[0], 0, 3),
      animateReel(controls2, targetIndexes[1], 0.5, 3.5),
      animateReel(controls3, targetIndexes[2], 1, 4)
    ]);

    setResults(targetIndexes);
    setIsSpinning(false);
    
    // Win is based on the middle reel
    setTimeout(() => onWin(VALUES[targetIndexes[1]]), 500);
  };

  // Helper to render the infinite list of items
  const renderReelItems = () => {
    const items = [];
    // Render enough items to cover the spin distance plus some padding
    for (let i = 0; i < 10; i++) {
      VALUES.forEach((val, idx) => {
        items.push(
          <div key={`${i}-${idx}`} className="h-[80px] flex items-center justify-center text-2xl font-bold font-display text-white drop-shadow-md">
            {val >= 1000000 ? `${val/1000000}JT` : `${val/1000}K`}
          </div>
        );
      });
    }
    return items;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      
      {/* The Machine Frame */}
      <div className="relative p-6 md:p-10 rounded-[40px] bg-gradient-to-b from-gray-800 to-gray-950 border-4 border-gray-700 shadow-2xl w-full mb-10 overflow-hidden">
        
        {/* Neon Border Glow */}
        <div className="absolute inset-0 rounded-[36px] border-2 border-primary box-glow-primary pointer-events-none" />
        
        {/* Machine Header */}
        <div className="bg-gray-900 rounded-xl py-3 mb-8 border border-gray-700 flex justify-center">
          <h3 className="text-2xl font-display font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 drop-shadow-[0_0_10px_rgba(253,224,71,0.5)]">
            JACKPOT SEDEKAH
          </h3>
        </div>

        {/* Reels Container */}
        <div className="relative bg-black rounded-2xl p-4 flex gap-2 md:gap-4 justify-between border-y-4 border-gray-600 shadow-[inset_0_20px_50px_rgba(0,0,0,0.8)] h-[240px] overflow-hidden">
          
          {/* Highlight middle row */}
          <div className="absolute top-1/2 left-0 w-full h-[80px] -translate-y-1/2 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 border-y border-primary/50 z-10 pointer-events-none box-glow-primary" />
          
          {/* Reel 1 */}
          <div className="flex-1 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-lg overflow-hidden relative">
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,1)] z-10 pointer-events-none" />
            <motion.div animate={controls1} className="w-full absolute top-[80px]">
              {renderReelItems()}
            </motion.div>
          </div>

          {/* Reel 2 (Middle - The Winner) */}
          <div className="flex-1 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-lg overflow-hidden relative border border-primary/30">
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,1)] z-10 pointer-events-none" />
            <motion.div animate={controls2} className="w-full absolute top-[80px]">
              {renderReelItems()}
            </motion.div>
          </div>

          {/* Reel 3 */}
          <div className="flex-1 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-lg overflow-hidden relative">
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,1)] z-10 pointer-events-none" />
            <motion.div animate={controls3} className="w-full absolute top-[80px]">
              {renderReelItems()}
            </motion.div>
          </div>

        </div>

        {/* Base decorations */}
        <div className="mt-8 flex justify-between items-end px-4">
          <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse-glow" />
          <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* SPIN Button */}
      <button
        onClick={spin}
        disabled={isSpinning}
        className={`
          relative px-16 py-6 rounded-full font-display font-black text-3xl uppercase tracking-wider
          transition-all duration-200 overflow-hidden group
          ${isSpinning 
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed transform scale-95' 
            : 'bg-primary text-white hover:scale-105 active:scale-95 shadow-[0_0_40px_hsla(var(--primary)/0.6)]'}
        `}
      >
        {!isSpinning && (
          <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 ease-in-out pointer-events-none" />
        )}
        {isSpinning ? 'Berputar...' : 'SPIN'}
      </button>

    </div>
  );
}
