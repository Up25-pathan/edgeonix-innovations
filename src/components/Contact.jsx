import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // --- WEB3FORMS CONFIGURATION ---
    // 1. Go to https://web3forms.com/
    // 2. Enter your email to get an Access Key
    // 3. Paste it below:
    const accessKey = "57ce5073-70ae-4175-8275-363a806b11f8"; 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          company: formData.company, // Sent as custom data
          message: formData.message,
          subject: `New Inquiry from ${formData.name} (EdgeNova)`, // Optional subject line
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log("SUCCESS!", result);
        setStatus('success');
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({ name: '', email: '', company: '', message: '' });
          setStatus('idle');
        }, 3000);
      } else {
        console.log("FAILED...", result);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.log("NETWORK ERROR...", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0f1115] border-t border-slate-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Initialize <span className="text-indigo-500">Protocol</span>
            </h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Ready to integrate physics-based intelligence into your workflow? 
              Our engineering team is ready to deploy a custom demo environment for your facility.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                  <Mail className="text-indigo-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">System Uplink</h3>
                  <p className="text-slate-500 font-mono text-sm">Edge.predict@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                  <Phone className="text-indigo-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Direct Line</h3>
                  <p className="text-slate-500 font-mono text-sm">+91 98346 45941</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                  <MapPin className="text-indigo-400 w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Global HQ</h3>
                  <p className="text-slate-500 font-mono text-sm">
                    IND <br/>
                    Pune, Maharashtra 411048, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Operative Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#0f1115] border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Email Frequency</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#0f1115] border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Organization / Entity</label>
                <input 
                  type="text" 
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-[#0f1115] border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Global Industries Inc."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Transmission Data</label>
                <textarea 
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#0f1115] border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Requesting access to EdgePredict Engine..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading' || status === 'success'}
                className={`w-full py-4 px-6 rounded font-bold flex items-center justify-center gap-2 transition-all ${
                  status === 'success' 
                    ? 'bg-green-500 text-white cursor-default' 
                    : status === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    TRANSMITTING...
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    TRANSMISSION SUCCESS
                  </>
                ) : status === 'error' ? (
                  <>
                    <AlertCircle className="w-5 h-5" />
                    ERROR - CHECK CONSOLE
                  </>
                ) : (
                  <>
                    INITIATE CONTACT <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;