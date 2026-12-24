# Portfolio AI Chat Proxy (Cloudflare Worker)

Secure, zero-cost Cloudflare Worker proxy for the portfolio AI chatbox using Groq (`qwen/qwen3.8-27b` with automatic fallback to `openai/gpt-oss-20b`), with:
- Server-side `GROQ_API_KEY` secret (never exposed in frontend JavaScript)
- Strict `Origin` CORS allowlist (`rajatmalik.online`, Firebase preview URLs, local dev)
- Per-IP rate limiting (15 requests / minute)
- Server-enforced verified system prompt and input sanitization

## Deploy in 3 commands

```bash
cd chat-worker
npx wrangler login
npx wrangler secret put GROQ_API_KEY
npx wrangler deploy
```

After deploying, Wrangler prints your Worker URL (e.g., `https://rajat-portfolio-chat.<your-subdomain>.workers.dev`).

Add that URL as a GitHub Repository Variable (`VITE_CHAT_API_URL`) in **Settings → Secrets and variables → Actions → Variables**:

```
VITE_CHAT_API_URL=https://rajat-portfolio-chat.<your-subdomain>.workers.dev/api/chat
```

Then push to `main` (or re-run the Firebase Hosting workflow) and your portfolio chatbox switches automatically to live Groq AI.
