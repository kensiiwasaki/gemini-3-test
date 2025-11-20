import React, { useState } from 'react';
import { ShaderConfig } from '../types';
import { Sliders, Maximize2, Minimize2, Activity, Palette, Contrast, Droplets } from 'lucide-react';

interface UIOverlayProps {
  config: ShaderConfig;
  setConfig: React.Dispatch<React.SetStateAction<ShaderConfig>>;
}

export const UIOverlay: React.FC<UIOverlayProps> = ({ config, setConfig }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleChange = (key: keyof ShaderConfig, value: number | string) => {
    setConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="bg-black/40 backdrop-blur-md border border-white/10 text-white p-2 rounded-full mb-2 hover:bg-white/10 transition-colors"
        aria-label="Toggle Controls"
      >
        {isCollapsed ? <Sliders size={20} /> : <Minimize2 size={20} />}
      </button>

      {!isCollapsed && (
        <div className="bg-black/70 backdrop-blur-xl border border-white/5 p-6 rounded-sm shadow-2xl w-80 text-white space-y-6 transition-all animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2">
               <Droplets className="text-white/70" size={16} />
               <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-white/90">Liquid Params</h2>
            </div>
          </div>

          {/* Motion Controls */}
          <div className="space-y-5">
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span className="text-gray-400">Flow Speed</span>
                <span className="font-mono text-white/70">{config.speed.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="2.0"
                step="0.01"
                value={config.speed}
                onChange={(e) => handleChange('speed', parseFloat(e.target.value))}
                className="w-full h-px bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span className="text-gray-400">Wave Height</span>
                <span className="font-mono text-white/70">{config.distortion.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5.0"
                step="0.1"
                value={config.distortion}
                onChange={(e) => handleChange('distortion', parseFloat(e.target.value))}
                className="w-full h-px bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span className="text-gray-400">Surface Scale</span>
                <span className="font-mono text-white/70">{config.zoom.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10.0"
                step="0.1"
                value={config.zoom}
                onChange={(e) => handleChange('zoom', parseFloat(e.target.value))}
                className="w-full h-px bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          {/* Look Controls */}
          <div className="space-y-5 pt-4 border-t border-white/5">
             <div className="flex items-center space-x-2">
                <Contrast className="text-white/70" size={16} />
                <h3 className="text-xs font-medium text-white/90 uppercase tracking-[0.2em]">Reflection</h3>
             </div>
             
             <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span className="text-gray-400">Sharpness</span>
                <span className="font-mono text-white/70">{config.contrast?.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.1"
                value={config.contrast}
                onChange={(e) => handleChange('contrast', parseFloat(e.target.value))}
                className="w-full h-px bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

             <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-wider">
                <span className="text-gray-400">Reflection Intensity</span>
                <span className="font-mono text-white/70">{config.brightness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="3.0"
                step="0.05"
                value={config.brightness}
                onChange={(e) => handleChange('brightness', parseFloat(e.target.value))}
                className="w-full h-px bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
               <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 block">Deep Color</label>
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded">
                    <input
                        type="color"
                        value={config.colorA}
                        onChange={(e) => handleChange('colorA', e.target.value)}
                        className="w-6 h-6 rounded overflow-hidden border-0 p-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-[10px] font-mono text-gray-400">{config.colorA}</span>
                </div>
               </div>
               <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 block">Highlight</label>
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded">
                    <input
                        type="color"
                        value={config.colorB}
                        onChange={(e) => handleChange('colorB', e.target.value)}
                        className="w-6 h-6 rounded overflow-hidden border-0 p-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-[10px] font-mono text-gray-400">{config.colorB}</span>
                </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};