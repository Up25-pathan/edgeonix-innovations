import React from 'react';
import { X, Shield, FileText, Lock } from 'lucide-react';

const LegalModal = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-[#0f1115] border border-slate-700 w-full max-w-2xl max-h-[80vh] rounded-xl shadow-2xl flex flex-col animate-fade-in-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-[#151921] rounded-t-xl">
          <div className="flex items-center gap-3">
             <div className="text-indigo-500">
                {title.includes('Privacy') ? <Lock className="w-5 h-5"/> : 
                 title.includes('Security') ? <Shield className="w-5 h-5"/> : 
                 <FileText className="w-5 h-5"/>}
             </div>
             <h2 className="text-xl font-bold text-white tracking-wide uppercase font-mono">{title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-8 overflow-y-auto text-slate-300 space-y-4 leading-relaxed font-light custom-scrollbar">
           {content ? content : (
             <div className="flex flex-col items-center justify-center py-12 text-slate-500">
               <div className="w-16 h-16 border-2 border-dashed border-slate-700 rounded-full flex items-center justify-center mb-4">
                 <span className="font-mono text-xs">NO_DATA</span>
               </div>
               <p>Document content pending upload...</p>
             </div>
           )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#151921] rounded-b-xl flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded transition-colors text-sm"
          >
            ACKNOWLEDGE
          </button>
        </div>

      </div>
    </div>
  );
};

export default LegalModal;