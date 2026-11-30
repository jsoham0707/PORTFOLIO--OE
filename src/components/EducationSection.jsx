import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, Edit3 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic timeline &"
          highlight="CS foundations."
          description="Editable academic placeholders—customize with your college, degree, academic year, and coursework in portfolioData.js."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Glowing vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-violet-500/70 via-cyan-400/50 to-transparent sm:left-8"
          />

          <div className="space-y-8">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Node */}
                <div className="absolute left-1.5 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/50 bg-[#0b0c14] shadow-[0_0_20px_rgba(34,211,238,0.35)] sm:left-4 sm:h-9 sm:w-9">
                  <GraduationCap className="h-4 w-4 text-cyan-300" />
                </div>

                {/* Education Card */}
                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {edu.isPlaceholder && (
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                          <Edit3 className="h-3 w-3" />
                          Editable Placeholder
                        </span>
                      )}
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-violet-300">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-cyan-200">
                        <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                        {edu.academicYear}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {edu.description}
                  </p>

                  {/* Grade & Coursework */}
                  <div className="mt-5 border-t border-white/[0.08] pt-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
                        <BookOpen className="h-3.5 w-3.5 text-violet-400" />
                        Relevant Coursework
                      </span>
                      <span className="font-mono text-xs text-slate-400">{edu.grade}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
