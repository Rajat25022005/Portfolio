export const projects = [
  {
    id: 1,
    title: 'Nexus Workplace AI',
    tagline: 'Multi-tenant AI & billing',
    description: 'Live 6-microservice multi-tenant AI platform with Hybrid RAG (bge-m3 + Qdrant), 5-provider LLM routing with circuit breakers, and a GAAP double-entry usage billing ledger verified across 11/11 chaos tests and 140/140 ExUnit tests.',
    category: 'fullstack',
    featured: true,
    tags: ['Go', 'Python', 'Elixir', 'PostgreSQL', 'Qdrant'],
    links: {
      github: 'https://github.com/Rajat25022005/Nexus-chat',
      live: 'https://www.nexusainow.online'
    }
  },
  {
    id: 2,
    title: 'Intelligent Mail Assistant',
    tagline: 'Go OAuth email triage',
    description: 'Multi-tenant Go email triage & drafting microservice (nexus-mail) integrated with Nexus-chat, Gmail OAuth 2.0 webhooks, Google Calendar FreeBusy, PostgreSQL RLS, prompt-injection checks, and draft-first human approval gates.',
    category: 'agents',
    featured: true,
    tags: ['Go', 'PostgreSQL RLS', 'gRPC', 'OAuth 2.0', 'HITL'],
    links: {
      github: 'https://github.com/Rajat25022005/Intelligent-Mail-Assistant'
    }
  },
  {
    id: 3,
    title: 'Companion',
    tagline: '19-crate Rust agent runtime',
    description: 'Modular 19-crate Rust autonomous agent runtime with structured task contracts, multi-tier memory, MCP (JSON-RPC 2.0) tool transport, human-in-the-loop approval gates, PII redaction, and SHA-256 hash-chained audit logs.',
    category: 'agents',
    featured: true,
    tags: ['Rust', 'PostgreSQL', 'MCP', 'HITL', 'Audit Log'],
    links: {
      github: 'https://github.com/Rajat25022005/Companion'
    }
  },
  {
    id: 4,
    title: 'CodeMind',
    tagline: 'Hybrid graph code memory',
    description: 'Local codebase memory & Q&A engine combining a 5-stage agentic pipeline (LangGraph reasoning workflow), Tree-sitter parsing, Neo4j + Qdrant hybrid retrieval, FastAPI WebSockets, and a React/TypeScript graph UI.',
    category: 'fullstack',
    featured: true,
    tags: ['Python', 'FastAPI', 'LangGraph', 'Neo4j', 'Qdrant'],
    links: {
      github: 'https://github.com/Rajat25022005/CodeMind'
    }
  },
  {
    id: 5,
    title: 'Think-in-Silence',
    tagline: 'Latent JEPA · 17.6K downloads',
    description: 'Latent-space reasoning architecture trained without chain-of-thought tokens using a JEPA objective. Published model checkpoint and 500K-pair multi-hop QA dataset (17.6K+ downloads) on HuggingFace.',
    category: 'research',
    featured: true,
    tags: ['Python', 'PyTorch', 'Latent Space', 'HuggingFace'],
    links: {
      github: 'https://github.com/Rajat25022005/think-in-silence',
      live: 'https://huggingface.co/rajat5039'
    }
  },
  {
    id: 6,
    title: 'Prompt-Guard-v1',
    tagline: 'mDeBERTa security classifier',
    description: 'Prompt-injection and jailbreak detection training and ONNX export pipeline built on microsoft/mdeberta-v3-base across 16 safety datasets.',
    category: 'agents',
    featured: true,
    tags: ['Python', 'mDeBERTa-v3', 'LLM Security', 'ONNX'],
    links: {
      github: 'https://github.com/Rajat25022005/prompt-guard-v1'
    }
  },
  {
    id: 7,
    title: 'ONEIROS',
    tagline: 'Persistent memory reasoning',
    description: 'A continuously reasoning AI architecture exploring persistent cross-session memory and background consolidation.',
    category: 'research',
    featured: false,
    tags: ['Python', 'Continuous Reasoning', 'Memory'],
    links: {
      github: 'https://github.com/Rajat25022005/ONEIROS'
    }
  },
  {
    id: 8,
    title: 'Silent-Bridge',
    tagline: 'Bidirectional latent reasoning',
    description: 'Bidirectional latent-space reasoning experiment meeting at a learned midpoint with training-only backward pass.',
    category: 'research',
    featured: false,
    tags: ['Python', 'Latent Space', 'Deep Learning'],
    links: {
      github: 'https://github.com/Rajat25022005/Silent-Bridge'
    }
  },
  {
    id: 9,
    title: 'Self-supervised-text-JEPA',
    tagline: 'Text JEPA encoders',
    description: 'Research implementation of Joint Embedding Predictive Architectures (JEPA) for text using momentum teacher-student encoders.',
    category: 'research',
    featured: false,
    tags: ['Python', 'JEPA', 'SSL'],
    links: {
      github: 'https://github.com/Rajat25022005/self-supervised-text-jepa'
    }
  },
  {
    id: 10,
    title: 'Hybrid-MoE-7B',
    tagline: 'Dense & sparse MoE routing',
    description: 'Hybrid Mixture-of-Experts language model architecture combining dense and sparse expert routing.',
    category: 'research',
    featured: false,
    tags: ['Python', 'MoE', 'LLM Architecture'],
    links: {
      github: 'https://github.com/Rajat25022005/hybrid-moe-7b'
    }
  },
  {
    id: 11,
    title: 'Agent-Kit',
    tagline: '66+ modular agent skills',
    description: 'Open collection of 66+ modular agent skill definitions and templates across 16 domains.',
    category: 'agents',
    featured: false,
    tags: ['Agent Skills', 'Modular AI', 'Documentation'],
    links: {
      github: 'https://github.com/Rajat25022005/Agent-Kit'
    }
  },
  {
    id: 12,
    title: 'RAG FAQ Chatbot',
    tagline: 'Local FAISS & Ollama RAG',
    description: 'Private, local chatbot powered by FAISS RAG and Ollama with a Python Flask backend and vanilla JS frontend.',
    category: 'fullstack',
    featured: false,
    tags: ['Python', 'Flask', 'FAISS', 'Ollama'],
    links: {
      github: 'https://github.com/Rajat25022005/RAG_faq_chatbot'
    }
  }
];
