// src/components/navbar.tsx
import { portfolioData } from '../data/portfolio';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10 px-8 py-4 flex justify-between items-center text-white">
      <div className="font-bold text-lg tracking-wider bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        {portfolioData.profile.name}
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#experience" className="hover:text-white transition-colors">Experience</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
      <a
        href={portfolioData.profile.socials.github}
        target="_blank"
        rel="noreferrer"
        className="px-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-semibold tracking-wide transition-all"
      >
        GitHub ↗
      </a>
    </nav>
  );
};
