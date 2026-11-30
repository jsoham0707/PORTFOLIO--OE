import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Instagram,
  Sparkles,
  Terminal,
  ChevronDown,
} from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';
import { personalInfo, socialLinks } from '../data/portfolioData';
import sohamPortrait from '../assets/soham-profile.jpg';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function HeroSection({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentRole = personalInfo.animatedRoles[roleIndex];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Typography, Animated Roles, CTAs, Socials */}
          <div className="relative z-10 lg:col-span-7">
            {/* Availability Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-violet-200">
                {personalInfo.availabilityLabel}
              </span>
            </motion.div>

            {/* Primary Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.15rem] lg:leading-[1.06]"
            >
              Hi, I&apos;m{' '}
              <span className="animate-gradient-text bg-gradient-to-r from-violet-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-base font-medium text-slate-300 sm:text-xl"
            >
              {personalInfo.roleSubtitle}
            </motion.p>

            {/* Animated Cycling Role Display */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-slate-400 sm:text-sm">
                <Terminal className="h-4 w-4 text-violet-400" />
                Focusing as
              </span>
              <div className="relative inline-flex h-9 min-w-[210px] items-center overflow-hidden rounded-xl border border-cyan-400/25 bg-cyan-500/[0.08] px-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ y: 18, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -18, opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-sm font-semibold text-cyan-300 sm:text-base"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-4 w-[2px] animate-pulse bg-cyan-300"
                />
              </div>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {personalInfo.intro}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                onClick={scrollToProjects}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_35px_-8px_rgba(139,92,246,0.65)] transition-all hover:shadow-[0_18px_42px_-8px_rgba(34,211,238,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-violet-400/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Connect
              </span>
              <div className="h-px w-8 bg-white/15" aria-hidden="true" />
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
                      aria-label={`${social.name} profile ${social.isPlaceholder ? '(placeholder link)' : ''}`}
                      className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-violet-500/15 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
              <span className="hidden text-xs text-slate-500 sm:inline">
                (Update handles in <code className="font-mono text-slate-400">portfolioData.js</code>)
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Polyhedron + Studio Developer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square max-w-[480px]">
              {/* Glow backdrop */}
              <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-400/20 blur-3xl" />

              {/* Interactive 3D Canvas */}
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-sm">
                <HeroCanvas3D />

                {/* Top corner telemetry tag */}
                <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  <span className="font-mono text-[11px] text-slate-300">
                    Interactive 3D Mesh
                  </span>
                </div>

                {/* Bottom floating developer identity chip */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0c13]/85 p-3.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={sohamPortrait}
                      alt="Soham Jagdale developer avatar"
                      className="h-11 w-11 rounded-xl border border-violet-400/40 object-cover object-top"
                    />
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {personalInfo.tagline}
                      </p>
                      <p className="font-mono text-[11px] text-cyan-300/90">
                        Java &bull; React &bull; Problem Solving
                      </p>
                    </div>
                  </div>
                  <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-12 flex justify-center lg:mt-10"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to About Me section"
            className="group flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-[0.22em] text-slate-500 transition hover:text-cyan-300"
          >
            <span>Explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
