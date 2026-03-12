import { useState } from "react";
import { motion } from "framer-motion";
import { startWheelSpin, stopWheelSpin, playClick, playWin } from "@/utils/audio";

const SEGMENTS = [
  { value: 5000, label: "5K", bg: "#0d4020", text: "#4ade80" },
  { value: 20000, label: "20K", bg: "#1a3a0a", text: "#86efac" },
  { value: 50000, label: "50K", bg: "#1e3a04", text: "#bbf7d0" },
  { value: 100000, label: "100K", bg: "#2a3a00", text: "#fbbf24" },
  { value: 500000, label: "500K", bg: "#3a2800", text: "#fde68a" },
  { value: 1000000, label: "1JT", bg: "#3a1e00", text: "#fcd34d" },
  { value: 2000000, label: "2JT", bg: "#0d4020", text: "#4ade80" },
  { value: 3000000, label: "3JT", bg: "#1a3a0a", text: "#86efac" },
  { value: 5000000, label: "5JT", bg: "#1e3a04", text: "#bbf7d0" },
  { value: 10000000, label: "10JT", bg: "#2a3a00", text: "#fbbf24" },
  { value: 15000000, label: "15JT", bg: "#3a2800", text: "#fde68a" },
  { value: 20000000, label: "20JT", bg: "#3a1e00", text: "#fcd34d" },
];

const NUM = SEGMENTS.length;
const SEG_ANGLE = 360 / NUM;
const R = 100;
const CX = 100;
const CY = 100;

function slicePath(i: number) {
  const startDeg = i * SEG_ANGLE - 90;
  const endDeg = startDeg + SEG_ANGLE;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x1 = CX + R * Math.cos(toRad(startDeg));
  const y1 = CY + R * Math.sin(toRad(startDeg));
  const x2 = CX + R * Math.cos(toRad(endDeg));
  const y2 = CY + R * Math.sin(toRad(endDeg));
  return `M ${CX} ${CY} L ${x1.toFixed(3)} ${y1.toFixed(3)} A ${R} ${R} 0 0 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z`;
}

interface SpinWheelProps {
  onWin: (amount: number) => void;
}

export function SpinWheel({ onWin }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [lastWon, setLastWon] = useState<number | null>(null);

  const spin = () => {
    if (isSpinning) return;
    playClick();
    setIsSpinning(true);
    setLastWon(null);
    startWheelSpin();

    const randomIndex = Math.floor(Math.random() * NUM);

    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const targetSegmentCenter = randomIndex * SEG_ANGLE + SEG_ANGLE / 2;
    const targetAngle = extraSpins * 360 + (360 - targetSegmentCenter);
    const finalRotation = rotation + targetAngle;

    setRotation(finalRotation);

    setTimeout(() => {
      stopWheelSpin();
      setIsSpinning(false);
      setLastWon(SEGMENTS[randomIndex].value);
      playWin();
      setTimeout(() => onWin(SEGMENTS[randomIndex].value), 400);
    }, 5200);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto py-6">

      <div className="relative w-full max-w-[380px] mx-auto mb-10" style={{ aspectRatio: "1" }}>

        <div className="absolute top-[-18px] left-1/2 -translate-x-1/2 z-30 w-8 h-12 drop-shadow-[0_4px_8px_rgba(200,160,10,0.6)]">
          <svg viewBox="0 0 40 60" className="w-full h-full">
            <polygon points="20,55 4,8 36,8" fill="#eab308" stroke="#92400e" strokeWidth="2" />
            <polygon points="20,45 10,12 30,12" fill="#fde68a" opacity="0.5" />
          </svg>
        </div>

        <div className="absolute inset-0 rounded-full blur-2xl opacity-30 pointer-events-none z-0"
          style={{ background: "radial-gradient(circle, hsl(142,70%,45%) 0%, hsl(45,95%,52%) 60%, transparent 100%)" }} />

        <motion.div
          className="w-full h-full rounded-full relative overflow-hidden"
          animate={{ rotate: rotation }}
          transition={{ duration: 5.2, ease: [0.05, 0.05, 0.1, 1] }}
          style={{
            border: "6px solid rgba(200,160,10,0.5)",
            boxShadow: "0 0 40px rgba(50,200,80,0.25), 0 0 0 2px rgba(200,160,10,0.2)"
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {SEGMENTS.map((seg, i) => (
              <g key={i}>
                <path d={slicePath(i)} fill={seg.bg} stroke="rgba(50,200,80,0.15)" strokeWidth="0.5" />
                <text
                  x={CX + (R * 0.6) * Math.cos(((i * SEG_ANGLE + SEG_ANGLE / 2 - 90) * Math.PI) / 180)}
                  y={CY + (R * 0.6) * Math.sin(((i * SEG_ANGLE + SEG_ANGLE / 2 - 90) * Math.PI) / 180)}
                  fill={seg.text}
                  fontSize="9"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {seg.label}
                </text>
              </g>
            ))}
            <circle cx={CX} cy={CY} r="14" fill="#0a2010" stroke="rgba(200,160,10,0.6)" strokeWidth="2.5" />
            <circle cx={CX} cy={CY} r="6" fill="#eab308" />
          </svg>
        </motion.div>

        <div className="absolute inset-0 rounded-full pointer-events-none z-20"
          style={{ boxShadow: "inset 0 0 20px rgba(0,0,0,0.4), inset 0 0 0 4px rgba(200,160,10,0.15)" }} />
      </div>

      {lastWon !== null && !isSpinning && (
        <div className="mb-6 px-6 py-3 rounded-2xl text-center animate-pulse"
          style={{ background: "rgba(50,200,80,0.12)", border: "1px solid rgba(50,200,80,0.3)" }}>
          <p className="text-sm text-muted-foreground">Hasil Spin:</p>
          <p className="text-2xl font-black gradient-text-gold">
            Rp{lastWon.toLocaleString("id-ID")}
          </p>
        </div>
      )}

      <button
        onClick={spin}
        disabled={isSpinning}
        className="relative px-14 py-5 rounded-full font-display font-black text-2xl uppercase tracking-wider transition-all duration-200 overflow-hidden group"
        style={isSpinning ? {
          background: "#0d2010",
          color: "#2a5030",
          cursor: "not-allowed"
        } : {
          background: "linear-gradient(135deg, hsl(45,95%,38%) 0%, hsl(45,95%,55%) 100%)",
          color: "#1a1000",
          boxShadow: "0 0 40px hsla(45,95%,52%,0.45), 0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        {!isSpinning && (
          <div className="absolute inset-0 bg-white/20 -translate-y-full group-hover:translate-y-full transition-transform duration-700 pointer-events-none" />
        )}
        {isSpinning ? "⏳ Berputar..." : "🎡 PUTAR RODA"}
      </button>

      <div className="mt-6 glass-panel rounded-2xl px-6 py-3">
        <p className="text-xs text-center text-muted-foreground">
          Putar roda untuk menentukan nominal sedekahmu secara random!
        </p>
      </div>
    </div>
  );
}
