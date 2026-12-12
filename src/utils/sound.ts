let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  type: 'tap' | 'success' | 'error' | 'celebrate',
  enabled: boolean
): void {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, start: number, dur: number, gainPeak = 0.08, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  };

  if (type === 'tap') {
    playNote(520, now, 0.06, 0.04, 'triangle');
  } else if (type === 'success') {
    playNote(523.25, now, 0.12, 0.07, 'sine');
    playNote(659.25, now + 0.09, 0.18, 0.08, 'sine');
  } else if (type === 'error') {
    playNote(260, now, 0.14, 0.06, 'triangle');
    playNote(210, now + 0.1, 0.16, 0.05, 'triangle');
  } else if (type === 'celebrate') {
    playNote(523.25, now, 0.11, 0.08, 'sine');
    playNote(659.25, now + 0.1, 0.11, 0.08, 'sine');
    playNote(783.99, now + 0.2, 0.12, 0.09, 'sine');
    playNote(1046.5, now + 0.31, 0.28, 0.1, 'sine');
  }
}
