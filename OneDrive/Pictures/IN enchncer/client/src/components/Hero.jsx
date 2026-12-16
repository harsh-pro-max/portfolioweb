import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Code2, MousePointer, Layers, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import FigmaNode from './FigmaNode';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalData.roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-[85vh] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Figma Canvas Text Node */}
        <div className="lg:col-span-7">
          <FigmaNode label="Hero Section / Main Frame" widthLabel="1272" heightLabel="480" active={true}>
            <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-3xl p-8 sm:p-12 shadow-sm backdrop-blur-sm">

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-figma-blue text-xs font-bold mb-6">
                <span className="w-2 h-2 rounded-full bg-figma-blue animate-pulse"></span>
                <span>Available for Full Stack & Frontend Roles</span>
              </div>

              {/* Main Heading matched to reference screenshot */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-zinc-900 tracking-tight leading-[1.1] mb-6">
                Hi There, <br />
                I'm Harsh <span className="text-figma-orange">Kushwaha</span>
              </h1>

              {/* Typing Role Subtitle */}
              <div className="h-10 flex items-center mb-6">
                <span className="text-xl sm:text-2xl font-bold text-zinc-700">I Am Into </span>
                <span className="text-xl sm:text-2xl font-extrabold text-figma-purple ml-2 border-r-2 border-figma-purple pr-1 animate-pulse">
                  {displayText}
                </span>
              </div>

              {/* Short Bio */}
              <p className="text-zinc-600 text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
                {personalData.shortBio}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-xl bg-figma-blue hover:bg-blue-600 text-white font-bold text-sm transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl bg-white border-2 border-zinc-200 hover:border-zinc-300 text-zinc-800 font-bold text-sm transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>Contact Me</span>
                </a>
              </div>

            </div>
          </FigmaNode>
        </div>

        {/* Right Column: Figma Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <FigmaNode label="Profile Asset Frame" widthLabel="457" heightLabel="457">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 rounded-[40px] bg-gradient-to-tr from-zinc-100 to-zinc-200 p-3 border border-zinc-200 shadow-xl overflow-hidden group">

              {/* Constellation Canvas overlay behind photo */}
              <div className="absolute inset-0 bg-[radial-gradient(#18A0FB_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>

              {/* Oval Image Frame */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden border-2 border-white shadow-inner bg-zinc-900">
                <img
                  src={personalData.avatarImage}
                  alt={personalData.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Floating Inspection Chip */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-zinc-200 shadow-lg flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-figma-green animate-ping"></div>
                  <span className="text-zinc-900 font-bold">Harsh Kushwaha</span>
                </div>
                <span className="text-figma-blue font-mono text-[11px]">100% Ready</span>
              </div>

            </div>
          </FigmaNode>
        </div>

      </div>
    </section>
  );
}
