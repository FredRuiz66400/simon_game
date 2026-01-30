import React from 'react';
import type { Color } from '../types';
import { SimonButton } from './SimonButton';
import './GameBoard.css';

interface Props {
  activeColor: Color | null;
  onPadClick: (color: Color) => void;
  disabled: boolean;
  children?: React.ReactNode; // For the center circle controls
}

export const GameBoard: React.FC<Props> = ({ activeColor, onPadClick, disabled, children }) => {
  return (
    <div className="game-board">
      <SimonButton 
        color="green" 
        isActive={activeColor === 'green'} 
        onClick={() => onPadClick('green')} 
        disabled={disabled} 
      />
       <SimonButton 
        color="red" 
        isActive={activeColor === 'red'} 
        onClick={() => onPadClick('red')} 
        disabled={disabled} 
      />
       <SimonButton 
        color="yellow" 
        isActive={activeColor === 'yellow'} 
        onClick={() => onPadClick('yellow')} 
        disabled={disabled} 
      />
       <SimonButton 
        color="blue" 
        isActive={activeColor === 'blue'} 
        onClick={() => onPadClick('blue')} 
        disabled={disabled} 
      />
      
      <div className="center-circle">
        {children}
      </div>
    </div>
  );
};
