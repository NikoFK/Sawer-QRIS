
let audioCtx: AudioContext | null = null;
let isMuted = false;
let bgGain: GainNode | null = null;
let bgOscillators: OscillatorNode[] = [];

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export function setMuted(mute: boolean) {
  isMuted = mute;
  if (bgGain) {
    bgGain.gain.setTargetAtTime(mute ? 0 : 0.04, getCtx().currentTime, 0.1);
  }
}

export function isMutedState() {
  return isMuted;
}

export function playClick() {
  if (isMuted) return;
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch {}
}

export function playHover() {
  if (isMuted) return;
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
}

let slotTickInterval: ReturnType<typeof setInterval> | null = null;

export function startSlotTick() {
  if (isMuted) return;
  stopSlotTick();
  let speed = 60;
  slotTickInterval = setInterval(() => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      const freq = 300 + Math.random() * 400;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.03);
    } catch {}
  }, speed);
}

export function stopSlotTick() {
  if (slotTickInterval) {
    clearInterval(slotTickInterval);
    slotTickInterval = null;
  }
}

let wheelInterval: ReturnType<typeof setInterval> | null = null;

export function startWheelSpin() {
  if (isMuted) return;
  stopWheelSpin();
  let tick = 0;
  wheelInterval = setInterval(() => {
    try {
      const ctx = getCtx();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.02, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.3));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {}
    tick++;
  }, 80);
}

export function stopWheelSpin() {
  if (wheelInterval) {
    clearInterval(wheelInterval);
    wheelInterval = null;
  }
}

export function playWin() {
  if (isMuted) return;
  try {
    const ctx = getCtx();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      const t = ctx.currentTime + i * 0.12;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.start(t);
      osc.stop(t + 0.35);
    });
    setTimeout(() => {
      try {
        const ctx2 = getCtx();
        [523, 659, 784, 1047, 1319].forEach((freq, i) => {
          const osc = ctx2.createOscillator();
          const gain = ctx2.createGain();
          osc.connect(gain);
          gain.connect(ctx2.destination);
          osc.type = "triangle";
          const t = ctx2.currentTime + i * 0.1;
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
          osc.start(t);
          osc.stop(t + 0.3);
        });
      } catch {}
    }, 600);
  } catch {}
}

export function startBgMusic() {
  if (isMuted) return;
  try {
    stopBgMusic();
    const ctx = getCtx();
    bgGain = ctx.createGain();
    bgGain.gain.setValueAtTime(0.04, ctx.currentTime);
    bgGain.connect(ctx.destination);

    const melody = [261, 294, 329, 349, 392, 440, 494, 523];
    let noteIdx = 0;

    const playNote = () => {
      if (!bgGain || isMuted) return;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(melody[noteIdx % melody.length] * (noteIdx % 16 < 8 ? 1 : 0.5), ctx.currentTime);
      osc.connect(bgGain);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
      noteIdx++;
    };

    const interval = setInterval(playNote, 300);
    bgOscillators = [];
    (bgGain as any).__interval = interval;
  } catch {}
}

export function stopBgMusic() {
  try {
    bgOscillators.forEach((o) => { try { o.stop(); } catch {} });
    bgOscillators = [];
    if (bgGain && (bgGain as any).__interval) {
      clearInterval((bgGain as any).__interval);
    }
    bgGain = null;
  } catch {}
}
