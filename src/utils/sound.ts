import type { Color } from '../types';

// Frequencies based on the classic Simon game
// Green: G4, Red: A4, Yellow: C4, Blue: E4
const FREQUENCIES: Record<Color, number> = {
  green: 392.00, // G4
  red: 440.00,   // A4
  yellow: 261.63,// C4
  blue: 329.63   // E4
};

const ERROR_FREQUENCY = 110.0; // A2 (Low buzz)

let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
};

export const playSound = (color: Color | 'error', duration: number = 0.5) => {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = color === 'error' ? 'sawtooth' : 'sine';
  osc.frequency.value = color === 'error' ? ERROR_FREQUENCY : FREQUENCIES[color];

  // Ramping up and down to avoid clicking
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
};
