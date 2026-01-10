import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    // Always go to home first if on download page
    if (onNavigate) onNavigate('home');
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const navLinks = [
    { name: 'Product', id: 'product' },
    { name: 'Solutions', id: 'features' },
    { name: 'Company', id: 'social-proof' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f1115]/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => {
                if(onNavigate) onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="transition-transform duration-300 group-hover:scale-110">
              <Logo className="w-10 h-10" />
            </div>
            <span className="font-bold text-xl tracking-wider text-white">
              EDGEONIX <span className="text-slate-400 font-light">INNOVATIONS</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((item) => (
                <button 
                  key={item.name} 
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-slate-300 hover:text-white hover:text-indigo-400 transition-colors uppercase tracking-widest font-mono bg-transparent border-none cursor-pointer"
                >
                  {item.name}
                </button>
              ))}
              
              {/* RESTORED CONTACT BUTTON */}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-white/5 border border-white/10 hover:border-indigo-500 text-white px-4 py-2 rounded text-sm font-mono transition-all"
              >
                CONTACT_
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-indigo-400 p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0f1115] border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded uppercase tracking-widest"
              >
                {item.name}
              </button>
            ))}
             <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-indigo-400 hover:text-white hover:bg-white/5 rounded uppercase tracking-widest"
              >
                Contact Us
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;