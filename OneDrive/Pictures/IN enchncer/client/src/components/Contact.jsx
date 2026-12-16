import React from 'react';
import { personalData } from '../data/portfolioData';
import FigmaNode from './FigmaNode';
import { Mail, Send, Github, Linkedin, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto border-t border-zinc-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left: Contact Info */}
        <div>
          <FigmaNode label="Contact Info Frame" widthLabel="400" heightLabel="auto">
            <div className="p-4">
              <h2 className="text-5xl font-black tracking-tight mb-6">Let's connect.</h2>
              <p className="text-zinc-500 text-lg mb-10 leading-relaxed">
                I'm currently looking for new opportunities. My inbox is always open.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <a
                  href={`mailto:${personalData.email}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-figma-blue/50 hover:bg-white transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-figma-blue/10 flex items-center justify-center text-figma-blue group-hover:bg-figma-blue group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Email Me</p>
                    <p className="font-bold text-zinc-900">{personalData.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <a
                    href={personalData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 group flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-zinc-900/50 hover:bg-white transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-900/5 flex items-center justify-center text-zinc-900 group-hover:bg-zinc-900 group-hover:text-white transition-all">
                      <Github className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-zinc-900">GitHub</span>
                  </a>

                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 group flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-figma-blue/50 hover:bg-white transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-figma-blue/5 flex items-center justify-center text-figma-blue group-hover:bg-figma-blue group-hover:text-white transition-all">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-zinc-900">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </FigmaNode>
        </div>

        {/* Right: Form Node */}
        <FigmaNode label="Message Form Node" widthLabel="480" heightLabel="auto">
          <div className="bg-white border border-zinc-200 rounded-[32px] p-8 sm:p-10 shadow-sm">
            <form className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 px-1">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border border-zinc-200 focus:border-figma-blue focus:bg-white focus:outline-none transition-all text-zinc-900 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 px-1">Email</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border border-zinc-200 focus:border-figma-blue focus:bg-white focus:outline-none transition-all text-zinc-900 font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2 px-1">Message</label>
                <textarea
                  placeholder="Tell me about your project..."
                  rows="4"
                  className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border border-zinc-200 focus:border-figma-blue focus:bg-white focus:outline-none transition-all text-zinc-900 font-medium resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 rounded-2xl bg-figma-blue hover:bg-blue-600 text-white font-bold transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </FigmaNode>

      </div>
    </section>
  );
}
