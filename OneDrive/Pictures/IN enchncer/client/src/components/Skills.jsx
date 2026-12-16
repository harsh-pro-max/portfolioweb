import React from 'react';
import { skillsData } from '../data/portfolioData';
import FigmaNode from './FigmaNode';
import { Cpu, Terminal, Code2, Database, Brain, Atom, Layout, FileCode, GitBranch, Server } from 'lucide-react';

const iconMap = {
  code: Code2,
  layout: Layout,
  'file-code': FileCode,
  atom: Atom,
  server: Server,
  cpu: Cpu,
  database: Database,
  'git-branch': GitBranch,
  brain: Brain,
  terminal: Terminal
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-100">
      <div className="mb-16 text-center">
        <FigmaNode label="Component Header" widthLabel="400" heightLabel="100">
          <div className="inline-block px-8 py-4">
            <h2 className="text-4xl font-black tracking-tight mb-4">Technical Stack</h2>
            <p className="text-zinc-500 font-medium">Tools and technologies I use to bring ideas to life.</p>
          </div>
        </FigmaNode>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {skillsData.map((skill) => {
          const Icon = iconMap[skill.icon] || Terminal;
          return (
            <FigmaNode key={skill.id} label={`Asset / ${skill.name}`} widthLabel="240" heightLabel="160">
              <div className="bg-zinc-50/50 border border-zinc-200 rounded-3xl p-6 hover:bg-white hover:shadow-xl hover:border-figma-blue/30 transition-all group flex flex-col items-center text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-zinc-900 mb-2">{skill.name}</h3>

                {/* Visual Skill Level Bar */}
                <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full rounded-full"
                    style={{ width: skill.level, backgroundColor: skill.color }}
                  ></div>
                </div>
                <span className="text-[10px] font-bold text-zinc-400 mt-2 uppercase tracking-wider">
                  {skill.category} • {skill.level}
                </span>
              </div>
            </FigmaNode>
          );
        })}
      </div>
    </section>
  );
}
