import { Github, Linkedin, Instagram } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050509]/80 py-10 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand & Name */}
          <div className="flex flex-col items-center gap-1.5 text-center md:items-start md:text-left">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 font-display text-lg font-bold text-white"
            >
              <span className="font-mono text-sm text-cyan-300">{personalInfo.monogram}</span>
              <span>{personalInfo.name}</span>
            </a>
            <p className="text-xs text-slate-400">{personalInfo.roleSubtitle}</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.id];
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.name} ${social.isPlaceholder ? `(${social.handleLabel})` : ''}`}
                  aria-label={`${social.name} profile`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="text-slate-400">
            Designed &amp; Built with <span aria-label="love">❤️</span> by Soham
          </p>
        </div>
      </div>
    </footer>
  );
}
