
let audioCtx: AudioContext | null = null;
let isMuted = false;
let bgGain: GainNode | null = null;
let bgInterval: ReturnType<typeof setInterval> | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setMuted(mute: boolean) {
  isMuted = mute;
  if (bgGain) {
    bgGain.gain.setTargetAtTime(mute ? 0 : 0.06, getCtx().currentTime, 0.15);
  }
  if (!mute && !bgInterval) {
    startBgMusic();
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
    osc.type = "square";
    osc.frequency.setValueAtTime(900, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(450, ctx.currentTime + 0.07);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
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
    osc.frequency.setValueAtTime(700, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch {}
}

export function playReelStop() {
  if (isMuted) return;
  try {
    const ctx = getCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.exponentialRampToValueAtTime(500, t + 0.18);
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.start(t);
    osc.stop(t + 0.2);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(800, t + 0.05);
    gain2.gain.setValueAtTime(0.2, t + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc2.start(t + 0.05);
    osc2.stop(t + 0.22);
  } catch {}
}

let slotTickInterval: ReturnType<typeof setInterval> | null = null;

export function startSlotTick() {
  if (isMuted) return;
  stopSlotTick();
  slotTickInterval = setInterval(() => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(300 + Math.random() * 500, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.03);
    } catch {}
  }, 55);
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
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {}
  }, 75);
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
          gain.gain.setValueAtTime(0.22, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
          osc.start(t);
          osc.stop(t + 0.3);
        });
      } catch {}
    }, 600);
  } catch {}
}

const BG_MELODY = [
  523, 523, 659, 659, 784, 784, 659, 0,
  523, 659, 784, 1047, 784, 659, 523, 0,
  392, 523, 659, 523, 392, 330, 392, 0,
  440, 523, 659, 784, 659, 523, 440, 0,
];
const BG_BASS = [
  130, 0, 174, 0, 196, 0, 174, 0,
  130, 0, 130, 0, 196, 0, 196, 0,
  110, 0, 130, 0, 174, 0, 174, 0,
  110, 0, 110, 0, 130, 0, 130, 0,
];
let bgNoteIdx = 0;

export function startBgMusic() {
  if (isMuted) return;
  try {
    stopBgMusic();
    const ctx = getCtx();
    bgGain = ctx.createGain();
    bgGain.gain.setValueAtTime(0.06, ctx.currentTime);
    bgGain.connect(ctx.destination);

    bgNoteIdx = 0;

    const tick = () => {
      if (!bgGain || isMuted) return;
      const t = ctx.currentTime;
      const idx = bgNoteIdx % BG_MELODY.length;

      const melFreq = BG_MELODY[idx];
      if (melFreq > 0) {
        const osc = ctx.createOscillator();
        osc.type = "square";
        osc.frequency.setValueAtTime(melFreq, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.055, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        osc.connect(g);
        g.connect(bgGain!);
        osc.start(t);
        osc.stop(t + 0.19);
      }

      const bassFreq = BG_BASS[idx];
      if (bassFreq > 0) {
        const bOsc = ctx.createOscillator();
        bOsc.type = "triangle";
        bOsc.frequency.setValueAtTime(bassFreq, t);
        const bg2 = ctx.createGain();
        bg2.gain.setValueAtTime(0.1, t);
        bg2.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        bOsc.connect(bg2);
        bg2.connect(bgGain!);
        bOsc.start(t);
        bOsc.stop(t + 0.38);
      }

      bgNoteIdx++;
    };

    bgInterval = setInterval(tick, 200);
    tick();
  } catch {}
}

export function stopBgMusic() {
  try {
    if (bgInterval) {
      clearInterval(bgInterval);
      bgInterval = null;
    }
    bgGain = null;
  } catch {}
}
