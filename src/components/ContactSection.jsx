import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Info,
  ExternalLink,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { contactDetails, personalInfo } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        if (!trimmed) return 'Please enter your name.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!trimmed) return 'Please enter your email address.';
        if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      case 'subject':
        if (!trimmed) return 'Please enter a subject.';
        if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
        return '';
      case 'message':
        if (!trimmed) return 'Please write a message.';
        if (trimmed.length < 10) return 'Message should be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      subject: validateField('subject', formData.subject),
      message: validateField('message', formData.message),
    };
    const filtered = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );
    setErrors(filtered);
    return Object.keys(filtered).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.emailPlaceholder);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyFormattedMessage = async () => {
    const formatted = `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\n${formData.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Hi Soham,\n\n${formData.message.trim()}\n\n— ${formData.name.trim()} (${formData.email.trim()})`
    );
    return `mailto:${contactDetails.emailPlaceholder}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    const endpoint = personalInfo.contactFormEndpoint?.trim();
    if (!endpoint) {
      // Strictly honest: do NOT pretend the message was sent when no backend is configured.
      setStatus({
        type: 'unconfigured',
        message:
          'Your input passed validation, but no email service endpoint is configured in portfolioData.js yet—so no message was transmitted. Use "Open in Email App" or "Copy Message" below, or connect a Formspree/API endpoint.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setFormData(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Unable to send message right now. Please try again or reach out via email directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something"
          highlight="meaningful together."
          description="Open to software development internships, project collaborations, and connecting with fellow builders."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel glass-panel-hover rounded-3xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/35 bg-violet-500/15 text-violet-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Email {contactDetails.isEmailPlaceholder && '(Placeholder)'}
                    </p>
                    <p className="mt-1 font-medium text-white break-all">
                      {contactDetails.emailPlaceholder}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={contactDetails.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/35 bg-cyan-500/15 text-cyan-300">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-sm font-medium text-white group-hover:text-cyan-200">
                    {contactDetails.linkedinLabel}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-cyan-300" />
            </a>

            {/* GitHub Card */}
            <a
              href={contactDetails.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="mt-1 text-sm font-medium text-white group-hover:text-violet-200">
                    {contactDetails.githubLabel}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-violet-300" />
            </a>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-500/60 focus:ring-rose-500/40'
                        : 'border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-500/60 focus:ring-rose-500/40'
                        : 'border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.subject
                      ? 'border-rose-500/60 focus:ring-rose-500/40'
                      : 'border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, opportunity, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-rose-500/60 focus:ring-rose-500/40'
                      : 'border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/30'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{status.message}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-100 transition hover:bg-amber-500/30"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyFormattedMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-semibold text-white transition hover:bg-white/20"
                    >
                      {copiedPayload ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied Message
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(139,92,246,0.55)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
