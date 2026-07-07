import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Medal, ExternalLink } from 'lucide-react';

const credentials = [
  {
    type: 'Certification',
    title: 'Advanced Data Science Training',
    issuer: 'PySpiders',
    date: '2025',
    desc: 'Intensive certification covering pythonic scripting, statistical inference, supervised/unsupervised machine learning models, and automated predictions pipelines.',
    id: 'Credential ID: PY-DS-2025-081',
    icon: <ShieldCheck className="text-cyan-400" size={20} />,
  },
  {
    type: 'Academic Degree',
    title: 'Bachelor of Engineering in CSE',
    issuer: 'Anna University / Affiliated Institution',
    date: '2021 - 2025',
    desc: 'Rigorous coursework in object-oriented structures, database system designs, operational theory, artificial intelligence paradigms, and natural language analytics.',
    id: 'Degree status: First Class, Verified',
    icon: <Medal className="text-indigo-400" size={20} />,
  },
  {
    type: 'Development Milestone',
    title: 'RAG & Explainable AI Systems',
    issuer: 'Open-Source & GitHub Community',
    date: '2026',
    desc: 'Architected and validated real-time transformer news detection interfaces utilizing DistilBERT models and explainable attributions (LIME attribution coefficients).',
    id: 'Repository: tvakash021-lang',
    icon: <Award className="text-blue-400" size={20} />,
  },
];

export default function Achievements() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            07 / Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Certifications & <span className="gradient-text font-black">Milestones Achieved</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, idx) => (
            <motion.div
              key={cred.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              className="glass-card spotlight-card p-6 border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">
                    {cred.type}
                  </span>
                  <div className="p-2 bg-zinc-900 border border-white/5 rounded-lg">
                    {cred.icon}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 font-headings">
                  {cred.title}
                </h3>
                
                <div className="flex items-center gap-1 text-xs text-indigo-400 font-ui font-medium mb-4">
                  <span>{cred.issuer}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">{cred.date}</span>
                </div>

                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {cred.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={10} className="text-emerald-500" />
                  {cred.id}
                </span>
                <a
                  href="https://github.com/tvakash021-lang"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Verify credential"
                  className="text-zinc-500 hover:text-indigo-400 transition-colors"
                >
                  <ExternalLink size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
