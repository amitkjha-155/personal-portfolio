// src/components/projects.tsx
import { TiltedCard } from './ui/react-bits-components';
import { portfolioData } from '../data/portfolio';

export const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 md:px-16 bg-black text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <p className="text-center text-gray-400 max-w-xl mx-auto mb-16 font-medium">
                Building intelligent systems with modern web technologies and AI-powered workflows.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {portfolioData.projects.map((proj, idx) => (
                      <TiltedCard
                          key={idx}
                          title={proj.title}
                          text={proj.description}
                          link={proj.link}
                      />
                  ))}
              </div>
            </div>
        </section>
    );
};
