import React from 'react';
import type { Color } from '../types';
import './SimonButton.css';

interface Props {
    color: Color;
    isActive: boolean;
    onClick: () => void;
    disabled: boolean;
}

export const SimonButton: React.FC<Props> = ({ color, isActive, onClick, disabled }) => {
    const style = {
        '--btn-color': `var(--${color})`,
        '--btn-color-light': `var(--${color}-light)`
    } as React.CSSProperties;

  return (
    <button
      className={`simon-button ${color} ${isActive ? 'active' : ''}`}
      style={style}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${color} button`}
    />
  );
};
