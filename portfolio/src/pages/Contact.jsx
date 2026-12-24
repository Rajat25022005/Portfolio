import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS, META } from '../data/constants';
import LiquidGlassButton from '../components/LiquidGlassButton';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Email directly at ${META.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${META.email}?subject=${subject}&body=${body}`;
    setStatusMessage(`Opened your email client addressed to ${META.email}.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen pt-32 pb-20"
    >
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="py-4">
            <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em] mb-6">
              Say <span className="font-serif italic font-normal text-accent">hello</span>.
            </h1>
            <p className="text-[1rem] text-fg2 leading-[1.7] max-w-[44ch] mb-10">
              Reach out about 2027 internships, Forward Deployed or AI systems engineering roles, or open-source collaboration.
            </p>

            <div className="flex flex-col gap-7">
              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-fg2 mb-2">Email</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href={`mailto:${META.email}`}
                    className="text-[1.12rem] font-semibold tracking-[-0.015em] hover:text-accent transition-colors"
                  >
                    {META.email}
                  </a>
                  <LiquidGlassButton onClick={handleCopyEmail} size="sm" variant="glass">
                    {copied ? 'Copied' : 'Copy'}
                  </LiquidGlassButton>
                </div>
              </div>

              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-fg2 mb-2">Location</p>
                <p className="text-[1.05rem] font-medium">{META.location}</p>
              </div>

              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-fg2 mb-3">Links</p>
                <div className="flex gap-2.5 flex-wrap">
                  {SOCIAL_LINKS.filter((l) => l.id !== 'email').map((link) => (
                    <LiquidGlassButton
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      variant="glass"
                      size="sm"
                    >
                      <i className={link.icon} aria-hidden="true" />
                      <span>{link.label}</span>
                    </LiquidGlassButton>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8 md:p-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-label="Send an email inquiry">
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-[0.82rem] font-medium text-fg2">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Your name"
                  className="w-full min-h-[48px] rounded-2xl bg-bg/50 border border-border px-4 py-2.5 text-[1rem] focus:border-accent transition-colors placeholder:text-fg2/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-[0.82rem] font-medium text-fg2">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="you@company.com"
                  className="w-full min-h-[48px] rounded-2xl bg-bg/50 border border-border px-4 py-2.5 text-[1rem] focus:border-accent transition-colors placeholder:text-fg2/50"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-[0.82rem] font-medium text-fg2">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Role, project, or question..."
                  className="w-full min-h-[120px] rounded-2xl bg-bg/50 border border-border px-4 py-3 text-[1rem] focus:border-accent transition-colors placeholder:text-fg2/50 resize-y"
                />
              </div>

              <div role="status" aria-live="polite" className="min-h-[1.25rem]">
                {statusMessage && (
                  <p className="font-mono text-[0.76rem] text-accent font-medium">
                    {statusMessage}
                  </p>
                )}
              </div>

              <div>
                <LiquidGlassButton type="submit" variant="primary" size="lg">
                  <span>Compose email</span>
                  <span aria-hidden="true">→</span>
                </LiquidGlassButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
