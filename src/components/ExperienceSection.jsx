import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, Trophy, Flame, Presentation, Edit3 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experienceCategories, experienceItems } from '../data/portfolioData';

const CATEGORY_ICON = {
  Internships: Briefcase,
  Certifications: Award,
  Hackathons: Flame,
  Achievements: Trophy,
  Workshops: Presentation,
};

export default function ExperienceSection() {
  const [selectedTab, setSelectedTab] = useState('All');

  const filteredItems =
    selectedTab === 'All'
      ? experienceItems
      : experienceItems.filter((item) => item.category === selectedTab);

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Achievements"
          title="Milestones, credentials &"
          highlight="hands-on growth."
          description="Structured placeholders for internships, certifications, hackathons, achievements, and workshops—ready to update with your verified milestones."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter experience and achievements"
          className="mb-10 flex flex-wrap gap-2"
        >
          {experienceCategories.map((cat) => {
            const active = selectedTab === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(cat)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-cyan-400/50 bg-gradient-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-[0_8px_24px_-8px_rgba(34,211,238,0.5)]'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category] || Award;
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl border-dashed p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/15 px-3 py-1 font-mono text-xs font-medium text-violet-200">
                      <Icon className="h-3.5 w-3.5 text-cyan-300" />
                      {item.category}
                    </span>

                    {item.isPlaceholder && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-300/90">
                        <Edit3 className="h-3 w-3" />
                        Editable
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300/90">
                    {item.organization}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500">{item.period}</p>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
