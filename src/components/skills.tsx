// src/components/skills.tsx
import { LogoLoop } from './ui/react-bits-components';
import { portfolioData } from '../data/portfolio';

export const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black text-white relative overflow-hidden">
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Tech Stack
              </h2>
              <p className="text-center text-gray-400 max-w-xl mx-auto mb-14 font-medium">
                My toolbox for building fast, scalable, and AI-driven applications.
              </p>

              {/* LogoLoop Marquee */}
              <div className="relative opacity-90 hover:opacity-100 transition-opacity">
                <LogoLoop logos={portfolioData.skills} />
              </div>

              {/* Categorized Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-5xl mx-auto text-center">
                {portfolioData.skills.map((skill) => (
                  <div key={skill} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all group cursor-default">
                    <div className="text-lg font-semibold text-white group-hover:scale-105 transition-transform">{skill}</div>
                  </div>
                ))}
              </div>
            </div>
        </section>
    );
};
