import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Wrench } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code,
  frontend: Layout,
  tools: Wrench,
};

const ACCENT_STYLES = {
  violet: {
    badge: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
    bar: 'from-violet-500 to-indigo-400',
    glow: 'hover:border-violet-500/45 hover:shadow-[0_14px_35px_-12px_rgba(139,92,246,0.35)]',
  },
  cyan: {
    badge: 'border-cyan-500/30 bg-cyan-500/15 text-cyan-300',
    bar: 'from-cyan-400 to-sky-400',
    glow: 'hover:border-cyan-400/45 hover:shadow-[0_14px_35px_-12px_rgba(34,211,238,0.35)]',
  },
  indigo: {
    badge: 'border-indigo-500/30 bg-indigo-500/15 text-indigo-300',
    bar: 'from-indigo-400 to-violet-400',
    glow: 'hover:border-indigo-400/45 hover:shadow-[0_14px_35px_-12px_rgba(99,102,241,0.35)]',
  },
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Tools & technologies"
            highlight="I build with."
            description="A balanced foundation across object-oriented programming, responsive frontend engineering, and modern developer tooling."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mb-12 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md md:mb-16"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Stack
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-3xl grid-cols-1'
              : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            const accent = ACCENT_STYLES[category.accent] || ACCENT_STYLES.violet;

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                className="glass-panel flex flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                  <div>
                    <div
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold ${accent.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{category.title}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Interactive Skill Cards */}
                <div className="mt-5 grid gap-3.5">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={`${category.id}-${skill.name}`}
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-300 ${accent.glow}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-base font-semibold text-white transition-colors group-hover:text-cyan-200">
                            {skill.name}
                          </span>
                          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {skill.tag}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-300">
                          {skill.level}%
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs text-slate-400">{skill.focus}</p>

                      {/* Animated Proficiency Indicator */}
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.9,
                            delay: 0.12 + idx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${accent.bar}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
