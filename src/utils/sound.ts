let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors on restricted environments
  }
}

export const soundFX = {
  tap(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.07, 'triangle', 0.06);
  },
  coinFlip(enabled: boolean) {
    if (!enabled) return;
    const notes = [523, 659, 784, 880, 987, 1046];
    notes.forEach((n, idx) => {
      playTone(n, 0.09, 'triangle', 0.05, idx * 0.09);
    });
  },
  coinLand(enabled: boolean) {
    if (!enabled) return;
    playTone(587.33, 0.22, 'sine', 0.09, 0);
    playTone(880, 0.3, 'sine', 0.09, 0.08);
  },
  cardReveal(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.12, 'sine', 0.06, 0);
    playTone(659.25, 0.18, 'triangle', 0.07, 0.06);
  },
  favorite(enabled: boolean) {
    if (!enabled) return;
    playTone(698.46, 0.11, 'sine', 0.07, 0);
    playTone(932.33, 0.18, 'sine', 0.07, 0.07);
  },
  celebrate(enabled: boolean) {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      playTone(freq, 0.3, 'triangle', 0.08, i * 0.1);
    });
  },
};
