
import React from 'react';

interface AndroidAvatarProps {
  isLoading: boolean;
  isThinking: boolean;
}

const AndroidAvatar: React.FC<AndroidAvatarProps> = ({ isLoading, isThinking }) => {
  const avatarImageUrl = 'https://picsum.photos/seed/android-girl/512/512';

  const statusText = isLoading ? (isThinking ? 'THINKING...' : 'PROCESSING...') : 'AWAITING INPUT';
  const statusColor = isLoading ? (isThinking ? 'text-purple-400' : 'text-yellow-400') : 'text-sky-400';

  return (
    <div className="relative w-full max-w-sm flex flex-col items-center p-4">
      <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-sky-400/50 transition-all duration-500 ${isLoading ? 'neon-glow animate-pulse' : ''}`}>
        <img
          src={avatarImageUrl}
          alt="Andromeda Avatar"
          className={`w-full h-full object-cover transition-all duration-500 ${isLoading ? 'scale-105' : ''}`}
          style={{
            filter: `
              saturate(0.5) 
              contrast(1.2) 
              hue-rotate(190deg) 
              brightness(${isLoading ? '1.2' : '1.0'})
            `,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-cyan-900/30 mix-blend-color-dodge"></div>
      </div>
      <div className="mt-6 text-center w-full glass-pane p-4 rounded-lg">
        <p className="font-orbitron text-lg tracking-widest neon-text text-sky-300">SYSTEM STATUS</p>
        <p className={`font-mono text-xl transition-colors duration-300 ${statusColor}`}>{statusText}</p>
      </div>
    </div>
  );
};

export default AndroidAvatar;
