import React from 'react';
import { Play, Download, Layers, MousePointer, Share2, Grid, Sparkles } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Left: Figma Brand & Breadcrumbs */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white font-bold text-sm shadow-md">
            H
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-600">
            <span className="text-zinc-900 font-bold tracking-tight">Harsh.Canvas</span>
            <span className="text-zinc-300">/</span>
            <span className="bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded border border-zinc-200">
              v2.0 Figma Theme
            </span>
          </div>
        </div>

        {/* Center: Navigation Tools */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200/80">
          <a href="#hero" className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-white hover:shadow-sm transition-all flex items-center gap-1.5">
            <MousePointer className="w-3.5 h-3.5 text-figma-blue" />
            <span>Canvas</span>
          </a>
          <a href="#about" className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-white hover:shadow-sm transition-all">
            About
          </a>
          <a href="#skills" className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-white hover:shadow-sm transition-all">
            Skills
          </a>
          <a href="#projects" className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-white hover:shadow-sm transition-all">
            Projects
          </a>
          <a href="#contact" className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-700 hover:bg-white hover:shadow-sm transition-all">
            Contact
          </a>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <a
            href={personalData.resumeLink}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold border border-zinc-300 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume PDF</span>
          </a>
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-lg bg-figma-blue hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Present</span>
          </a>
        </div>
      </div>
    </header>
  );
}
