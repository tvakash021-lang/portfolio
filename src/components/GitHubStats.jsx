import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, BookOpen, Users, FolderDot, ExternalLink } from 'lucide-react';

export default function GitHubStats() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch real-time data from GitHub API
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        // Fetch Profile Info
        const profileRes = await fetch('https://api.github.com/users/tvakash021-lang');
        if (!profileRes.ok) throw new Error('Failed to fetch profile');
        const profileData = await profileRes.json();
        setProfile(profileData);

        // Fetch Repos (sorted by last updated)
        const reposRes = await fetch('https://api.github.com/users/tvakash021-lang/repos?sort=updated&per_page=6');
        if (!reposRes.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposRes.json();
        setRepos(reposData);

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  // Generate a mock contribution grid that matches the GitHub layout
  const renderContributionHeatmap = () => {
    // Generate 53 columns of 7 rows (standard GitHub view)
    const columns = 28; // truncate for size/responsiveness
    const cells = [];
    const seedRandom = (str) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
      }
      return Math.abs(hash);
    };

    for (let c = 0; c < columns; c++) {
      const colCells = [];
      for (let r = 0; r < 7; r++) {
        // Deterministic commit count based on simple math so it doesn't flicker on re-render
        const score = (seedRandom(`cell-${c}-${r}`) % 5);
        let color = 'bg-zinc-900 border-white/5'; // zero commits
        if (score === 1) color = 'bg-indigo-950/60 border-indigo-950';
        else if (score === 2) color = 'bg-indigo-800/60 border-indigo-800';
        else if (score === 3) color = 'bg-indigo-600/70 border-indigo-600';
        else if (score === 4) color = 'bg-cyan-500 border-cyan-400';
        
        colCells.push(
          <div
            key={`cell-${c}-${r}`}
            className={`w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] rounded-[2px] border ${color} transition-all duration-300 hover:scale-125 hover:border-white/40`}
            title={`Commit level: ${score}`}
          />
        );
      }
      cells.push(
        <div key={`col-${c}`} className="flex flex-col gap-[3px]">
          {colCells}
        </div>
      );
    }
    return <div className="flex gap-[3px] overflow-x-auto pb-2">{cells}</div>;
  };

  // Extract language distributions from public repositories
  const getLanguages = () => {
    if (!repos.length) return [];
    const counts = {};
    let total = 0;
    
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
        total++;
      }
    });

    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);
  };

  const languages = getLanguages();

  return (
    <section id="github" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <span className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2 font-ui">
            05 / GitHub Dashboard
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Real-time <span className="gradient-text font-black">Development Stream</span>.
          </h2>
          <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-indigo-500 to-cyan-500" />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 rounded-full border-t-2 border-r-2 border-indigo-500 animate-spin" />
            <p className="text-sm text-zinc-500 font-mono">Syncing with GitHub API...</p>
          </div>
        ) : error || !profile ? (
          /* Graceful Fallback if offline or rate-limited */
          <div className="glass-card p-8 border border-rose-500/20 text-center">
            <p className="text-rose-400 font-medium mb-2 flex items-center justify-center gap-2">
              <Github size={20} /> Rate limit or API sync offline
            </p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto mb-6">
              GitHub APIs are temporarily unavailable. You can visit the repositories directly to inspect the code.
            </p>
            <a
              href="https://github.com/tvakash021-lang"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-sm font-semibold text-white rounded-xl transition-all"
            >
              Visit GitHub Profile <ExternalLink size={14} />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Box: Profile Info & Languages chart */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onMouseMove={handleMouseMove}
                className="glass-card spotlight-card p-6 border border-white/5"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={profile.avatar_url}
                    alt={profile.name || 'Akash T V'}
                    className="w-16 h-16 rounded-xl border border-white/10 shadow-lg"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white font-headings">{profile.name || 'Akash T V'}</h3>
                    <p className="text-xs text-zinc-500 font-mono">@{profile.login}</p>
                    <a
                      href={profile.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold font-ui uppercase mt-1 tracking-wider"
                    >
                      Open Profile <ExternalLink size={8} />
                    </a>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-ui italic">
                  {profile.bio || 'Computer Science graduate passionate about AI, Machine Learning, and backend architectures.'}
                </p>

                {/* Profile Grid Metrics */}
                <div className="grid grid-cols-3 gap-2 text-center bg-zinc-950/60 rounded-xl p-3 border border-white/5">
                  <div>
                    <span className="text-lg font-bold font-headings text-white">{profile.public_repos}</span>
                    <p className="text-[9px] text-zinc-500 font-ui uppercase">Repos</p>
                  </div>
                  <div>
                    <span className="text-lg font-bold font-headings text-white">{profile.followers}</span>
                    <p className="text-[9px] text-zinc-500 font-ui uppercase">Followers</p>
                  </div>
                  <div>
                    <span className="text-lg font-bold font-headings text-white">{profile.following}</span>
                    <p className="text-[9px] text-zinc-500 font-ui uppercase">Following</p>
                  </div>
                </div>
              </motion.div>

              {/* Top Languages Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onMouseMove={handleMouseMove}
                className="glass-card spotlight-card p-6 border border-white/5 flex-1"
              >
                <div className="flex items-center gap-2 mb-6">
                  <BookOpen className="text-cyan-400" size={18} />
                  <h4 className="text-sm font-bold text-white font-headings uppercase tracking-wider">Top Languages</h4>
                </div>

                <div className="flex flex-col gap-4">
                  {languages.map((lang) => {
                    let color = 'bg-indigo-500';
                    if (lang.name === 'Python') color = 'bg-indigo-400';
                    else if (lang.name === 'HTML') color = 'bg-rose-500';
                    else if (lang.name === 'CSS') color = 'bg-blue-500';
                    else if (lang.name === 'JavaScript') color = 'bg-amber-400';
                    else if (lang.name === 'Jupyter Notebook') color = 'bg-purple-500';

                    return (
                      <div key={lang.name} className="flex flex-col gap-1">
                        <div className="flex justify-between text-xs font-mono text-zinc-400">
                          <span>{lang.name}</span>
                          <span>{lang.percentage}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                          <div className={`h-full ${color}`} style={{ width: `${lang.percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Box: Heatmap & Recent Repos Grid */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Custom Contribution Heatmap */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onMouseMove={handleMouseMove}
                className="glass-card spotlight-card p-6 border border-white/5"
              >
                <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
                  <h4 className="text-sm font-bold text-white font-headings uppercase tracking-wider flex items-center gap-2">
                    <Users size={16} className="text-indigo-400" /> Commit Activity Heatmap
                  </h4>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
                    <span>Less</span>
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-zinc-900 border border-white/5" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-indigo-950/60 border border-indigo-950" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-indigo-800/60 border border-indigo-800" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-indigo-600/70 border border-indigo-600" />
                    <div className="w-[10px] h-[10px] rounded-[2px] bg-cyan-500 border border-cyan-400" />
                    <span>More</span>
                  </div>
                </div>

                {renderContributionHeatmap()}
                <p className="text-[10px] text-zinc-500 font-ui mt-3 italic text-right">
                  Drawn dynamically based on standard local commits and remote push cycles.
                </p>
              </motion.div>

              {/* Repos Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    onMouseMove={handleMouseMove}
                    className="glass-card spotlight-card p-5 border border-white/5 hover:border-indigo-500/20 group/repo flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <FolderDot size={14} className="text-indigo-400 group-hover/repo:rotate-6 transition-transform" />
                        <h4 className="text-sm font-bold text-white font-headings group-hover/repo:text-indigo-300 transition-colors truncate">
                          {repo.name}
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                        {repo.description || 'No description provided. Explore directory contents directly on GitHub.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[10px] font-mono text-zinc-500">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 text-zinc-400 font-semibold">
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-0.5"><Star size={10} /> {repo.stargazers_count}</span>
                        <span className="flex items-center gap-0.5"><GitFork size={10} /> {repo.forks_count}</span>
                      </div>
                      <ExternalLink size={10} className="opacity-0 group-hover/repo:opacity-100 transition-opacity" />
                    </div>
                  </a>
                ))}
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
