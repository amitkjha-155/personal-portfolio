// src/components/hero.tsx
import { Aurora, BlurText, SplitText } from './ui/react-bits-components';
import { portfolioData } from '../data/portfolio';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden bg-black px-4">
      <Aurora className="absolute inset-0 z-0 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-0 pointer-events-none" />

      <div className="z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Based in {portfolioData.profile.location}
        </div>

        <BlurText text={portfolioData.profile.name} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4" />

        <div className="text-lg md:text-2xl text-gray-300 font-medium max-w-2xl mb-8">
          <SplitText text={portfolioData.profile.tagline} />
        </div>

        <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5"
            >
              Explore Projects
            </a>
            <a
              href={portfolioData.profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl backdrop-blur-md transition-all transform hover:-translate-y-0.5"
            >
              GitHub Profile ↗
            </a>
        </div>
      </div>
    </section>
  );
};
