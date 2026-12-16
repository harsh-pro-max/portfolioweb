import React from 'react';
import { projectsData } from '../data/portfolioData';
import FigmaNode from './FigmaNode';
import { ExternalLink, Github, Layers, Maximize2 } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-100 bg-zinc-50/30">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div>
          <FigmaNode label="Section Title" widthLabel="400" heightLabel="80">
            <div className="px-4 py-2">
              <h2 className="text-4xl font-black tracking-tight mb-2">Featured Projects</h2>
              <p className="text-zinc-500 font-medium">Click on any frame to inspect the source code.</p>
            </div>
          </FigmaNode>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projectsData.map((project) => (
          <FigmaNode
            key={project.id}
            label={`Frame / ${project.title}`}
            widthLabel={project.dimensions.split(' × ')[0]}
            heightLabel={project.dimensions.split(' × ')[1]}
          >
            <div className="bg-white border border-zinc-200 rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">

              {/* Project Image Preview */}
              <div className="relative h-64 sm:h-80 overflow-hidden bg-zinc-100 border-b border-zinc-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = project.fallbackImage;
                  }}
                />
                <div className="absolute inset-0 bg-zinc-900/10 group-hover:bg-transparent transition-colors"></div>

                {/* Hover Overlay Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-md shadow-sm flex items-center gap-2 text-[11px] font-bold text-zinc-900 border border-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Layers className="w-3.5 h-3.5 text-figma-blue" />
                  <span>{project.layers}</span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-zinc-900 mb-4">{project.title}</h3>
                <p className="text-zinc-600 mb-8 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-semibold text-zinc-700">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-black text-white text-sm font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                  <button className="w-12 h-12 rounded-xl bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-900 transition-all flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </FigmaNode>
        ))}
      </div>
    </section>
  );
}
