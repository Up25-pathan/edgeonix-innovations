import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSpotlight from './components/ProductSpotlight';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Contact from './components/Contact'; 
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import DownloadPage from './components/DownloadPage'; 

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    content: null
  });

  // --- CONTENT DATABASE (Kept same as before) ---
  const legalContent = {
    privacy: <><h3 className="text-white font-bold mb-2">1. Data Collection</h3><p>EdgeNova Innovations collects minimal operational data...</p></>,
    terms: <><p>By accessing the EdgePredict Platform...</p></>,
    security: <><p>Our infrastructure is SOC2 Type II compliant...</p></>,
    docs: <><p><strong>API Version: v2.4.0</strong></p><p>Full documentation available in the Studio Help menu.</p></>,
    'case-studies': <p>Loading Case Studies database... [Restricted Access]</p>,
    whitepapers: <p>Loading Technical Whitepapers... [Restricted Access]</p>
  };

  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    security: 'Security Protocols',
    docs: 'System Documentation',
    'case-studies': 'Case Studies',
    whitepapers: 'Technical Whitepapers'
  };

  const handleOpenLegal = (type) => {
    setModalConfig({
      isOpen: true,
      title: titles[type] || 'Information',
      content: legalContent[type]
    });
  };

  return (
    <div className="bg-[#0f1115] min-h-screen text-slate-300 selection:bg-indigo-500/30 font-sans">
      
      {/* Navbar: We pass onNavigate only if needed for Logo click to go home */}
      <Navbar onNavigate={setCurrentPage} />
      
      <main>
        {currentPage === 'home' ? (
          <>
            {/* Pass onNavigate to Hero so the button works */}
            <section id="hero">
              <Hero onNavigate={setCurrentPage} /> 
            </section>

            <section id="product">
              <ProductSpotlight />
            </section>
            
            <section id="features">
              <Features />
            </section>
            
            <section id="social-proof">
              <SocialProof />
            </section>

            <Contact />
          </>
        ) : (
          /* Render Download Page */
          <DownloadPage onBack={() => setCurrentPage('home')} />
        )}
      </main>

      {/* Pass onNavigate to Footer so the link works */}
      <Footer 
        onOpenLegal={handleOpenLegal} 
        onNavigate={setCurrentPage} 
      />

      <LegalModal 
        isOpen={modalConfig.isOpen} 
        title={modalConfig.title}
        content={modalConfig.content}
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

export default App;