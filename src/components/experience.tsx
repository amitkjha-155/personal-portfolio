// src/components/experience.tsx
import { portfolioData } from '../data/portfolio';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-16 bg-gradient-to-b from-black via-zinc-950 to-black text-white relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
          Milestones & Experience
        </h2>
        <div className="relative border-l border-white/20 ml-4 md:ml-32 space-y-12">
          {portfolioData.experience.map((exp, idx) => (
            <div key={idx} className="relative pl-8 group">
              {/* Dot */}
              <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-purple-500 ring-4 ring-black group-hover:scale-125 transition-transform" />
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-colors">
                {exp.year && <span className="text-xs font-mono text-purple-400 tracking-wider uppercase mb-2 block">{exp.year}</span>}
                <h3 className="text-xl font-semibold mb-1 text-white">{exp.role}</h3>
                {exp.org && <p className="text-sm text-blue-400 font-medium mb-2">{exp.org}</p>}
                {exp.description && <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
