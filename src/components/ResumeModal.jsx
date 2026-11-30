import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, FileText, Info } from 'lucide-react';
import {
  personalInfo,
  skillCategories,
  projectsData,
  educationData,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadTemplate = () => {
    if (personalInfo.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = personalInfo.resumePdfUrl;
      link.download = 'Soham_Jagdale_Resume.pdf';
      link.click();
      return;
    }

    const htmlResume = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${personalInfo.name} - Resume Template</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 780px; margin: 40px auto; padding: 0 24px; color: #111827; line-height: 1.55; }
  h1 { margin-bottom: 4px; font-size: 28px; }
  h2 { border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; margin-top: 24px; font-size: 16px; text-transform: uppercase; letter-spacing: 0.06em; color: #4f46e5; }
  .sub { color: #4b5563; margin-top: 0; }
  .placeholder { background: #fef3c7; color: #92400e; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
  ul { padding-left: 20px; }
</style>
</head>
<body>
  <h1>${personalInfo.name}</h1>
  <p class="sub">${personalInfo.roleSubtitle}</p>
  <p><span class="placeholder">Replace placeholders: Email | Phone | LinkedIn | GitHub</span></p>
  <h2>Summary</h2>
  <p>${personalInfo.intro}</p>
  <h2>Technical Skills</h2>
  <ul>
    ${skillCategories
      .map(
        (cat) =>
          `<li><strong>${cat.title}:</strong> ${cat.skills.map((s) => s.name).join(', ')}</li>`
      )
      .join('\n    ')}
  </ul>
  <h2>Projects</h2>
  <ul>
    ${projectsData
      .filter((p) => !p.isPlaceholder)
      .map(
        (p) =>
          `<li><strong>${p.title}</strong> (${p.technologies.join(', ')}) — ${p.shortDescription}</li>`
      )
      .join('\n    ')}
  </ul>
  <h2>Education</h2>
  <p><strong>${educationData[0].institution}</strong> — ${educationData[0].degree} (${educationData[0].academicYear})</p>
</body>
</html>`;

    const blob = new Blob([htmlResume], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Soham_Jagdale_Resume_Template.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-500/35 bg-violet-500/15 text-violet-300">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 id="resume-modal-title" className="text-xl font-bold text-white">
                    {personalInfo.name} — Resume Preview
                  </h3>
                  <p className="text-xs text-slate-400">{personalInfo.roleSubtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!personalInfo.resumePdfUrl && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <p className="font-semibold text-amber-100">
                    Placeholder Resume Template Active
                  </p>
                  <p className="mt-1 text-amber-200/80">
                    Place your official PDF at <code className="font-mono">public/resume.pdf</code>{' '}
                    and set <code className="font-mono">resumePdfUrl: &apos;/resume.pdf&apos;</code> in{' '}
                    <code className="font-mono">src/data/portfolioData.js</code> to serve your final
                    PDF directly. Meanwhile, you can download the starter HTML template below.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm text-slate-300">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Profile Summary
                </h4>
                <p className="mt-1.5 text-slate-300">{personalInfo.intro}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Core Technical Stack
                </h4>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                    >
                      <p className="text-xs font-semibold text-white">{cat.title}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {cat.skills.map((s) => s.name).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Education (Placeholder)
                </h4>
                <div className="mt-1.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <p className="font-medium text-white">{educationData[0].degree}</p>
                  <p className="text-xs text-slate-400">
                    {educationData[0].institution} • {educationData[0].academicYear}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08]"
              >
                <Printer className="h-4 w-4" />
                Print Page
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(139,92,246,0.35)] transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                {personalInfo.resumePdfUrl
                  ? 'Download Resume PDF'
                  : 'Download Resume Template (.html)'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
