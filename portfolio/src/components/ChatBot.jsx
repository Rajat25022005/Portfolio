import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { experience } from '../data/experience';
import { META } from '../data/constants';
import LiquidGlassButton from './LiquidGlassButton';

const CHAT_API_URL = (import.meta.env.VITE_CHAT_API_URL || '').trim();

const QUICK_PROMPTS = [
  'EDSHODH internship',
  'Nexus & billing ledger',
  'Verified tests & CI',
  'Stack & availability',
];

function answerLocalFallback(raw) {
  const q = raw.toLowerCase().trim();

  if (/^(hi|hello|hey|yo|sup|hola|greetings)\b/.test(q) || q.includes('who are you')) {
    return {
      text: "Hello! I'm Rajat Malik's portfolio assistant. Ask me about his EDSHODH LLP internship, Nexus Workplace AI (billing ledger & Hybrid RAG), Intelligent Mail Assistant (Go + RLS), Companion (19-crate Rust runtime), CI verification suites, or Jan 2027 availability.",
      links: [
        { label: 'GitHub', href: 'https://github.com/Rajat25022005' },
        { label: 'Live: Nexus AI', href: 'https://www.nexusainow.online' },
      ],
    };
  }

  if (q.includes('hire') || q.includes('why') || q.includes('about rajat') || q.includes('summary') || q.includes('fde') || q.includes('cleartax')) {
    return {
      text: 'Rajat is a final-year CS (AI & ML) engineer who ships production multi-tenant AI systems across Go, Rust, Python, and Elixir with verified CI/chaos tests. He completed a 6-month AI/backend internship at EDSHODH LLP (cutting local LLM latency 80%) and is available for 6-month Bengaluru / client-site internships starting Jan 2027.',
      links: [
        { label: 'GitHub Profile', href: 'https://github.com/Rajat25022005' },
        { label: `Email ${META.email}`, href: `mailto:${META.email}` },
      ],
    };
  }

  if (q.includes('edshodh') || q.includes('intern') || q.includes('experience') || q.includes('work') || q.includes('latency') || q.includes('ollama') || q.includes('gguf')) {
    const exp = experience[0];
    return {
      text: `At ${exp.company} (${exp.period}, ${exp.role}), Rajat owned an internal LangChain automation pipeline end to end, exposed an email reply service as an MCP server, built on-device Flask REST APIs with OAuth 2.0 and audit logging, and cut local LLM latency by 80% (2.0 s to 400 ms) using GGUF quantization and Ollama.`,
      links: [{ label: 'GitHub Profile', href: 'https://github.com/Rajat25022005' }],
    };
  }

  if (q.includes('billing') || q.includes('ledger') || q.includes('finance') || q.includes('nexus') || q.includes('stripe') || q.includes('elixir') || q.includes('bigquery') || q.includes('rag')) {
    return {
      text: 'Nexus Workplace AI is a live 6-microservice multi-tenant platform on AWS EC2 (Go, Python, Elixir, React/TS, PostgreSQL, Qdrant, BigQuery). Its nexus-billing service implements a GAAP double-entry ledger schema, idempotent Stripe webhook handling, SHA-256 audit hash chaining, and BigQuery WAL metering — verified across 11/11 chaos tests with 0 unbalanced ledgers and 0 token discrepancies.',
      links: [
        { label: 'Live App', href: 'https://www.nexusainow.online' },
        { label: 'Nexus-chat Repo', href: 'https://github.com/Rajat25022005/Nexus-chat' },
      ],
    };
  }

  if (q.includes('mail') || q.includes('email') || q.includes('gmail') || q.includes('rls') || q.includes('hitl') || q.includes('oauth') || q.includes('go')) {
    return {
      text: 'Intelligent Mail Assistant (nexus-mail) is a 4,300+ LOC multi-tenant Go email triage and drafting microservice integrated with Nexus-chat, Gmail OAuth 2.0 webhooks, and Google Calendar FreeBusy scheduling. It isolates tenant data via PostgreSQL Row-Level Security (RLS) and enforces draft-first human approval, prompt-injection detection, and private RAG redaction — passing go test -race across 13 tested packages in CI.',
      links: [{ label: 'Intelligent-Mail-Assistant', href: 'https://github.com/Rajat25022005/Intelligent-Mail-Assistant' }],
    };
  }

  if (q.includes('companion') || q.includes('rust') || q.includes('mcp') || q.includes('audit') || q.includes('crate')) {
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

  if (q.includes('research') || q.includes('hugging') || q.includes('dataset') || q.includes('silence') || q.includes('guard') || q.includes('jepa') || q.includes('moe') || q.includes('oneiros')) {
    return {
      text: 'Rajat published the think-in-silence latent reasoning checkpoint and the wiki-multihop-qa-500k dataset (17.6K+ downloads) on HuggingFace, plus Prompt Guard v1 (mDeBERTa-v3 prompt-injection training & ONNX export pipeline across 16 safety datasets) and JEPA/MoE experiments.',
      links: [
        { label: 'HuggingFace', href: 'https://huggingface.co/rajat5039' },
        { label: 'Prompt Guard v1', href: 'https://github.com/Rajat25022005/prompt-guard-v1' },
      ],
    };
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('python') || q.includes('availab') || q.includes('contact') || q.includes('bangalore') || q.includes('bengaluru') || q.includes('cgpa') || q.includes('education') || q.includes('college')) {
    const langs = skills[0]?.tags.join(', ');
    return {
      text: `B.E. CS (AI & ML), Chandigarh University (Expected 2027, CGPA 7.62/10.0, Class XII 81%, Class X 82%). Core languages: ${langs}. Open to 6-month internships starting Jan 2027 in Bengaluru and client-site travel.`,
      links: [
        { label: `Email ${META.email}`, href: `mailto:${META.email}` },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rajat-malik-a62876278' },
      ],
    };
  }

  // Match any of the 12 projects by title or tag
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.title.toLowerCase()) ||
      p.tags.some((t) => t.length >= 3 && q.includes(t.toLowerCase()))
  );
  if (matchedProject) {
    const projectLinks = [];
    if (matchedProject.links?.live) projectLinks.push({ label: 'Live App', href: matchedProject.links.live });
    if (matchedProject.links?.github) projectLinks.push({ label: `${matchedProject.title} Repo`, href: matchedProject.links.github });
    return {
      text: `${matchedProject.title}: ${matchedProject.description}`,
      links: projectLinks,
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
      text: CHAT_API_URL
        ? "Hi! Ask me anything about Rajat Malik's production systems, EDSHODH LLP internship, Go/Rust/Python stack, or verified CI benchmarks."
        : 'Quick brief for Rajat Malik. Pick a topic below or ask about EDSHODH LLP, Nexus Workplace AI, nexus-billing, nexus-mail, Companion, or verified CI tests.',
      links: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const sendPrompt = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const nextUserMsg = { role: 'user', text: trimmed, links: [] };
    const updatedHistory = [...messages, nextUserMsg];
    setMessages(updatedHistory);
    setInput('');

    if (!CHAT_API_URL) {
      const reply = answerLocalFallback(trimmed);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: reply.text, links: reply.links || [] },
      ]);
      return;
    }

    setIsLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: updatedHistory
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.text })),
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      if (!data?.reply) {
        throw new Error('Empty reply');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
          links: Array.isArray(data.links) ? data.links : [],
        },
      ]);
    } catch {
      const fallback = answerLocalFallback(trimmed);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: fallback.text, links: fallback.links || [] },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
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
            aria-label="Portfolio AI assistant"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: 'spring', visualDuration: 0.25, bounce: 0.06 }}
            className="absolute bottom-16 right-0 w-[370px] max-h-[520px] glass-dock rounded-3xl flex flex-col overflow-hidden max-md:fixed max-md:inset-x-4 max-md:bottom-20 max-md:w-auto max-md:max-h-[70vh]"
          >
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full glass-bubble-primary flex items-center justify-center font-display font-bold text-[0.72rem] text-bg">
                  RM
                </div>
                <div>
                  <div className="font-display text-[0.85rem] font-bold leading-tight">
                    {CHAT_API_URL ? 'Portfolio AI' : 'Portfolio Brief'}
                  </div>
                  <div className="text-[0.7rem] text-fg2">
                    {CHAT_API_URL ? 'Llama 3.3 70B · Secure proxy' : 'Instant answers · Verified data'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close portfolio assistant"
                className="w-8 h-8 rounded-full flex items-center justify-center text-fg2 hover:text-fg hover:bg-cardBg transition-colors text-lg leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] px-4 py-2.5 rounded-2xl text-[0.83rem] leading-[1.58] ${
                      msg.role === 'user'
                        ? 'glass-bubble-primary text-bg rounded-tr-sm'
                        : 'bg-cardBg border border-border rounded-tl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 mt-2.5 pt-2 border-t border-border">
                        {msg.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                            rel={l.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                            className="text-[0.74rem] font-semibold underline underline-offset-2 text-accent hover:opacity-80"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start">
                  <div className="px-4 py-2.5 rounded-2xl rounded-tl-sm bg-cardBg border border-border text-[0.8rem] text-fg2 font-mono">
                    Thinking...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 pb-2.5 pt-1 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendPrompt(chip)}
                  className="glass-bubble text-[0.71rem] font-medium px-3 py-1.5 disabled:opacity-50"
                >
                  <span className="relative z-10">{chip}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="p-3.5 border-t border-border flex gap-2">
              <label htmlFor="portfolio-brief-input" className="sr-only">
                Ask about Rajat Malik
              </label>
              <input
                id="portfolio-brief-input"
                type="text"
                value={input}
                disabled={isLoading}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                    e.preventDefault();
                  }
                }}
                placeholder="Ask about projects, billing, tests..."
                className="flex-1 bg-cardBg border border-border rounded-full px-4 py-2 text-[0.83rem] focus:border-accent transition-colors disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send question"
                className="w-9 h-9 rounded-full glass-bubble-primary text-bg flex items-center justify-center font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-45"
              >
                ↑
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <LiquidGlassButton
        onClick={() => setIsOpen((v) => !v)}
        variant="glass"
        size="md"
        ariaExpanded={isOpen}
        ariaLabel={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className="shadow-2xl"
      >
        <span>{isOpen ? 'Close' : CHAT_API_URL ? 'Ask AI' : 'Quick Brief'}</span>
        <span aria-hidden="true">{isOpen ? '×' : '↗'}</span>
      </LiquidGlassButton>
    </div>
  );
};

export default ChatBot;
