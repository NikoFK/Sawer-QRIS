import { useState } from "react";
import { motion } from "framer-motion";

const SEGMENTS = [
  { value: 5000, label: "5K", color: "#6b21a8" }, // purple
  { value: 20000, label: "20K", color: "#2563eb" }, // blue
  { value: 50000, label: "50K", color: "#db2777" }, // pink
  { value: 100000, label: "100K", color: "#059669" }, // green
  { value: 500000, label: "500K", color: "#ea580c" }, // orange
  { value: 1000000, label: "1JT", color: "#eab308" }, // yellow
  { value: 2000000, label: "2JT", color: "#6b21a8" },
  { value: 3000000, label: "3JT", color: "#2563eb" },
  { value: 5000000, label: "5JT", color: "#db2777" },
  { value: 10000000, label: "10JT", color: "#059669" },
  { value: 15000000, label: "15JT", color: "#ea580c" },
  { value: 20000000, label: "20JT", color: "#eab308" },
];

interface SpinWheelProps {
  onWin: (amount: number) => void;
}

export function SpinWheel({ onWin }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    // Calculate random target
    const extraSpins = 5; // 5 full rotations minimum
    const randomSegmentIndex = Math.floor(Math.random() * SEGMENTS.length);
    
    // Each segment is 360 / 12 = 30 degrees.
    // To land on a segment, we need the pointer (top center, 0 deg) to point at it.
    // Segment 0 is from -15 to +15. Segment 1 is 15 to 45.
    // We rotate the wheel negatively relative to the pointer to land on positive index.
    const segmentAngle = 360 / SEGMENTS.length;
    const targetRotation = -(randomSegmentIndex * segmentAngle) - (segmentAngle / 2); // Center of segment
    
    const newRotation = rotation + (360 * extraSpins) + (targetRotation - (rotation % 360));
    // Add small random offset within the segment so it doesn't land perfectly center every time
    const finalRotation = newRotation + (Math.random() * 20 - 10);

    setRotation(finalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      onWin(SEGMENTS[randomSegmentIndex].value);
    }, 5000); // 5s transition duration
  };

  const createPie = (cx: number, cy: number, r: number, slices: number) => {
    const fromAngle = 0;
    const toAngle = 360 / slices;
    
    const dFrom = (fromAngle - 90) * (Math.PI / 180);
    const dTo = (toAngle - 90) * (Math.PI / 180);
    
    const x1 = cx + r * Math.cos(dFrom);
    const y1 = cy + r * Math.sin(dFrom);
    const x2 = cx + r * Math.cos(dTo);
    const y2 = cy + r * Math.sin(dTo);
    
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto py-10">
      
      <div className="relative w-full aspect-square mb-12">
        {/* Pointer */}
        <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 z-20 w-10 h-14">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_10px_rgba(255,255,255,0.5)]">
            <path d="M 50 100 L 20 20 L 80 20 Z" fill="white" />
          </svg>
        </div>

        {/* The Wheel */}
        <motion.div
          className="w-full h-full rounded-full border-8 border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative box-glow-primary bg-background"
          animate={{ rotate: rotation }}
          transition={{ duration: 5, ease: [0.1, 0.1, 0.1, 1] }} // smooth deceleration
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {SEGMENTS.map((seg, i) => {
              const rot = i * (360 / SEGMENTS.length);
              return (
                <g key={i} transform={`rotate(${rot}, 100, 100)`}>
                  <path
                    d={createPie(100, 100, 100, SEGMENTS.length)}
                    fill={seg.color}
                    stroke="rgba(0,0,0,0.2)"
                    strokeWidth="1"
                  />
                  {/* Text Path logic is complex in pure SVG without external libs, so we use g translation */}
                  <text
                    x="100"
                    y="35"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                    transform={`rotate(${(360/SEGMENTS.length)/2}, 100, 100)`}
                    className="font-display drop-shadow-md"
                  >
                    {seg.label}
                  </text>
                </g>
              );
            })}
            
            {/* Center Hub */}
            <circle cx="100" cy="100" r="15" fill="#1e1e2f" stroke="white" strokeWidth="3" />
            <circle cx="100" cy="100" r="5" fill="#6b21a8" />
          </svg>
        </motion.div>
        
        {/* Glow behind wheel */}
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl -z-10" />
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className={`
          relative px-16 py-5 rounded-full font-display font-black text-2xl uppercase tracking-wider
          transition-all duration-200 group
          ${isSpinning 
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed scale-95' 
            : 'bg-accent text-white hover:scale-105 active:scale-95 shadow-[0_0_30px_hsla(var(--accent)/0.6)]'}
        `}
      >
        {!isSpinning && (
          <div className="absolute inset-0 rounded-full border-2 border-white/50 scale-100 group-hover:scale-110 opacity-100 group-hover:opacity-0 transition-all duration-500" />
        )}
        {isSpinning ? 'Berputar...' : 'PUTAR RODA'}
      </button>

    </div>
  );
}
