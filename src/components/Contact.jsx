import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [validationError, setValidationError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationError('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setValidationError('Please fill in all the details.');
      return;
    }

    try {
      setStatus('sending');

      // Simulate a premium API delivery (EmailJS fallback/mock)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Trigger Confetti Blast!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366F1', '#3B82F6', '#06B6D4'],
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            08 / Contact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Initiate a <span className="gradient-text font-black">Connection</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Social Links & Meta */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-card p-8 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-4 font-headings">
                Get in Touch
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
                Have an internship opportunity, an open pythonic developer role, or want to discuss ML model fine-tuning? Send a message and let's coordinate!
              </p>

              <div className="flex flex-col gap-5">
                {/* Email Info */}
                <a
                  href="mailto:tvakash021@gmail.com"
                  className="flex items-center gap-4 group/link text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="w-11 h-11 bg-zinc-900 border border-white/5 group-hover/link:border-indigo-500/30 rounded-xl flex items-center justify-center text-zinc-400 group-hover/link:text-indigo-400 transition-all">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">Email Address</p>
                    <p className="text-sm font-medium font-ui">tvakash021@gmail.com</p>
                  </div>
                </a>

                {/* LinkedIn Info */}
                <a
                  href="https://linkedin.com/in/akash-t-v"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group/link text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="w-11 h-11 bg-zinc-900 border border-white/5 group-hover/link:border-indigo-500/30 rounded-xl flex items-center justify-center text-zinc-400 group-hover/link:text-indigo-400 transition-all">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">LinkedIn Profile</p>
                    <p className="text-sm font-medium font-ui">linkedin.com/in/akash-t-v</p>
                  </div>
                </a>

                {/* GitHub Info */}
                <a
                  href="https://github.com/tvakash021-lang"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group/link text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="w-11 h-11 bg-zinc-900 border border-white/5 group-hover/link:border-indigo-500/30 rounded-xl flex items-center justify-center text-zinc-400 group-hover/link:text-indigo-400 transition-all">
                    <Github size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-mono">GitHub Repositories</p>
                    <p className="text-sm font-medium font-ui">github.com/tvakash021-lang</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            className="lg:col-span-7 glass-card spotlight-card p-8 border border-white/5"
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="text-indigo-400" size={18} />
              <h3 className="text-lg font-bold text-white font-headings">Send Message</h3>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-8 text-center flex flex-col items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 size={30} />
                </div>
                <h4 className="text-lg font-bold text-white font-headings">Message Dispatched!</h4>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
                  Thank you for reaching out, Akash will respond to your email as soon as possible.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 px-5 py-2.5 bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-xs font-semibold text-white rounded-xl transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                
                {/* Validation Banner */}
                {validationError && (
                  <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg">
                    <AlertCircle size={14} />
                    {validationError}
                  </div>
                )}

                {/* Name Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter name"
                    className="w-full bg-zinc-950 border border-white/5 hover:border-white/10 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@company.com"
                    className="w-full bg-zinc-950 border border-white/5 hover:border-white/10 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Write details of your role or query..."
                    className="w-full bg-zinc-950 border border-white/5 hover:border-white/10 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700/50 text-sm font-semibold text-white rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Securing connection...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
