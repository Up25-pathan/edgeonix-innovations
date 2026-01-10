import React from 'react';
import { ChevronRight } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

// Add onNavigate prop
const Hero = ({ onNavigate }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0f1115] overflow-hidden">
      <ParticleBackground />
      
      <div className="absolute inset-0 bg-noise opacity-10"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          SYSTEM STATUS: ONLINE // V.2.4.0
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6 max-w-4xl">
          Engineering Reality <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-600">
            Before It Happens.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-400 font-light leading-relaxed mb-10">
          We build physics-based intelligence for the manufacturing world. 
          <br className="hidden md:block"/> 
          Validating designs, predicting failure, and optimizing performance—digitally.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          {/* UPDATED: Navigate to Download Page */}
          <button 
            onClick={() => onNavigate('download')}
            className="group relative px-8 py-4 bg-indigo-600 text-white font-bold rounded overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.5)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative flex items-center justify-center gap-2">
              Discover EdgePredict <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
            </span>
          </button>
          
          <button className="px-8 py-4 bg-transparent border border-slate-700 text-slate-300 font-medium rounded hover:bg-white/5 hover:text-white hover:border-white/30 transition-all font-mono">
            // Read Documentation
          </button>
        </div>
        
        {/* Footer decorations... */}
        <div className="absolute bottom-10 left-10 hidden lg:block text-slate-600 font-mono text-xs">
          COORD: 45.923, -12.002<br/>
          RENDER: WEBGL2
        </div>
        <div className="absolute bottom-10 right-10 hidden lg:block text-slate-600 font-mono text-xs text-right">
          LATENCY: 12ms<br/>
          SERVER: US-EAST-1
        </div>
      </div>
    </div>
  );
};

export default Hero;