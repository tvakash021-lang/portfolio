import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Rocket, Briefcase, Calendar } from 'lucide-react';

const timelineEvents = [
  {
    title: 'BE in Computer Science & Engineering',
    subtitle: 'Undergraduate Degree',
    date: '2021 - 2025',
    desc: 'Structured academic foundations in data structures, design & analysis of algorithms, database architectures, and core software engineering concepts. Graduated with a deep passion for artificial intelligence.',
    icon: <GraduationCap className="text-indigo-400" size={20} />,
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    title: 'Data Science Training @ PySpiders',
    subtitle: 'Advanced Training Certification',
    date: 'Post-Degree Focus',
    desc: 'Immersive curriculum focused on pythonic programming, data manipulation (Pandas, NumPy), statistical analytics, supervised/unsupervised machine learning, and predictive models.',
    icon: <Code className="text-cyan-400" size={20} />,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    title: 'AI & NLP Project Development',
    subtitle: 'Core Portfolio Construction',
    date: 'Ongoing Research',
    desc: 'Built retrieval-augmented architectures (RAG), indexed databases for semantic vectors, and deployed transformer classifiers (DistilBERT + LIME explanation networks) to GitHub.',
    icon: <Rocket className="text-blue-400" size={20} />,
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Open for Opportunities',
    subtitle: 'Internship / Full-Time Roles',
    date: 'Present',
    desc: 'Seeking roles as an AI/ML Engineer, Python Developer, or Data Analyst. Ready to build robust APIs, refine AI models, and optimize analytics frameworks.',
    icon: <Briefcase className="text-emerald-400" size={20} />,
    color: 'from-emerald-500 to-emerald-600',
  },
];

export default function Timeline() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="timeline" className="py-24 relative overflow-hidden">
      {/* Visual connection dot grids */}
      <div className="absolute top-20 right-10 w-24 h-24 bg-[radial-gradient(var(--primary-glow)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            04 / Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Academic & <span className="gradient-text font-black">Professional Timeline</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {/* Timeline Path Layout */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 md:pl-12 flex flex-col gap-12">
          
          {/* Glowing Vertical Line Gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-indigo-500 via-cyan-500 to-transparent pointer-events-none" />

          {timelineEvents.map((evt, idx) => (
            <motion.div
              key={evt.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              className="relative"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[45px] md:-left-[61px] top-1.5 w-8 h-8 rounded-xl bg-zinc-950 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.05)] z-10 hover:border-indigo-400/40 transition-colors">
                {evt.icon}
              </div>

              {/* Date Indicator (Sticky/Float left on desktop) */}
              <div className="hidden md:block absolute -left-[160px] top-2.5 w-28 text-right">
                <span className="text-xs font-semibold text-zinc-500 font-mono tracking-wider flex items-center gap-1 justify-end">
                  <Calendar size={12} />
                  {evt.date}
                </span>
              </div>

              {/* Timeline Card */}
              <div className="glass-card spotlight-card p-6 md:p-8 hover:border-indigo-500/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white font-headings">{evt.title}</h3>
                    <p className="text-xs md:text-sm text-indigo-400 font-ui font-medium">{evt.subtitle}</p>
                  </div>
                  <span className="md:hidden self-start px-3 py-1 rounded-full bg-zinc-900 border border-white/5 text-[10px] font-semibold text-zinc-400 font-mono tracking-wider">
                    {evt.date}
                  </span>
                </div>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed">{evt.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
