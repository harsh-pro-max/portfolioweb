import React from 'react';
import { personalData } from '../data/portfolioData';
import FigmaNode from './FigmaNode';
import { User, Target, Rocket } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

        {/* Left: About Image in Figma Frame */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
          <FigmaNode label="About Visual Frame" widthLabel="480" heightLabel="560">
            <div className="relative rounded-[40px] overflow-hidden border border-zinc-200 shadow-2xl group bg-zinc-100">
              <img
                src={personalData.aboutImage}
                alt="About Harsh"
                className="w-full max-w-md object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 to-transparent"></div>
            </div>
          </FigmaNode>
        </div>

        {/* Right: Text Content */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <FigmaNode label="Bio Content / Property Panel" widthLabel="720" heightLabel="auto">
            <div className="bg-white/80 backdrop-blur-sm border border-zinc-200 p-8 sm:p-10 rounded-[32px] shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-figma-purple/10 flex items-center justify-center text-figma-purple">
                  <User className="w-5 h-5" />
                </div>
                <h2 className="text-3xl font-black tracking-tight">About Me</h2>
              </div>

              <div className="space-y-6 text-zinc-600 text-lg leading-relaxed">
                {personalData.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-figma-blue/10 flex items-center justify-center text-figma-blue">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">My Focus</h4>
                    <p className="text-sm text-zinc-500">MERN Stack development with a focus on UI logic and performance.</p>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-figma-green/10 flex items-center justify-center text-figma-green">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">Career Goal</h4>
                    <p className="text-sm text-zinc-500">Becoming a top-tier full-stack engineer and contributing to modern tech.</p>
                  </div>
                </div>
              </div>
            </div>
          </FigmaNode>
        </div>
      </div>
    </section>
  );
}
