
import React, { useState, useCallback } from 'react';
import { AppMode } from './types';
import AndroidAvatar from './components/AndroidAvatar';
import ModeSelector from './components/ModeSelector';
import ChatInterface from './components/ChatInterface';
import ImageEditor from './components/ImageEditor';
import { generateQuickResponse, generateDeepThoughtResponse } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.QuickChat);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const handleModeChange = useCallback((newMode: AppMode) => {
    setMode(newMode);
    setIsThinking(newMode === AppMode.DeepThought);
  }, []);

  const renderContent = () => {
    switch (mode) {
      case AppMode.QuickChat:
        return (
          <ChatInterface
            key={AppMode.QuickChat}
            title="Low-Latency Comms"
            description="Engage in real-time, fluid conversation."
            apiCall={generateQuickResponse}
            setLoading={setIsLoading}
            placeholder="Ask me anything..."
          />
        );
      case AppMode.DeepThought:
        return (
          <ChatInterface
            key={AppMode.DeepThought}
            title="Deep Thought Core"
            description="Processing complex queries with maximum thinking budget."
            apiCall={generateDeepThoughtResponse}
            setLoading={setIsLoading}
            placeholder="Submit a complex problem..."
          />
        );
      case AppMode.ImageEdit:
        return <ImageEditor setLoading={setIsLoading} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#010409] min-h-screen text-slate-200 flex flex-col items-center p-4 selection:bg-sky-400 selection:text-slate-900">
      <header className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between p-4 mb-4 border-b border-sky-400/20">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h1 className="font-orbitron text-3xl lg:text-4xl text-sky-300 neon-text">
            ANDROMEDA
          </h1>
          <p className="text-slate-400 text-sm">Your Personal Gemini Hybrid Assistant</p>
        </div>
        <ModeSelector currentMode={mode} onModeChange={handleModeChange} />
      </header>

      <main className="w-full max-w-7xl flex-1 flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/3 flex flex-col items-center">
            <AndroidAvatar isLoading={isLoading} isThinking={isThinking} />
        </aside>
        <section className="lg:w-2/3 flex-1 flex flex-col">
          <div className="glass-pane w-full h-full rounded-lg p-6 flex flex-col">
            {renderContent()}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
