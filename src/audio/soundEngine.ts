import type {SoundKey} from '../data/items';

export type SpeechLang = 'bn-BD' | 'en-US' | 'ar-SA';

let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesHooked = false;
let activeOscillators: OscillatorNode[] = [];
let activeTimers: number[] = [];
let activeSpeechToken = 0;

function trackOsc(osc: OscillatorNode) {
  activeOscillators.push(osc);
  osc.onended = () => {
    activeOscillators = activeOscillators.filter((o) => o !== osc);
  };
}

export function scheduleAudioTimer(fn: () => void, delayMs: number): number {
  const id = window.setTimeout(() => {
    activeTimers = activeTimers.filter((t) => t !== id);
    fn();
  }, delayMs);
  activeTimers.push(id);
  return id;
}

function ensureVoicesLoaded() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    cachedVoices = window.speechSynthesis.getVoices();
    if (!voicesHooked) {
      voicesHooked = true;
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        try {
          cachedVoices = window.speechSynthesis.getVoices();
        } catch {
          // ignore
        }
      });
    }
  } catch {
    // ignore
  }
}

export interface OfflineAudioDiagnostics {
  webAudioReady: boolean;
  speechApiAvailable: boolean;
  hasLocalBanglaVoice: boolean;
  hasAnyBanglaVoice: boolean;
}

export function getOfflineAudioDiagnostics(): OfflineAudioDiagnostics {
  ensureVoicesLoaded();
  const speechApiAvailable = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const bnVoices = cachedVoices.filter((v) => v.lang.toLowerCase().startsWith('bn'));
  return {
    webAudioReady: typeof window !== 'undefined' && Boolean(window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext),
    speechApiAvailable,
    hasLocalBanglaVoice: bnVoices.some((v) => v.localService),
    hasAnyBanglaVoice: bnVoices.length > 0,
  };
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.floor(sampleRate * durationSec), sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export function unlockAudio() {
  ensureVoicesLoaded();
  const ctx = getCtx();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export function playTapSfx(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(780, now + 0.065);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playCorrectSfx(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const t = now + i * 0.07;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.36);
  });
}

export function playWrongSfx(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.2);
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.34);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.38);
}

export function playCelebrateFanfare(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const melody = [
    {f: 523.25, t: 0, d: 0.15},
    {f: 659.25, t: 0.13, d: 0.15},
    {f: 783.99, t: 0.26, d: 0.15},
    {f: 1046.5, t: 0.39, d: 0.35},
    {f: 783.99, t: 0.65, d: 0.14},
    {f: 1046.5, t: 0.79, d: 0.52},
  ];
  melody.forEach((n) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.f, now + n.t);
    gain.gain.setValueAtTime(0.001, now + n.t);
    gain.gain.linearRampToValueAtTime(0.18, now + n.t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + n.t);
    osc.stop(now + n.t + n.d + 0.04);
  });
}

export function playItemSound(key: SoundKey, enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  switch (key) {
    case 'cat': {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.55);
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(3.2, now);
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 0.2);
      filter.frequency.exponentialRampToValueAtTime(780, now + 0.55);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.65);
      break;
    }

    case 'cow': {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(168, now + 0.28);
      osc.frequency.linearRampToValueAtTime(132, now + 0.92);
      osc2.frequency.setValueAtTime(72.5, now);
      osc2.frequency.linearRampToValueAtTime(84, now + 0.28);
      osc2.frequency.linearRampToValueAtTime(66, now + 0.92);
      lfo.frequency.setValueAtTime(5, now);
      lfoGain.gain.setValueAtTime(4, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.linearRampToValueAtTime(680, now + 0.35);
      filter.frequency.linearRampToValueAtTime(320, now + 0.92);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.14);
      gain.gain.setValueAtTime(0.18, now + 0.62);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      lfo.start(now);
      osc.stop(now + 1.02);
      osc2.stop(now + 1.02);
      lfo.stop(now + 1.02);
      break;
    }

    case 'elephant': {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(590, now + 0.22);
      osc.frequency.setValueAtTime(540, now + 0.55);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.85);
      lfo.frequency.setValueAtTime(14, now);
      lfoGain.gain.setValueAtTime(16, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(2.6, now);
      filter.frequency.setValueAtTime(650, now);
      filter.frequency.exponentialRampToValueAtTime(1450, now + 0.25);
      filter.frequency.exponentialRampToValueAtTime(900, now + 0.85);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.92);
      lfo.stop(now + 0.92);
      break;
    }

    case 'lion':
    case 'tiger': {
      const isTiger = key === 'tiger';
      const osc = ctx.createOscillator();
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.82);
      const nFilter = ctx.createBiquadFilter();
      const nGain = ctx.createGain();
      const oFilter = ctx.createBiquadFilter();
      const oGain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(isTiger ? 175 : 145, now);
      osc.frequency.linearRampToValueAtTime(isTiger ? 235 : 192, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(isTiger ? 110 : 92, now + 0.68);
      oFilter.type = 'lowpass';
      oFilter.frequency.setValueAtTime(isTiger ? 620 : 510, now);
      oFilter.frequency.linearRampToValueAtTime(320, now + 0.7);
      oGain.gain.setValueAtTime(0.001, now);
      oGain.gain.linearRampToValueAtTime(0.19, now + 0.08);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      nFilter.type = 'bandpass';
      nFilter.frequency.setValueAtTime(isTiger ? 520 : 420, now);
      nFilter.Q.setValueAtTime(1.6, now);
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.085, now + 0.1);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(oFilter);
      oFilter.connect(oGain);
      oGain.connect(ctx.destination);
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(ctx.destination);
      osc.start(now);
      noise.start(now);
      osc.stop(now + 0.8);
      noise.stop(now + 0.8);
      break;
    }

    case 'dog': {
      [0, 0.28].forEach((offset) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, t);
        osc.frequency.exponentialRampToValueAtTime(410, t + 0.045);
        osc.frequency.exponentialRampToValueAtTime(160, t + 0.16);
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(2.0, t);
        filter.frequency.setValueAtTime(650, t);
        filter.frequency.exponentialRampToValueAtTime(340, t + 0.16);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.28, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
      break;
    }

    case 'duck': {
      [0, 0.26].forEach((offset) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(330, t + 0.16);
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(4.0, t);
        filter.frequency.setValueAtTime(1250, t);
        filter.frequency.exponentialRampToValueAtTime(680, t + 0.16);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.26, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.2);
      });
      break;
    }

    case 'frog': {
      [0, 0.24].forEach((offset) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(175, t);
        osc.frequency.exponentialRampToValueAtTime(295, t + 0.12);
        lfo.frequency.setValueAtTime(32, t);
        lfoGain.gain.setValueAtTime(38, t);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(3.0, t);
        filter.frequency.setValueAtTime(520, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.22, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        lfo.start(t);
        osc.stop(t + 0.19);
        lfo.stop(t + 0.19);
      });
      break;
    }

    case 'bird':
    case 'doel': {
      const notes =
        key === 'doel'
          ? [
              {b: 1750, p: 2650, o: 0},
              {b: 2200, p: 3100, o: 0.14},
              {b: 2550, p: 1950, o: 0.28},
              {b: 1950, p: 2950, o: 0.44},
            ]
          : [
              {b: 1850, p: 2740, o: 0},
              {b: 2100, p: 3100, o: 0.19},
              {b: 1850, p: 2650, o: 0.36},
            ];
      notes.forEach((n) => {
        const t = now + n.o;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.b, t);
        osc.frequency.exponentialRampToValueAtTime(n.p, t + 0.09);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.15, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.17);
      });
      break;
    }

    case 'fish': {
      // Cute water bubble bloop-bloop!
      [0, 0.16, 0.3].forEach((offset, idx) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const base = 360 + idx * 120;
        osc.frequency.setValueAtTime(base, t);
        osc.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.11);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.15);
      });
      break;
    }

    case 'rickshaw': {
      // Authentic brass bicycle/rickshaw bell "tring-tring!"
      [0, 0.14, 0.34, 0.48].forEach((offset) => {
        const t = now + offset;
        [2480, 3720].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.07, t + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.26);
        });
      });
      break;
    }

    case 'car': {
      [0, 0.22].forEach((offset) => {
        const t = now + offset;
        [440, 554.37].forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.16);
        });
      });
      break;
    }

    case 'bd_chime': {
      // Warm celebratory folk chime (Sa - Ga - Pa - Sa)
      [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, i) => {
        const t = now + i * 0.085;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
      break;
    }

    case 'islamic_chime': {
      // Serene peaceful soft chime chord
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => {
        const t = now + i * 0.11;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });
      break;
    }

    case 'star': {
      [1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => {
        const t = now + i * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.38);
      });
      break;
    }

    case 'pop':
    default: {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
      break;
    }
  }
}

export function playLetterChime(enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [659.25, 880].forEach((freq, i) => {
    const t = now + i * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    trackOsc(osc);
    osc.start(t);
    osc.stop(t + 0.25);
  });
}

/**
 * Play a single soft xylophone/marimba nursery melody note using Web Audio API.
 * Safe to cancel immediately via stopAllAudio().
 */
export function playMelodyNote(
  freq: number,
  durationSec = 0.35,
  enabled = true,
  volume = 0.14,
  wave: OscillatorType = 'triangle',
) {
  if (!enabled || freq <= 0) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overGain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.12, durationSec));

  overGain.gain.setValueAtTime(0.001, now);
  overGain.gain.linearRampToValueAtTime(volume * 0.25, now + 0.015);
  overGain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.09, durationSec * 0.55));

  osc.connect(gain);
  overtone.connect(overGain);
  gain.connect(ctx.destination);
  overGain.connect(ctx.destination);

  trackOsc(osc);
  trackOsc(overtone);
  osc.start(now);
  overtone.start(now);
  osc.stop(now + Math.max(0.14, durationSec + 0.04));
  overtone.stop(now + Math.max(0.12, durationSec * 0.6));
}

export interface SpeakCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  rate?: number;
  pitch?: number;
  interrupt?: boolean;
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: SpeechLang, isOffline: boolean): SpeechSynthesisVoice | undefined {
  const full = lang.toLowerCase();
  const prefix = full.split('-')[0];
  const preferredLocal =
    prefix === 'bn'
      ? ['bn-bd', 'bn-in', 'bn']
      : prefix === 'ar'
      ? ['ar-sa', 'ar-eg', 'ar-ae', 'ar']
      : ['en-us', 'en-gb', 'en-in', 'en'];

  for (const code of preferredLocal) {
    const match = voices.find((v) => v.localService && v.lang.toLowerCase().startsWith(code));
    if (match) return match;
  }
  if (!isOffline) {
    for (const code of preferredLocal) {
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(code));
      if (match) return match;
    }
  }
  return undefined;
}

export function speakText(
  text: string,
  lang: SpeechLang = 'bn-BD',
  enabled = true,
  callbacks?: SpeakCallbacks,
) {
  if (!enabled || !text.trim()) {
    callbacks?.onEnd?.();
    return;
  }

  const interrupt = callbacks?.interrupt !== false;
  if (interrupt) {
    stopAllAudio();
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callbacks?.onEnd?.();
    return;
  }

  const myToken = ++activeSpeechToken;
  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    if (myToken === activeSpeechToken) {
      callbacks?.onEnd?.();
    }
  };

  try {
    ensureVoicesLoaded();
    if (interrupt) {
      window.speechSynthesis.cancel();
    }
    const utter = new SpeechSynthesisUtterance(text);
    const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
    const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
    const chosen = pickBestVoice(voices, lang, isOffline);

    if (chosen) {
      utter.voice = chosen;
      utter.lang = chosen.lang;
    } else if (!isOffline) {
      utter.lang = lang;
    } else {
      // Offline without a matching local OS voice: end cleanly so UI never stalls
      finish();
      return;
    }

    utter.rate = callbacks?.rate ?? (lang === 'ar-SA' ? 0.8 : lang === 'en-US' ? 0.9 : 0.88);
    utter.pitch = callbacks?.pitch ?? (lang === 'ar-SA' ? 1.0 : 1.08);
    utter.volume = 1;

    utter.onstart = () => {
      if (myToken === activeSpeechToken) callbacks?.onStart?.();
    };
    utter.onend = finish;
    utter.onerror = finish;

    callbacks?.onStart?.();
    window.speechSynthesis.speak(utter);

    // Safety fallback in case browser TTS omits onend event
    const fallbackMs = Math.max(2400, Math.min(9000, text.length * 145 + 1400));
    scheduleAudioTimer(finish, fallbackMs);
  } catch {
    finish();
  }
}

export function speakBangla(text: string, enabled = true) {
  speakText(text, 'bn-BD', enabled, {interrupt: true});
}

export function stopSpeaking() {
  activeSpeechToken += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

/**
 * Unified stop controller — cancels any playing speech, scheduled timers, and active melody notes
 * so sounds never overlap when switching cards, tabs, or screens.
 */
export function stopAllAudio() {
  stopSpeaking();
  activeTimers.forEach((id) => window.clearTimeout(id));
  activeTimers = [];
  const toStop = [...activeOscillators];
  activeOscillators = [];
  toStop.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // already stopped
    }
  });
}
