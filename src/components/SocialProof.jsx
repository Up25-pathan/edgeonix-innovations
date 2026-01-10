import React from 'react';
import { Lock } from 'lucide-react';

const SocialProof = () => {
  return (
    <section className="py-24 bg-[#0a0c10] border-y border-slate-900 relative overflow-hidden">
      {/* Background Texture for interest even when empty */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Minimal Header */}
        <h2 className="text-xl md:text-2xl font-bold text-slate-500 mb-8 uppercase tracking-widest">
          Industry Deployments
        </h2>

        {/* "Empty State" that looks intentional/cool */}
        <div className="max-w-2xl mx-auto bg-[#0f1115]/50 border border-slate-800/50 rounded-lg p-12 flex flex-col items-center justify-center backdrop-blur-sm">
          <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-5 h-5 text-slate-500" />
          </div>
          <p className="font-mono text-sm text-slate-500">
            CLIENT LIST CLASSIFIED
          </p>
          <p className="text-slate-600 text-xs mt-2 max-w-sm">
            EdgeNova is currently deployed in restricted R&D environments. 
            Public case studies will be declassified in Q4 2025.
          </p>
        </div>

      </div>
    </section>
  );
};

export default SocialProof;