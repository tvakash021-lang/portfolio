import React from 'react';
import { Terminal, Github, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-zinc-950 py-12 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo/Identity */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center">
            <Terminal size={14} className="text-indigo-400" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white font-headings">
            AKASH<span className="text-indigo-500">.</span>
          </span>
        </div>

        {/* Description / Heart */}
        <p className="text-xs text-zinc-500 font-ui text-center md:text-left flex items-center gap-1.5 justify-center">
          Built with <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse" /> by Akash T V. All Rights Reserved. &copy; {currentYear}
        </p>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/tvakash021-lang"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/akash-t-v"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Linkedin size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
