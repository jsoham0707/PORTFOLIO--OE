import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Code2,
  TerminalSquare,
  Sparkles,
  PlusSquare,
  X,
  CheckCircle2,
  Info,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { projectsData } from '../data/portfolioData';

function ProjectVisualPreview({ project }) {
  if (project.previewType === 'java-exam') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#121024] via-[#0c0d18] to-[#08131d] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-md border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-200">
            ExamEngine.java
          </span>
        </div>

        <div className="my-2 space-y-1.5 font-mono text-[11px] leading-relaxed text-slate-300">
          <p>
            <span className="text-violet-400">class</span>{' '}
            <span className="text-cyan-300">ObjectiveExam</span>{' '}
            <span className="text-violet-400">extends</span>{' '}
            <span className="text-indigo-300">Assessment</span> {'{'}
          </p>
          <p className="pl-3 text-slate-400">@Override</p>
          <p className="pl-3">
            <span className="text-violet-400">public int</span>{' '}
            <span className="text-cyan-200">evaluate</span>() <span className="text-violet-400">throws</span> InvalidAnswerException
          </p>
          <p>{'}'}</p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-emerald-300">
          <span>OOP &bull; Polymorphism</span>
          <span>Score Engine Ready</span>
        </div>
      </div>
    );
  }

  if (project.previewType === 'portfolio-ui') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0b1322] via-[#0c0d18] to-[#170f28] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-cyan-300">&lt;/&gt; Soham.</span>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-violet-400/70" />
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
          </div>
        </div>

        <div className="my-2 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
            <div className="h-1.5 w-32 rounded-full bg-white/25" />
            <div className="h-1.5 w-20 rounded-full bg-white/15" />
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10">
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>React + Framer Motion</span>
          <span className="text-violet-300">3D Canvas Active</span>
        </div>
      </div>
    );
  }

  const isTerminal = project.previewType === 'placeholder-terminal';

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300">
        {isTerminal ? <TerminalSquare className="h-5 w-5 text-violet-300" /> : <PlusSquare className="h-5 w-5 text-cyan-300" />}
      </div>
      <p className="mt-3 font-mono text-xs font-medium text-slate-300">
        Customizable Project Slot
      </p>
      <p className="mt-1 text-[11px] text-slate-500">
        Add screenshot or live preview in <code className="text-slate-400">portfolioData.js</code>
      </p>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const handleLiveDemo = (project) => {
    if (project.liveDemoUrl && project.liveDemoUrl.startsWith('#')) {
      const target = document.getElementById(project.liveDemoUrl.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (project.liveDemoUrl && project.liveDemoUrl.startsWith('http')) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Featured builds &"
          highlight="engineering showcases."
          description="Real academic & personal builds alongside customizable slots ready for upcoming projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-5 sm:p-6 ${
                project.isPlaceholder ? 'border-dashed border-white/15' : ''
              }`}
            >
              <div>
                {/* Preview Area */}
                <div className="relative h-48 w-full overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[1.01]">
                  <ProjectVisualPreview project={project} />
                  <div className="absolute right-3 top-3">
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider backdrop-blur-md ${
                        project.isPlaceholder
                          ? 'border-amber-400/30 bg-amber-500/15 text-amber-200'
                          : 'border-cyan-400/30 bg-black/55 text-cyan-200'
                      }`}
                    >
                      {project.isPlaceholder ? 'Placeholder' : project.category}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-200">
                      {project.title}
                    </h3>
                    <Code2 className="mt-1 h-5 w-5 shrink-0 text-violet-400/80" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={
                    project.isLinksPlaceholder
                      ? 'Placeholder GitHub link — update githubUrl in src/data/portfolioData.js'
                      : `View ${project.title} source on GitHub`
                  }
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-white/[0.09] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:flex-initial"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleLiveDemo(project)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600/90 to-cyan-500/90 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(139,92,246,0.5)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:flex-initial"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{project.liveDemoUrl ? 'Live Demo' : 'Preview & Details'}</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Architecture & Placeholder Link Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-xl rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                    {selectedProject.category}
                  </span>
                  <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedProject.shortDescription}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-violet-300">
                  Architecture &amp; Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>
                  No live deployment URL is attached yet. Add{' '}
                  <code className="font-mono">liveDemoUrl</code> and your exact{' '}
                  <code className="font-mono">githubUrl</code> inside{' '}
                  <code className="font-mono">src/data/portfolioData.js</code>.
                </span>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <Github className="h-4 w-4" />
                  Open GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
