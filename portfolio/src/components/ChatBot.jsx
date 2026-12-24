import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { experience } from '../data/experience';
import { META } from '../data/constants';

const QUICK_PROMPTS = [
  'EDSHODH internship',
  'Nexus & billing ledger',
  'Verified tests & CI',
  'Stack & availability',
];

function answerQuery(raw) {
  const q = raw.toLowerCase().trim();

  if (q.includes('edshodh') || q.includes('intern') || q.includes('experience') || q.includes('work')) {
    const exp = experience[0];
    return {
      text: `At ${exp.company} (${exp.period}, ${exp.role}), Rajat owned an internal LangChain automation pipeline end to end, exposed an email reply service as an MCP server, built on-device Flask REST APIs with OAuth 2.0 and audit logging, and cut local LLM latency by 80% (2.0 s to 400 ms) using GGUF quantization and Ollama.`,
      links: [{ label: 'GitHub Profile', href: 'https://github.com/Rajat25022005' }],
    };
  }

  if (q.includes('billing') || q.includes('ledger') || q.includes('finance') || q.includes('nexus') || q.includes('stripe')) {
    return {
      text: 'Nexus Workplace AI is a live 6-microservice multi-tenant platform on AWS EC2 (Go, Python, Elixir, React/TS, PostgreSQL, Qdrant, BigQuery). Its nexus-billing service implements a GAAP double-entry ledger schema, idempotent Stripe webhook handling, SHA-256 audit hash chaining, and BigQuery WAL metering — verified across 11/11 chaos tests with 0 unbalanced ledgers and 0 token discrepancies.',
      links: [
        { label: 'Live App', href: 'https://www.nexusainow.online' },
        { label: 'Nexus-chat Repo', href: 'https://github.com/Rajat25022005/Nexus-chat' },
      ],
    };
  }

  if (q.includes('mail') || q.includes('email') || q.includes('gmail') || q.includes('rls') || q.includes('hitl')) {
    return {
      text: 'Intelligent Mail Assistant (nexus-mail) is a 4,300+ LOC multi-tenant Go email triage and drafting microservice integrated with Nexus-chat, Gmail OAuth 2.0 webhooks, and Google Calendar FreeBusy scheduling. It isolates tenant data via PostgreSQL Row-Level Security (RLS) and enforces draft-first human approval, prompt-injection detection, and private RAG redaction — passing go test -race across 13 tested packages in CI.',
      links: [{ label: 'Intelligent-Mail-Assistant', href: 'https://github.com/Rajat25022005/Intelligent-Mail-Assistant' }],
    };
  }

  if (q.includes('companion') || q.includes('rust') || q.includes('mcp') || q.includes('audit')) {
    return {
      text: 'Companion is a 19-crate Rust autonomous agent runtime with structured task contracts, multi-tier memory, MCP (JSON-RPC 2.0) tool transport, policy-enforced capability guards, human-in-the-loop approval gates, PII/secret redaction, an SSE approval dashboard, and a SHA-256 hash-chained audit log (/v1/audit/verify) passing cargo test --workspace in CI.',
      links: [{ label: 'Companion Repo', href: 'https://github.com/Rajat25022005/Companion' }],
    };
  }

  if (q.includes('codemind') || q.includes('graph') || q.includes('neo4j') || q.includes('langgraph')) {
    return {
      text: 'CodeMind is a local 5-stage codebase memory tool (with a LangGraph reasoning workflow) that indexes git commits and diffs into Neo4j + Qdrant so teams can trace why code changed, served over FastAPI WebSockets and a React/TypeScript graph UI.',
      links: [{ label: 'CodeMind Repo', href: 'https://github.com/Rajat25022005/CodeMind' }],
    };
  }

  if (q.includes('test') || q.includes('ci') || q.includes('verify') || q.includes('proof') || q.includes('chaos')) {
    return {
      text: 'All 3 flagship repositories pass live GitHub Actions CI: Nexus-chat (140/140 ExUnit tests, 11/11 billing chaos tests, 6/6 gateway chaos & 5/5 evals, 16/16 RAG unit + 6/6 evals, 0 cross-tenant leakage), Intelligent-Mail-Assistant (go test -race across 13 tested packages), and Companion (cargo test --workspace across 19 Rust crates).',
      links: [
        { label: 'Audit Report', href: 'https://github.com/Rajat25022005/Nexus-chat/blob/master/docs/production_verification_report.md' },
      ],
    };
  }

  if (q.includes('research') || q.includes('hugging') || q.includes('dataset') || q.includes('silence') || q.includes('guard')) {
    return {
      text: 'Rajat published the think-in-silence latent reasoning checkpoint and the wiki-multihop-qa-500k dataset (17.6K+ downloads) on HuggingFace, plus Prompt Guard v1 (mDeBERTa-v3 prompt-injection training & ONNX export pipeline across 16 safety datasets).',
      links: [
        { label: 'HuggingFace', href: 'https://huggingface.co/rajat5039' },
        { label: 'Prompt Guard v1', href: 'https://github.com/Rajat25022005/prompt-guard-v1' },
      ],
    };
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('availab') || q.includes('contact') || q.includes('bangalore') || q.includes('cgpa')) {
    const langs = skills[0]?.tags.join(', ');
    return {
      text: `B.E. CS (AI & ML), Chandigarh University (Expected 2027, CGPA 7.62/10.0, Class XII 81%, Class X 82%). Core languages: ${langs}. Open to 6-month internships starting Jan 2027 in Bengaluru and client-site travel.`,
      links: [
        { label: `Email ${META.email}`, href: `mailto:${META.email}` },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rajat-malik-a62876278' },
      ],
    };
  }

  const featuredTitles = projects.slice(0, 4).map((p) => p.title).join(', ');
  return {
    text: `Rajat builds production AI agent systems, multi-tenant backends, and verified billing/RAG pipelines. Top projects: ${featuredTitles}. Ask about EDSHODH LLP, nexus-billing, nexus-mail, Companion, CodeMind, verified CI/tests, or availability.`,
    links: [
      { label: 'GitHub', href: 'https://github.com/Rajat25022005' },
      { label: 'Email', href: `mailto:${META.email}` },
    ],
  };
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Quick portfolio brief for Rajat Malik. Pick a topic below or ask about his EDSHODH internship, Nexus Workplace AI, nexus-billing, nexus-mail, Companion, or verified CI tests.',
      links: [],
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed, links: [] },
      { role: 'assistant', text: reply.text, links: reply.links || [] },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000] max-md:bottom-4 max-md:right-4">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Portfolio quick brief"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', visualDuration: 0.26, bounce: 0.08 }}
            className="absolute bottom-16 right-0 w-[360px] max-h-[510px] bg-bg border border-border shadow-2xl rounded-2xl flex flex-col overflow-hidden max-md:fixed max-md:inset-x-4 max-md:bottom-20 max-md:w-auto max-md:max-h-[70vh]"
          >
            <div className="px-4 py-3.5 border-b border-border bg-cardBg flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-fg text-bg flex items-center justify-center font-display font-bold text-[0.7rem]">
                  RM
                </div>
                <div>
                  <div className="font-display text-[0.82rem] font-bold leading-tight">Portfolio Brief</div>
                  <div className="text-[0.68rem] opacity-60">Instant answers · Verified data</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close portfolio brief"
                className="w-7 h-7 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 hover:bg-cardBg transition-opacity text-lg leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[0.82rem] leading-[1.55] ${
                      msg.role === 'user'
                        ? 'bg-fg text-bg rounded-tr-sm'
                        : 'bg-cardBg border border-border rounded-tl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-border/60">
                        {msg.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                            rel={l.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                            className="text-[0.72rem] font-semibold underline underline-offset-2 text-accent hover:opacity-80"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-3.5 pb-2 pt-1 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendPrompt(chip)}
                  className="text-[0.7rem] px-2.5 py-1 rounded-full border border-border bg-cardBg hover:bg-fg hover:text-bg transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="p-3 border-t border-border flex gap-2">
              <label htmlFor="portfolio-brief-input" className="sr-only">
                Ask about Rajat Malik
              </label>
              <input
                id="portfolio-brief-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                    e.preventDefault();
                  }
                }}
                placeholder="Ask about projects, billing, tests..."
                className="flex-1 bg-cardBg border border-border rounded-full px-3.5 py-2 text-[0.82rem] focus:border-fg transition-colors"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-9 h-9 rounded-full bg-fg text-bg flex items-center justify-center font-bold text-sm hover:opacity-85 transition-opacity"
              >
                ↑
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.1 }}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close quick brief' : 'Open quick brief'}
        className="flex items-center gap-2 px-5 h-12 rounded-full bg-fg text-bg shadow-xl border border-border font-display text-[0.74rem] font-bold uppercase tracking-[0.09em]"
      >
        <span>{isOpen ? 'Close' : 'Quick Brief'}</span>
        <span aria-hidden="true">{isOpen ? '×' : '↗'}</span>
      </motion.button>
    </div>
  );
};

export default ChatBot;
