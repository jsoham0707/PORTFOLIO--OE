import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { aboutContent, personalInfo } from '../data/portfolioData';
import sohamPortrait from '../assets/soham-profile.jpg';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId;

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

const STAT_ICONS = [Layers, Code2, Cpu];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Driven by curiosity,"
          highlight="built with code."
          description="Turning concepts into clean, purposeful software while mastering core computer science fundamentals."
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Image Showcase (Using Soham's Provided Studio Photo) */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-md">
              {/* Outer ambient glow matching the purple-violet studio lighting */}
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600/35 via-indigo-500/15 to-cyan-400/30 opacity-75 blur-2xl transition duration-500 group-hover:opacity-100" />

              {/* Frame container */}
              <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-3">
                <div className="relative overflow-hidden rounded-[1.25rem]">
                  <img
                    src={sohamPortrait}
                    alt="Portrait of Soham Jagdale in a purple-lit developer workspace with Dream. Code. Build. screen"
                    loading="lazy"
                    className="aspect-[4/4.35] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle dark bottom gradient for caption legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06060a]/90 via-[#06060a]/40 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {personalInfo.name}
                      </p>
                      <p className="font-mono text-xs text-cyan-300">
                        Computer Science Student
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] text-violet-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-cyan-300" />
                      {personalInfo.tagline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio & Animated Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {aboutContent.headline}
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300/90">
              {aboutContent.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Focus Pills */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {aboutContent.focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-sm text-slate-200 transition hover:border-violet-500/35 hover:bg-white/[0.04]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            {/* Animated Statistics Grid */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {aboutContent.stats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: idx * 0.1, duration: 0.45 }}
                    whileHover={{ y: -4 }}
                    className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {stat.note}
                      </span>
                    </div>
                    <p className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-400">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
