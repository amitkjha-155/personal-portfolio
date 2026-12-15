// src/components/footer.tsx
import { useState } from 'react';
import { portfolioData } from '../data/portfolio';

export const Footer = () => {
    const [copied, setCopied] = useState(false);
    const email = portfolioData.profile.email;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <footer id="contact" className="py-24 bg-black text-white border-t border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                    Let's Build Something Amazing
                </h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto font-medium">
                    Based in {portfolioData.profile.location}. Open to exciting opportunities and collaborations.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                    <a
                      href={`mailto:${email}`}
                      className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5"
                    >
                        Let's Talk
                    </a>
                    <button
                        onClick={handleCopy}
                        className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-xl transition-all flex items-center gap-2 font-mono text-sm"
                    >
                        {copied ? "✓ Copied!" : email}
                    </button>
                </div>

                <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-gray-400">
                    <a href={portfolioData.profile.socials.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub ↗</a>
                    <a href={portfolioData.profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn ↗</a>
                    <a href={portfolioData.profile.socials.codeforces} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Codeforces ↗</a>
                    <a href={portfolioData.profile.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LeetCode ↗</a>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 text-xs font-mono text-gray-600">
                    © {new Date().getFullYear()} {portfolioData.profile.name}. Crafted with React & Tailwind CSS.
                </div>
            </div>
        </footer>
    );
};
