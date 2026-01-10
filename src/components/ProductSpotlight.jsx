import React from 'react';
import { ArrowRight } from 'lucide-react';
import SimulationPreview from './SimulationPreview.jsx'; // Explicit extension

const ProductSpotlight = () => {
  return (
    <section className="py-24 bg-[#0f1115] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-2">
              <h3 className="text-orange-500 font-mono text-sm tracking-widest uppercase">Flagship Platform</h3>
              <h2 className="text-4xl font-bold text-white">EdgePredict </h2>
            </div>
            
            <p className="text-slate-400 text-lg leading-relaxed">
              Don't guess. Validate. Our hybrid engine combines traditional Finite Element Analysis (FEA) with SPH Particle Physics to simulate tool wear, heat dissipation, and structural loads in real-time.
            </p>

            <ul className="space-y-4 font-mono text-sm text-slate-300">
              {[
                { label: 'HYBRID SOLVER', val: 'FEA + SPH INTEGRATION' },
                { label: 'ACCURACY', val: '99.8% VS PHYSICAL LAB' },
                { label: 'SPEED', val: 'REAL-TIME SIMULATION' },
                { label: 'OUTPUT', val: 'THERMAL & STRESS MAPS' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">{item.label}</span>
                  <span className="text-indigo-400">{item.val}</span>
                </li>
              ))}
            </ul>

            <button className="flex items-center text-white border-b border-orange-500 pb-1 hover:text-orange-500 transition-colors">
              View Technical Whitepaper <ArrowRight className="ml-2 w-4 h-4"/>
            </button>
          </div>

          {/* Right Visual - NOW USING LIVE SIMULATION */}
          <div className="relative group">
            {/* Glow Effect behind the box */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-orange-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            
            <div className="relative aspect-square md:aspect-video bg-[#1a1d24] rounded-lg border border-slate-800 overflow-hidden shadow-2xl">
              
              {/* THE SIMULATION COMPONENT */}
              <SimulationPreview />

              {/* UI Overlays */}
              <div className="absolute top-4 left-4 font-mono text-[10px] text-orange-500 flex gap-2 z-10">
                <span className="animate-pulse">● LIVE_SIMULATION</span>
                <span className="text-slate-500">CAM_01</span>
              </div>
              
              {/* Grid Overlay for texture */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductSpotlight;