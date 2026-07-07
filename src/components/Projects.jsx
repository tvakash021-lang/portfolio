import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Bot, AlertTriangle, ShieldCheck, Terminal, Cpu, MessageSquare } from 'lucide-react';

const projects = [
  {
    title: 'Student Assistance Chatbot using RAG',
    desc: 'An advanced Retrieval-Augmented Generation (RAG) chatbot designed to act as an academic assistant. It queries structured/unstructured knowledge vectors, maintains conversation state, and replies with rich citations.',
    tech: ['Python', 'RAG', 'LLM', 'MongoDB', 'FastAPI', 'HTML/CSS/JS'],
    features: ['Semantic Search', 'Vector Knowledge Retrieval', 'Short-term Conversational Memory', 'Fast API Latency'],
    github: 'https://github.com/tvakash021-lang/Student-Assistance-Chatbot-using-RAG',
    demo: null, // Disabled gracefully
    previewType: 'chat',
  },
  {
    title: 'Fake News Detector with Explainable AI',
    desc: 'An AI-powered system utilizing DistilBERT to classify fake news articles. Integrates Explainable AI (LIME) to highlight key word weights, giving transparency to predictions.',
    tech: ['FastAPI', 'PyTorch', 'Hugging Face', 'LIME', 'Streamlit'],
    features: ['DistilBERT Transformer Model', 'Explainable AI Feature Attribution', 'Probability Distribution', 'Real-time Predictions'],
    github: 'https://github.com/tvakash021-lang/Fake_news_detector',
    demo: null, // Disabled gracefully
    previewType: 'model-viz',
  },
  {
    title: 'NLP Student Assistant Chatbot',
    desc: 'A light-weight neural network model trained using NLTK and TensorFlow to categorize intent and resolve general query pathways for college databases.',
    tech: ['Python', 'TensorFlow', 'NLTK', 'MongoDB', 'HTML/CSS/JS'],
    features: ['Intent Classification', 'Neural Net Classifier', 'Fuzzy Match Tokenization', 'Low Latency Inference'],
    github: 'https://github.com/tvakash021-lang/Student-Assistance-Chatbot',
    demo: null,
    previewType: 'code',
  },
];

export default function Projects() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            03 / Projects
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Engineered <span className="gradient-text font-black">AI & ML Solutions</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {/* Project Cards List */}
        <div className="flex flex-col gap-12">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              className="glass-card spotlight-card p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-white/5 hover:border-indigo-500/20"
            >
              {/* Left Column: Details & Tech */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20 font-bold uppercase tracking-wider">
                      Project 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 font-headings">
                    {proj.title}
                  </h3>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                    {proj.desc}
                  </p>

                  {/* Feature Bullets */}
                  <div className="mb-6">
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-zinc-300 font-ui mb-3">Key Architecture Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {proj.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-zinc-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech & Buttons */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tech.map((tag) => (
                      <span key={tag} className="badge bg-zinc-900 border border-white/5 text-xs text-zinc-300 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-white/10 rounded-xl text-sm font-semibold text-white transition-all"
                    >
                      <Github size={16} />
                      Source Code
                    </a>

                    {proj.demo ? (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-semibold text-white transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        disabled
                        className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900/40 border border-white/5 rounded-xl text-sm font-semibold text-zinc-500 cursor-not-allowed"
                      >
                        <ExternalLink size={16} />
                        Demo Local
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Interactive UI Mockup */}
              <div className="lg:col-span-6 min-h-[300px] flex items-center justify-center bg-zinc-950/60 rounded-xl border border-white/5 p-4 overflow-hidden relative group/preview">
                {/* Spotlight background behind preview */}
                <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 to-transparent pointer-events-none" />

                {/* Preview 1: Chat interface */}
                {proj.previewType === 'chat' && (
                  <div className="w-full h-full flex flex-col justify-between max-w-sm mx-auto bg-zinc-900/90 rounded-xl border border-white/10 overflow-hidden font-sans text-xs shadow-2xl">
                    <div className="bg-zinc-950/80 px-4 py-3 border-b border-white/15 flex items-center gap-2">
                      <Bot size={14} className="text-indigo-400" />
                      <span className="font-semibold text-white">RAG Assistant Bot</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-auto" />
                    </div>
                    <div className="p-4 flex flex-col gap-3 h-52 overflow-y-auto">
                      <div className="self-end bg-indigo-600 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[85%]">
                        What does the curriculum specify for Neural Networks?
                      </div>
                      <div className="self-start bg-zinc-800 text-zinc-100 p-2.5 rounded-2xl rounded-tl-none max-w-[85%] flex flex-col gap-1.5">
                        <span>Based on Section 4.2 of the CS-Syllabus.pdf: Neural Networks cover Multi-Layer Perceptrons, Backpropagation, and SGD optimizers.</span>
                        <span className="text-[10px] text-zinc-400 font-mono mt-1 pt-1 border-t border-white/5">Source: syllabus_db (score: 0.94)</span>
                      </div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 border-t border-white/10 flex items-center gap-2">
                      <input type="text" disabled placeholder="Type message..." className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 w-full text-zinc-500" />
                      <button disabled className="p-1.5 bg-indigo-600 rounded-lg text-white"><MessageSquare size={12} /></button>
                    </div>
                  </div>
                )}

                {/* Preview 2: Explainable AI / Model viz */}
                {proj.previewType === 'model-viz' && (
                  <div className="w-full flex flex-col max-w-sm mx-auto bg-zinc-900/90 rounded-xl border border-white/10 overflow-hidden font-mono text-[10px] text-zinc-300 p-4 shadow-2xl gap-4">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-white flex items-center gap-1.5"><Cpu size={12} className="text-cyan-400" /> distilbert-base-uncased</span>
                      <span className="text-indigo-400">Epoch 4/5</span>
                    </div>
                    
                    {/* Training Log Bar */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-zinc-400">
                        <span>Train Loss: 0.104</span>
                        <span>Val Accuracy: 94.6%</span>
                      </div>
                      <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 w-[94.6%]" />
                      </div>
                    </div>

                    {/* LIME Attribution Preview */}
                    <div className="bg-zinc-950 p-3 rounded-lg border border-white/5 flex flex-col gap-2">
                      <span className="text-[9px] text-zinc-500 uppercase">Explainable AI feature weights:</span>
                      <div className="flex items-center gap-2">
                        <span className="w-12 text-zinc-400">"fraud"</span>
                        <div className="h-2.5 bg-rose-500/30 border border-rose-500 rounded-sm w-24 flex justify-end" />
                        <span className="text-rose-400 font-bold">+0.42</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-12 text-zinc-400">"official"</span>
                        <div className="h-2.5 bg-emerald-500/30 border border-emerald-500 rounded-sm w-12" />
                        <span className="text-emerald-400 font-bold">-0.19</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Preview 3: Code Editor Mockup */}
                {proj.previewType === 'code' && (
                  <div className="w-full h-full flex flex-col max-w-sm mx-auto bg-zinc-900/90 rounded-xl border border-white/10 overflow-hidden shadow-2xl font-mono text-[10px]">
                    <div className="bg-zinc-950/80 px-4 py-2 border-b border-white/10 flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="text-zinc-500 ml-4">chatbot.py</span>
                    </div>
                    <div className="p-4 flex-1 text-zinc-400 flex flex-col gap-1 leading-relaxed bg-zinc-950/50">
                      <div><span className="text-indigo-400 font-bold">import</span> nltk</div>
                      <div><span className="text-indigo-400 font-bold">from</span> tensorflow.keras <span className="text-indigo-400 font-bold">import</span> Sequential</div>
                      <div className="text-zinc-500"># Model Construction</div>
                      <div>model = Sequential([</div>
                      <div className="pl-4">Dense(<span className="text-cyan-400">128</span>, activation=<span className="text-emerald-400">'relu'</span>),</div>
                      <div className="pl-4">Dropout(<span className="text-cyan-400">0.5</span>),</div>
                      <div className="pl-4">Dense(len(classes), activation=<span className="text-emerald-400">'softmax'</span>)</div>
                      <div>])</div>
                      <div className="mt-2 text-zinc-500"># Compilation & Optimizations</div>
                      <div>model.compile(optimizer=<span className="text-emerald-400">'adam'</span>)</div>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
