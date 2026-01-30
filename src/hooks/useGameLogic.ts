import { useState, useEffect, useRef, useCallback } from 'react';
import type { Color } from '../types';
import { GameStatus } from '../types';
import { playSound } from '../utils/sound';

const COLORS: Color[] = ['green', 'red', 'yellow', 'blue'];

const INITIAL_SPEED = 600;
const MIN_SPEED = 200;

export const useGameLogic = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [sequence, setSequence] = useState<Color[]>([]);
  const [userIndex, setUserIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [activeColor, setActiveColor] = useState<Color | null>(null);
  
  // Refs to handle timeouts and avoid closure staleness issues in timeouts
  const sequenceRef = useRef<Color[]>([]);
  const speedRef = useRef(INITIAL_SPEED);

  const bestScore = parseInt(localStorage.getItem('simon-best-score') || '0', 10);

  useEffect(() => {
    sequenceRef.current = sequence;
  }, [sequence]);



  const playSequence = useCallback(async () => {
    setStatus(GameStatus.PLAYING_SEQUENCE);
    
    // Initial delay before starting sequence
    await new Promise(r => setTimeout(r, 800));

    const currentSequence = sequenceRef.current;
    
    for (let i = 0; i < currentSequence.length; i++) {
        const color = currentSequence[i];
        
        // Light up and play sound
        setActiveColor(color);
        playSound(color);
        
        // Wait for light duration (based on speed)
        await new Promise(r => setTimeout(r, speedRef.current / 2));
        
        // Turn off light
        setActiveColor(null);
        
        // Wait gap between notes
        await new Promise(r => setTimeout(r, speedRef.current / 2));
    }

    setStatus(GameStatus.WAITING_FOR_INPUT);
    setUserIndex(0);
  }, []);

  // Effect: When sequence changes (and game is in progress), play it.
  // We need to be careful not to trigger this on initial mount or reset.
  // Using a separate trigger or just calling playSequence after state update logic is better.
  
  // Actually, better to control flow explicitly:
  // startGame -> setSequence([one]) -> playSequence()
  // nextRound -> setSequence(prev + [one]) -> playSequence()
  
  // To avoid effect synchronization hell, let's use a function that orchestrates:
  const startNextRound = useCallback(() => {
    // Calculate speed based on score/round
    const newSpeed = Math.max(MIN_SPEED, INITIAL_SPEED - (sequenceRef.current.length * 20));
    speedRef.current = newSpeed;

    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    
    // Updates
    setSequence(prev => {
        const next = [...prev, randomColor];
        sequenceRef.current = next; // Update ref immediately for playSequence
        return next;
    });

    // We can't immediately call playSequence because setSequence is async? 
    // Actually we updated the ref, so we can use the ref in playSequence.
    // However, react renders might be pending.
    // Let's use setTimeout to break call stack and allow render
    setTimeout(() => {
        playSequence();
    }, 100);

  }, [playSequence]);

  const startGame = useCallback(() => {
    setScore(0);
    setSequence([]);
    setUserIndex(0);
    speedRef.current = INITIAL_SPEED;
    sequenceRef.current = [];
    
    // Start first round
    startNextRound();
  }, [startNextRound]);

  const handlePadClick = (color: Color) => {
    if (status !== GameStatus.WAITING_FOR_INPUT) return;

    // Visual feedback
    setActiveColor(color);
    playSound(color);
    setTimeout(() => setActiveColor(null), 200);

    const correctColor = sequence[userIndex];

    if (color === correctColor) {
      // Correct input
      if (userIndex === sequence.length - 1) {
        // Round complete
        setScore(prev => prev + 1);
        setStatus(GameStatus.PLAYING_SEQUENCE); // Block input temporarily
        setTimeout(startNextRound, 1000);
      } else {
        // Continue round
        setUserIndex(prev => prev + 1);
      }
    } else {
      // Game Over
      setStatus(GameStatus.GAME_OVER);
      playSound('error', 1.0);
      
      if (score > bestScore) {
        localStorage.setItem('simon-best-score', score.toString());
      }
    }
  };

  const quitGame = () => {
    setStatus(GameStatus.IDLE);
    setScore(0);
    setSequence([]);
    setUserIndex(0);
    setActiveColor(null);
  };

  return {
    status,
    activeColor,
    score,
    bestScore: Math.max(score, bestScore),
    startGame,
    quitGame,
    handlePadClick
  };
};
