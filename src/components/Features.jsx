import React from 'react';
import { Atom, FlaskConical, BrainCircuit } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Atom className="w-8 h-8 text-indigo-400" />,
      title: "The Physics Core",
      desc: "Our C++ Engine calculates 300,000+ SPH particles in real-time to model chip formation and fluid dynamics accurately.",
      stat: "300K+ PARTICLES"
    },
    {
      icon: <FlaskConical className="w-8 h-8 text-indigo-400" />,
      title: "The Digital Lab",
      desc: "Replace expensive physical destructive testing with accurate virtual environments. Fail cheaply in bits, not atoms.",
      stat: "90% COST REDUCTION"
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-indigo-400" />,
      title: "The Intelligence",
      desc: "Deep learning models predict tool life, surface finish quality, and catastrophic failure points before you cut metal.",
      stat: "PREDICTIVE AI"
    }
  ];

  return (
    <section className="py-24 bg-[#0f1115] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Industry Leaders Choose EdgeNova</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Bridging the gap between theoretical CAD and physical machining.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group relative p-8 bg-white/5 border border-white/5 hover:border-indigo-500/50 rounded-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden backdrop-blur-sm">
              {/* Hover Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-70"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#1a1d24] rounded-lg border border-slate-700 flex items-center justify-center mb-6 group-hover:border-indigo-500/50 transition-colors shadow-lg">
                  {f.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-8">{f.desc}</p>
                
                <div className="border-t border-white/5 pt-4">
                  <span className="font-mono text-xs text-indigo-400 tracking-wider bg-indigo-500/10 px-2 py-1 rounded">
                    {f.stat}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;