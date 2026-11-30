import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base obsidian surface */}
      <div className="absolute inset-0 bg-[#06060a]" />

      {/* Architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]" />

      {/* Animated ambient gradient orbs */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/18 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 35, -15, 0],
          scale: [1, 0.94, 1.07, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-40 top-1/4 h-[480px] w-[480px] rounded-full bg-cyan-500/14 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, 25, -25, 0],
          y: [0, -20, 25, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-600/12 blur-[140px]"
      />

      {/* Micro-noise film grain */}
      <div className="bg-noise absolute inset-0 opacity-70" />
    </div>
  );
}
