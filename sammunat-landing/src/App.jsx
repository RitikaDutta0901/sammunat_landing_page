import React, { useState } from 'react';

const App = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* 1. Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white border-b sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tight text-blue-900">
          SAMMUNAT <span className="text-blue-500 font-light">LLC</span>
        </div>
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <a href="#services" className="hover:text-blue-600 transition">Services</a>
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <header className="bg-slate-50 py-24 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
          Scale Your Business with <br />
          <span className="text-blue-500 text-5xl md:text-7xl">Data-Driven Marketing</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Sammunat LLC helps multinational brands dominate their market through 
          specialized Email Marketing, Social Media Strategy, and IT solutions.
        </p>
        <button className="bg-blue-500 text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-blue-600 transition transform hover:scale-105">
          Work With Us
        </button>
      </header>

      {/* 3. Expertise Section */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-left md:ml-10">Our Expertise</h2>
        <div className="grid md:grid-cols-3 gap-8 px-4">
          {/* Card 1 */}
          <div className="bg-blue-50 p-10 rounded-2xl border border-blue-100 hover:shadow-md transition">
            <h3 className="text-xl font-bold mb-4 text-slate-800">Email Marketing</h3>
            <p className="text-slate-600 leading-relaxed">
              Strategic cold outreach and lifecycle campaigns that convert prospects into loyal customers.
            </p>
          </div>
          {/* Card 2 */}
          <div className="bg-blue-50 p-10 rounded-2xl border border-blue-100 hover:shadow-md transition">
            <h3 className="text-xl font-bold mb-4 text-slate-800">Digital Strategy</h3>
            <p className="text-slate-600 leading-relaxed">
              Comprehensive roadmaps to increase your brand's digital footprint and market share.
            </p>
          </div>
          {/* Card 3 */}
          <div className="bg-white p-10 rounded-2xl border border-slate-200 hover:shadow-md transition">
            <h3 className="text-xl font-bold mb-4 text-slate-800">Lead Generation</h3>
            <p className="text-slate-600 leading-relaxed">
              High-quality B2B leads using advanced market research and targeting techniques.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Contact Form Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-8">Get in Touch</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full border-b border-slate-300 py-2 focus:border-blue-500 outline-none"
                required
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full border-b border-slate-300 py-2 focus:border-blue-500 outline-none"
                required
              />
            </div>
            <textarea 
              placeholder="Message" 
              rows="3" 
              className="w-full border-b border-slate-300 py-2 focus:border-blue-500 outline-none"
              required
            ></textarea>
            <div className="flex justify-center">
              <button className="bg-blue-500 text-white px-12 py-3 rounded-full font-bold hover:bg-blue-600 transition">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="bg-slate-800 text-slate-400 py-10 text-center text-sm">
        <p>© 2025 Sammunat LLC. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;