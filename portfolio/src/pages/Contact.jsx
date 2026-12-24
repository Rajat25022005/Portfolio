import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS, META } from '../data/constants';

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
      className="min-h-screen border-b border-border"
    >
      <div className="grid grid-cols-2 max-md:grid-cols-1">
        <div className="p-[4.5rem_2.5rem] border-r border-border max-md:border-r-0 max-md:border-b max-md:p-[3rem_1.2rem]">
          <h1 className="font-display text-[clamp(2.8rem,7.2vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] mb-[3rem]">
            Say <em className="italic font-[Georgia,serif] font-normal">hello.</em>
          </h1>

          <div className="flex flex-col gap-[2rem]">
            <div>
              <p className="font-mono text-[0.72rem] tracking-[0.12em] uppercase opacity-60 mb-2">Email</p>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${META.email}`}
                  className="text-[1.15rem] font-bold tracking-[-0.02em] hover:opacity-75 transition-opacity"
                >
                  {META.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono text-[0.7rem] uppercase tracking-[0.08em] px-3 py-1 rounded-full border border-border hover:bg-fg hover:text-bg transition-colors"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono text-[0.72rem] tracking-[0.12em] uppercase opacity-60 mb-2">Location</p>
              <p className="text-[1.1rem] font-semibold tracking-[-0.01em]">{META.location}</p>
            </div>

            <div>
              <p className="font-mono text-[0.72rem] tracking-[0.12em] uppercase opacity-60 mb-3">Links</p>
              <div className="flex gap-4 flex-wrap">
                {SOCIAL_LINKS.filter((l) => l.id !== 'email').map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-[0.8rem] font-medium hover:bg-fg hover:text-bg transition-colors"
                  >
                    <i className={link.icon} aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-[4.5rem_2.5rem] max-md:p-[3rem_1.2rem] bg-cardBg">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-[540px]" aria-label="Send an email inquiry">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] opacity-75">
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
                className="w-full min-h-[48px] bg-transparent border-b border-border py-2.5 text-[1rem] font-medium focus:border-fg transition-colors placeholder:opacity-40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] opacity-75">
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
                className="w-full min-h-[48px] bg-transparent border-b border-border py-2.5 text-[1rem] font-medium focus:border-fg transition-colors placeholder:opacity-40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="font-mono text-[0.72rem] uppercase tracking-[0.1em] opacity-75">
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
                className="w-full min-h-[120px] bg-transparent border-b border-border py-2.5 text-[1rem] font-medium focus:border-fg transition-colors placeholder:opacity-40 resize-y"
              />
            </div>

            <div role="status" aria-live="polite" className="min-h-[1.25rem]">
              {statusMessage && (
                <p className="font-mono text-[0.76rem] text-accent font-semibold">
                  {statusMessage}
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.1 }}
              className="inline-flex self-start items-center gap-2 bg-fg text-bg font-display text-[0.82rem] font-bold uppercase tracking-[0.06em] py-[0.9rem] px-[2rem] rounded-full hover:opacity-90 transition-opacity"
            >
              <span>Compose email</span>
              <span aria-hidden="true">→</span>
            </motion.button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
