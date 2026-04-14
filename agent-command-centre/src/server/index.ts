import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { agents } from '../lib/agentRegistry.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ───────────────────────────────────────────────

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20,             // 20 requests per minute
  message: { error: 'Too many requests. Please slow down.', code: 'RATE_LIMIT' },
});

// ─── Anthropic Client ────────────────────────────────────────

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ─── Validation ──────────────────────────────────────────────

const chatRequestSchema = z.object({
  agentId: z.string(),
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().min(1).max(50000),
    })
  ).min(1).max(100),
});

// ─── Routes ──────────────────────────────────────────────────

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/chat', chatLimiter, async (req, res) => {
  try {
    // Validate request body
    const parsed = chatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid request body.',
        code: 'VALIDATION_ERROR',
      });
      return;
    }

    const { agentId, messages } = parsed.data;

    // Find agent config
    const agent = agents.find((a) => a.id === agentId);
    if (!agent) {
      res.status(404).json({
        error: `Agent "${agentId}" not found.`,
        code: 'AGENT_NOT_FOUND',
      });
      return;
    }

    // Call Anthropic API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: agent.maxTokens,
      system: agent.systemPrompt,
      messages,
    });

    const content = response.content
      .map((block) => (block.type === 'text' ? block.text : ''))
      .join('\n');

    res.json({ content });
  } catch (err: unknown) {
    console.error('[/api/chat] Error:', err);

    if (err instanceof Anthropic.APIError) {
      res.status(err.status || 500).json({
        error: err.message,
        code: 'ANTHROPIC_API_ERROR',
      });
      return;
    }

    res.status(500).json({
      error: 'Internal server error.',
      code: 'INTERNAL_ERROR',
    });
  }
});

// ─── Agent list (public) ─────────────────────────────────────

app.get('/api/agents', (_req, res) => {
  const publicAgents = agents.map(({ systemPrompt: _sp, ...rest }) => rest);
  res.json({ agents: publicAgents });
});

// ─── Start ───────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`[server] Agent Command Centre API running on port ${PORT}`);
});

export default app;
