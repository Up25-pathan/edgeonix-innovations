import React from 'react';
import Logo from './Logo.jsx';

const Footer = ({ onOpenLegal }) => {
  
  // Helper to scroll to the product section
  const scrollToProduct = (e) => {
    e.preventDefault();
    const element = document.getElementById('product');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0f1115] pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center gap-3 mb-4">
                <Logo className="w-8 h-8 opacity-90" />
                <span className="font-bold text-lg text-white">EDGEONIX</span>
              </div>
              <p className="text-slate-500 text-sm">
                Advanced physics simulation for the next generation of manufacturing.
              </p>
          </div>
          
          {/* Product Column - CLEANED UP */}
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={scrollToProduct} className="hover:text-indigo-400 text-left transition-colors">
                  EdgePredict Engine
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Column - FUNCTIONAL */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => onOpenLegal('docs')} className="hover:text-indigo-400 text-left transition-colors">Documentation</button></li>
              <li><button onClick={() => onOpenLegal('case-studies')} className="hover:text-indigo-400 text-left transition-colors">Case Studies</button></li>
              <li><button onClick={() => onOpenLegal('whitepapers')} className="hover:text-indigo-400 text-left transition-colors">Whitepapers</button></li>
            </ul>
          </div>

          {/* Legal Column - FUNCTIONAL */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><button onClick={() => onOpenLegal('privacy')} className="hover:text-indigo-400 text-left transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onOpenLegal('terms')} className="hover:text-indigo-400 text-left transition-colors">Terms of Service</button></li>
              <li><button onClick={() => onOpenLegal('security')} className="hover:text-indigo-400 text-left transition-colors">Security</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-slate-600">
          <p>© 2025 EdgeNova Innovations. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <span>SYSTEM: OPERATIONAL</span>
             <span className="text-green-500">●</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;