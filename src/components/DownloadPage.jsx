import React from 'react';
import { Download, Monitor, Server, Cpu, HardDrive, Zap, Check, ArrowLeft } from 'lucide-react';

const DownloadPage = ({ onBack }) => {
  return (
    <div className="pt-24 min-h-screen bg-[#0f1115] text-slate-300 font-sans relative overflow-hidden animate-fade-in-up">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-20">
        
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors mb-8 font-mono text-sm group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          // RETURN_TO_BASE
        </button>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Install <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-600">EdgePredict Studio</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            The complete simulation environment. Includes the <strong>Visual Workbench UI</strong>, <strong>Material Library</strong>, and the <strong>Core Physics Engine</strong>.
          </p>
        </div>

        {/* Main Software Card */}
        <div className="bg-[#13161c] border border-white/10 rounded-2xl p-8 mb-16 shadow-2xl relative overflow-hidden group">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full group-hover:bg-indigo-500/20 transition-all"></div>

            <div className="flex flex-col md:flex-row gap-12 relative z-10">
                {/* Left: Product Info */}
                <div className="flex-1 space-y-8">
                    <div>
                        <div className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded text-xs font-bold tracking-wider mb-4 border border-indigo-500/30">
                            LATEST STABLE BUILD: v3.0.4
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">EdgePredict Studio</h2>
                        <p className="text-slate-400">Full desktop application for Windows & Linux. Includes real-time rendering and CAD import support.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-3 bg-white text-black hover:bg-slate-200 font-bold py-4 px-6 rounded transition-all transform hover:scale-[1.02]">
                            <Monitor className="w-5 h-5" />
                            <span>Download for Windows</span>
                            <span className="text-xs font-normal text-slate-500 ml-1">(.msi)</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 text-white font-bold py-4 px-6 rounded transition-all">
                            <Server className="w-5 h-5" />
                            <span>Download for Linux</span>
                            <span className="text-xs font-normal text-slate-400 ml-1">(.AppImage)</span>
                        </button>
                    </div>
                    
                    <div className="text-xs text-slate-500 font-mono">
                        By downloading, you agree to the EULA. SHA-256 Checksums available in documentation.
                    </div>
                </div>

                {/* Right: Features List */}
                <div className="flex-1 bg-black/20 rounded-xl p-6 border border-white/5">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        Included Modules
                    </h3>
                    <ul className="space-y-3">
                        {[
                            'Geometric Analyzer (STEP/IGES Import)',
                            'Particle System Visualization (OpenGL/Vulkan)',
                            'Navier-Stokes Fluid Solver (CFD)',
                            'Rotational FEA & Thermal Analysis',
                            'Automated Reporting Module'
                        ].map((feature, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                                <Check className="w-4 h-4 text-indigo-500 mt-0.5" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        {/* System Requirements */}
        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">System Requirements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* CPU */}
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                    <Cpu className="w-8 h-8 text-indigo-400" />
                    <div>
                        <h4 className="font-bold text-white">Processor</h4>
                        <p className="text-xs text-slate-400">Multi-thread Optimized</p>
                    </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between"><span>Minimum:</span> <span className="text-slate-500">8 Cores (3.0 GHz)</span></li>
                    <li className="flex justify-between font-bold text-indigo-200"><span>Recommended:</span> <span>16+ Cores (AVX2 Support)</span></li>
                </ul>
            </div>

            {/* GPU */}
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                    <Monitor className="w-8 h-8 text-indigo-400" />
                    <div>
                        <h4 className="font-bold text-white">Graphics</h4>
                        <p className="text-xs text-slate-400">Hybrid Rendering</p>
                    </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between"><span>Minimum:</span> <span className="text-slate-500">NVIDIA GTX 1080 / 8GB</span></li>
                    <li className="flex justify-between font-bold text-indigo-200"><span>Recommended:</span> <span>RTX 40 Series / 12GB+</span></li>
                </ul>
            </div>

            {/* Storage/RAM */}
            <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                    <HardDrive className="w-8 h-8 text-indigo-400" />
                    <div>
                        <h4 className="font-bold text-white">Memory & Storage</h4>
                        <p className="text-xs text-slate-400">High Bandwidth</p>
                    </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between"><span>RAM:</span> <span className="text-slate-500">32GB DDR4</span></li>
                    <li className="flex justify-between font-bold text-indigo-200"><span>Storage:</span> <span>50GB SSD Space</span></li>
                </ul>
            </div>
        </div>

      </div>
    </div>
  );
};

export default DownloadPage;