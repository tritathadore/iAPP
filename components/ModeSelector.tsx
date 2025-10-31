
import React from 'react';
import { AppMode } from '../types';

interface ModeSelectorProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

const modes = [
  { id: AppMode.QuickChat, label: 'Quick Chat' },
  { id: AppMode.DeepThought, label: 'Deep Thought' },
  { id: AppMode.ImageEdit, label: 'Image Edit' },
];

const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="flex space-x-2 p-1 glass-pane rounded-lg">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
          className={`font-orbitron text-sm md:text-base px-3 py-2 rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75
            ${
              currentMode === mode.id
                ? 'bg-sky-500 text-slate-900 font-bold shadow-lg'
                : 'bg-transparent text-sky-300 hover:bg-sky-500/20'
            }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;
