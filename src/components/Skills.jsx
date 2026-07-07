import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Server, Database, BarChart3, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code2 className="text-indigo-400" size={22} />,
    skills: ['Python', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    color: 'border-indigo-500/20',
  },
  {
    title: 'AI / Machine Learning',
    icon: <BrainCircuit className="text-cyan-400" size={22} />,
    skills: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'Transformers', 'HuggingFace', 'NLTK', 'XGBoost', 'Pandas', 'NumPy'],
    color: 'border-cyan-500/20',
  },
  {
    title: 'Backend Systems',
    icon: <Server className="text-blue-400" size={22} />,
    skills: ['FastAPI', 'Django', 'REST APIs', 'Web Scraping'],
    color: 'border-blue-500/20',
  },
  {
    title: 'Databases & Storage',
    icon: <Database className="text-purple-400" size={22} />,
    skills: ['MongoDB', 'Oracle', 'Snowflake'],
    color: 'border-purple-500/20',
  },
  {
    title: 'Data Visualization',
    icon: <BarChart3 className="text-emerald-400" size={22} />,
    skills: ['Power BI', 'Matplotlib', 'Seaborn', 'Excel'],
    color: 'border-emerald-500/20',
  },
  {
    title: 'Tools & DevOps',
    icon: <Wrench className="text-amber-400" size={22} />,
    skills: ['Git', 'GitHub', 'VS Code', 'Docker (Learning)'],
    color: 'border-amber-500/20',
  },
];

export default function Skills() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            02 / Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            My <span className="gradient-text font-black">Computational Armory</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onMouseMove={handleMouseMove}
              className={`glass-card spotlight-card p-6 border ${cat.color} flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-zinc-900 rounded-lg border border-white/5 flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white font-headings">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="badge text-zinc-300 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative faint grid lines */}
              <div className="absolute bottom-2 right-2 w-12 h-12 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
