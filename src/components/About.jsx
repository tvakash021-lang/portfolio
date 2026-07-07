import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Database, Award, BookOpen, Lightbulb, GitBranch } from 'lucide-react';

const highlights = [
  {
    icon: <Brain className="text-indigo-400" size={24} />,
    title: 'AI & Generative Models',
    desc: 'Passionate about Generative AI, RAG architectures, and fine-tuning Transformer networks.',
  },
  {
    icon: <Lightbulb className="text-cyan-400" size={24} />,
    title: 'Problem Solver & Learner',
    desc: 'Rapidly adapt to new frameworks. Strong foundations in computer science theory and practical implementation.',
  },
  {
    icon: <Database className="text-blue-400" size={24} />,
    title: 'Backend & Data Pipelines',
    desc: 'Experienced in developing scalable APIs using FastAPI and querying MongoDB & SQL databases.',
  },
];

export default function About() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            01 / About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Engineering the <span className="gradient-text font-black">Future of Intelligence</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            onMouseMove={handleMouseMove}
            className="lg:col-span-7 glass-card spotlight-card p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="text-indigo-400" size={20} />
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest font-ui">Graduation & Passion</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-headings">
                Computer Science Graduate
              </h3>
              <p className="text-zinc-400 text-base leading-relaxed mb-6">
                I am a passionate Computer Science graduate focused on artificial intelligence, machine learning, and scalable backend ecosystems. I build software at the intersection of mathematical theory and robust systems engineering.
              </p>
              <p className="text-zinc-400 text-base leading-relaxed mb-6">
                My interest lies in natural language processing (NLP), semantic search engines (RAG), and data analytics. I am dedicated to constructing products that make cognitive automation accessible and lightning fast.
              </p>
            </div>
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 mt-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-headings gradient-text">2025</p>
                <p className="text-xs text-zinc-500 font-ui uppercase mt-1">CS Graduate</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-headings gradient-text">3+</p>
                <p className="text-xs text-zinc-500 font-ui uppercase mt-1">AI Projects</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold font-headings gradient-text">100%</p>
                <p className="text-xs text-zinc-500 font-ui uppercase mt-1">Focus on AI/ML</p>
              </div>
            </div>
          </motion.div>

          {/* highlights / Grid */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseMove={handleMouseMove}
                className="glass-card spotlight-card p-6 md:p-8 flex gap-4 items-start"
              >
                <div className="p-3 bg-zinc-900 rounded-xl border border-white/5 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 font-headings">{item.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
