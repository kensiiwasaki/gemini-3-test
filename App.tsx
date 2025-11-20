import React, { useState } from 'react';
import { EffectScene } from './components/EffectScene';
import { UIOverlay } from './components/UIOverlay';
import { INITIAL_CONFIG } from './constants';
import { ShaderConfig } from './types';

const App: React.FC = () => {
  const [config, setConfig] = useState<ShaderConfig>(INITIAL_CONFIG);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans selection:bg-white selection:text-black">
      {/* Background Shader Layer */}
      <EffectScene config={config} />

      {/* Content Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0 flex flex-col items-center justify-center p-8">
        <div className="text-center mix-blend-difference text-white">
          <h1 className="text-5xl md:text-8xl font-light tracking-[0.2em] uppercase">
            Obsidian
          </h1>
          <div className="h-px w-24 bg-white mx-auto my-6 opacity-50"></div>
          <p className="text-xs md:text-sm uppercase tracking-[0.5em] font-medium opacity-80">
            Liquid Reflection Surface
          </p>
        </div>
      </div>

      {/* Controls UI */}
      <UIOverlay config={config} setConfig={setConfig} />
      
      {/* Footer Credit */}
      <div className="absolute bottom-6 left-8 z-10 mix-blend-difference">
        <p className="text-[10px] text-white/60 font-mono uppercase tracking-widest">
            WebGL Physics Simulation
        </p>
      </div>
    </div>
  );
};

export default App;