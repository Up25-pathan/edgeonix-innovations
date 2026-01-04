import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSpotlight from './components/ProductSpotlight';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Contact from './components/Contact'; 
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';

function App() {
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    content: null
  });

  // --- CONTENT DATABASE ---
  // You can paste your real text in these variables later
  const legalContent = {
    privacy: (
      <>
        <h3 className="text-white font-bold mb-2">1. Data Collection</h3>
        <p>EdgeNova Innovations collects minimal operational data required to perform physics simulations. We do not sell your proprietary CAD data.</p>
        <br/>
        <h3 className="text-white font-bold mb-2">2. Encryption</h3>
        <p>All schematics transmitted to the EdgePredict Engine are encrypted using AES-256 standards.</p>
      </>
    ),
    terms: (
      <>
        <p>By accessing the EdgePredict Platform, you agree to these Terms of Service. This is an enterprise-grade simulation tool intended for authorized engineering personnel only.</p>
      </>
    ),
    security: (
      <>
        <p>Our infrastructure is SOC2 Type II compliant. We utilize air-gapped simulation environments for sensitive defense contracts.</p>
      </>
    ),
    docs: (
      <>
        <p><strong>API Version: v2.4.0</strong></p>
        <p>To access full documentation, please request an API Key via the Contact form below. Documentation includes Python SDK examples and REST endpoints.</p>
      </>
    ),
    'case-studies': <p>Loading Case Studies database... [Restricted Access]</p>,
    whitepapers: <p>Loading Technical Whitepapers... [Restricted Access]</p>
  };

  // Titles map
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
      <Navbar />
      
      <main>
        <section id="hero">
          <Hero />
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
      </main>

      <Footer onOpenLegal={handleOpenLegal} />

      {/* GLOBAL MODAL */}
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