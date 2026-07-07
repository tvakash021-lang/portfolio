import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageSquare, Cpu, BarChart3, ArrowUpRight } from 'lucide-react';

const serviceList = [
  {
    icon: <Brain className="text-indigo-400" size={24} />,
    title: 'Machine Learning Pipelines',
    desc: 'Designing and implementing end-to-end model training pipelines, dataset preprocessing structures, hyperparameter optimizations, and evaluations using PyTorch and Scikit-Learn.',
    tags: ['PyTorch', 'TensorFlow', 'XGBoost', 'Feature Engineering'],
  },
  {
    icon: <MessageSquare className="text-cyan-400" size={24} />,
    title: 'NLP & RAG Integration',
    desc: 'Constructing robust semantic retrieval pipelines (Retrieval-Augmented Generation), indexing data into high-dimensional vector models, and customizing LLM responses for domain-specific assistant bots.',
    tags: ['LlamaIndex', 'HuggingFace', 'SentenceTransformers', 'Prompt Tuning'],
  },
  {
    icon: <Cpu className="text-blue-400" size={24} />,
    title: 'High-Performance APIs',
    desc: 'Orchestrating scalable, async REST API infrastructures using FastAPI and Django to connect ML prediction logic with databases like MongoDB and relational SQL schemas.',
    tags: ['FastAPI', 'Django', 'MongoDB', 'REST Architecture'],
  },
  {
    icon: <BarChart3 className="text-emerald-400" size={24} />,
    title: 'Data Science & BI Insights',
    desc: 'Aggregating complex datasets, conducting exploratory data analysis (EDA), and configuring interactive business intelligence dashboards using Power BI and Matplotlib/Seaborn.',
    tags: ['Power BI', 'Seaborn', 'Exploratory Analysis', 'Pandas'],
  },
];

export default function Services() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            06 / Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            How I can <span className="gradient-text font-black">Help Your Team Build</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceList.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              className="glass-card spotlight-card p-8 border border-white/5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 bg-zinc-900 rounded-xl border border-white/5 flex items-center justify-center shadow-md">
                    {svc.icon}
                  </div>
                  <a
                    href="#contact"
                    aria-label="Request service"
                    className="w-10 h-10 rounded-full border border-white/5 bg-zinc-950 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-indigo-500/30 transition-all duration-300"
                  >
                    <ArrowUpRight size={16} className="text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 font-headings group-hover:text-indigo-300 transition-colors">
                  {svc.title}
                </h3>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
                  {svc.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {svc.tags.map((tag) => (
                  <span key={tag} className="badge bg-zinc-950 border border-white/10 text-xs font-mono text-zinc-400">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
