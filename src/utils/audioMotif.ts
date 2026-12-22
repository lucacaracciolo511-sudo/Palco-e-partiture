import type { NoteStep } from '../data/operas';

export type SynthTimbre = 'pianoforte' | 'arpa' | 'flauto';

export interface PlayableMotif {
  bpm: number;
  motif: NoteStep[];
}

export interface PlaybackCallbacks {
  onProgress: (ratio: number) => void;
  onNote?: (note: string, solfege: string, index: number, total: number) => void;
  onComplete: () => void;
}

export interface PlaybackOptions {
  tempoMultiplier?: number;
  timbre?: SynthTimbre;
  startRatio?: number;
}

const NOTE_FREQUENCIES: Record<string, number> = {
  D2: 73.42, E2: 82.41, F2: 87.31, 'F#2': 92.5, Gb2: 92.5,
  G2: 98.0, 'G#2': 103.83, Ab2: 103.83, A2: 110.0, 'A#2': 116.54, Bb2: 116.54, B2: 123.47,
  C3: 130.81, 'C#3': 138.59, Db3: 138.59, D3: 146.83, 'D#3': 155.56, Eb3: 155.56,
  E3: 164.81, F3: 174.61, 'F#3': 185.0, Gb3: 185.0, G3: 196.0, 'G#3': 207.65, Ab3: 207.65,
  A3: 220.0, 'A#3': 233.08, Bb3: 233.08, B3: 246.94, Cb3: 246.94,
  C4: 261.63, 'C#4': 277.18, Db4: 277.18, D4: 293.66, 'D#4': 311.13, Eb4: 311.13,
  E4: 329.63, F4: 349.23, 'F#4': 369.99, Gb4: 369.99, G4: 392.0, 'G#4': 415.3, Ab4: 415.3,
  A4: 440.0, 'A#4': 466.16, Bb4: 466.16, B4: 493.88,
  C5: 523.25, 'C#5': 554.37, Db5: 554.37, D5: 587.33, 'D#5': 622.25, Eb5: 622.25,
  E5: 659.25, F5: 698.46, 'F#5': 739.99, Gb5: 739.99, G5: 783.99,
};

const LETTER_TO_SOLFEGE: Record<string, string> = {
  C: 'Do',
  D: 'Re',
  E: 'Mi',
  F: 'Fa',
  G: 'Sol',
  A: 'La',
  B: 'Si',
};

export function toSolfege(note: string): string {
  if (note === 'REST') return 'Pausa';
  const match = /^([A-G])([#b]?)(\d)$/.exec(note);
  if (!match) return note;
  const [, letter, accidental, octave] = match;
  const acc = accidental === '#' ? '♯' : accidental === 'b' ? '♭' : '';
  return `${LETTER_TO_SOLFEGE[letter] ?? letter}${acc}${octave}`;
}

let activeCtx: AudioContext | null = null;
let progressTimer: number | null = null;
let endTimer: number | null = null;
let noteTimers: number[] = [];
let activeNodes: OscillatorNode[] = [];

export function stopAriaMotif() {
  if (progressTimer !== null) {
    window.clearInterval(progressTimer);
    progressTimer = null;
  }
  if (endTimer !== null) {
    window.clearTimeout(endTimer);
    endTimer = null;
  }
  noteTimers.forEach((t) => window.clearTimeout(t));
  noteTimers = [];

  activeNodes.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // oscillator may already have stopped
    }
  });
  activeNodes = [];

  if (activeCtx) {
    try {
      activeCtx.close();
    } catch {
      // ignore close error
    }
    activeCtx = null;
  }
}

function triggerTone(
  ctx: AudioContext,
  masterGain: GainNode,
  freq: number,
  startTime: number,
  duration: number,
  gainPeak: number,
  timbre: SynthTimbre
) {
  const fundamental = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const overtoneGain = ctx.createGain();
  const noteGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = 'lowpass';

  if (timbre === 'arpa') {
    fundamental.type = 'sine';
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);
    overtoneGain.gain.setValueAtTime(0.14, startTime);
    filter.frequency.setValueAtTime(Math.min(freq * 4, 2800), startTime);
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak * 0.35, startTime + 0.25);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.65);
  } else if (timbre === 'flauto') {
    fundamental.type = 'sine';
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);
    overtoneGain.gain.setValueAtTime(0.08, startTime);
    filter.frequency.setValueAtTime(Math.min(freq * 3, 2400), startTime);
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainPeak * 0.85, startTime + 0.06);
    noteGain.gain.setValueAtTime(gainPeak * 0.72, startTime + Math.max(0.08, duration * 0.75));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.14);
  } else {
    fundamental.type = 'triangle';
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);
    overtoneGain.gain.setValueAtTime(0.18, startTime);
    filter.frequency.setValueAtTime(Math.min(freq * 5, 3200), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 300), startTime + duration + 0.3);
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak * 0.45, startTime + Math.min(0.22, duration * 0.4));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.35);
  }

  fundamental.frequency.setValueAtTime(freq, startTime);
  fundamental.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(noteGain);
  noteGain.connect(masterGain);

  const releaseTail = timbre === 'arpa' ? 0.7 : timbre === 'flauto' ? 0.18 : 0.4;
  fundamental.start(startTime);
  overtone.start(startTime);
  fundamental.stop(startTime + duration + releaseTail);
  overtone.stop(startTime + duration + releaseTail);

  activeNodes.push(fundamental, overtone);
}

export function playAriaMotif(
  item: PlayableMotif,
  callbacks: PlaybackCallbacks,
  options: PlaybackOptions = {}
) {
  stopAriaMotif();

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    callbacks.onComplete();
    return;
  }

  const tempoMultiplier = options.tempoMultiplier ?? 1;
  const timbre = options.timbre ?? 'pianoforte';
  const startRatio = Math.max(0, Math.min(0.95, options.startRatio ?? 0));

  const ctx = new AudioCtx();
  activeCtx = ctx;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.45, ctx.currentTime);
  master.connect(ctx.destination);

  const secPerBeat = 60 / (item.bpm * tempoMultiplier);
  const totalBeats = item.motif.reduce((sum, s) => sum + s.beats, 0);
  const totalSec = totalBeats * secPerBeat;
  const startOffsetSec = totalSec * startRatio;

  let elapsedBefore = 0;
  let cursor = ctx.currentTime + 0.06;

  item.motif.forEach((step, idx) => {
    const dur = step.beats * secPerBeat;
    const stepEnd = elapsedBefore + dur;

    if (stepEnd > startOffsetSec) {
      const delayFromStartSec = Math.max(0, elapsedBefore - startOffsetSec);
      const scheduledTime = cursor + delayFromStartSec;

      if (step.note !== 'REST' && NOTE_FREQUENCIES[step.note]) {
        triggerTone(ctx, master, NOTE_FREQUENCIES[step.note], scheduledTime, dur * 1.12, 0.42, timbre);
      }
      if (step.bass && NOTE_FREQUENCIES[step.bass]) {
        triggerTone(
          ctx,
          master,
          NOTE_FREQUENCIES[step.bass],
          scheduledTime,
          Math.max(dur * 2, secPerBeat * 2.2),
          timbre === 'flauto' ? 0.14 : 0.22,
          timbre === 'flauto' ? 'arpa' : timbre
        );
      }

      if (callbacks.onNote) {
        const timer = window.setTimeout(() => {
          callbacks.onNote?.(step.note, toSolfege(step.note), idx, item.motif.length);
        }, delayFromStartSec * 1000);
        noteTimers.push(timer);
      }
    }

    elapsedBefore = stepEnd;
  });

  const remainingSec = Math.max(0.4, totalSec - startOffsetSec + 0.35);
  const startedAt = performance.now();

  progressTimer = window.setInterval(() => {
    const elapsedSec = (performance.now() - startedAt) / 1000;
    const ratio = Math.min(1, (startOffsetSec + elapsedSec) / (totalSec + 0.35));
    callbacks.onProgress(ratio);
  }, 50);

  endTimer = window.setTimeout(() => {
    stopAriaMotif();
    callbacks.onProgress(1);
    callbacks.onComplete();
  }, remainingSec * 1000);
}
