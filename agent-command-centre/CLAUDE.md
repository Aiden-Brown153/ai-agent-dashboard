# Agent Command Centre

## Project Overview

A web application that provides a dashboard to launch and manage specialised AI agents for building websites, apps, games, dashboards, animations, and email templates. Each agent communicates with the Anthropic API, generates runnable HTML/CSS/JS code, and renders live previews inline.

## Architecture

### Tech Stack

- **Frontend:** React 18+ with Vite, TypeScript, Tailwind CSS v4
- **Backend:** Node.js with Express, TypeScript
- **Database:** SQLite via better-sqlite3 (local dev), PostgreSQL (production)
- **Auth:** Passport.js with session-based auth (local strategy + optional OAuth)
- **State:** Zustand for client state management
- **API:** Anthropic Messages API (claude-sonnet-4-20250514)
- **Testing:** Vitest (unit), Playwright (e2e)

### Directory Layout

```
src/
  components/
    agents/       # Agent cards, agent config panels, agent registry
    chat/         # Message bubbles, input bar, conversation thread
    preview/      # Live preview iframe, code viewer, export controls
    layout/       # Shell, sidebar, top bar, resizable panels
    common/       # Buttons, modals, loaders, badges
  hooks/          # useAgent, useChat, usePreview, useAuth custom hooks
  lib/            # Utility functions, code extraction, formatting
  api/            # API route handlers, Anthropic client wrapper
  stores/         # Zustand stores (agents, chat, auth, projects)
  types/          # TypeScript interfaces and type definitions
```

### Key Design Decisions

- API keys are stored server-side only; the frontend proxies requests through `/api/chat`
- Each agent has a dedicated system prompt optimised for its output type
- Agents are defined as config objects in a registry, making it trivial to add new ones
- The preview iframe uses `sandbox="allow-scripts allow-modals"` for safety
- Conversation history is maintained per-agent session for iterative refinement
- Projects (saved agent sessions with generated code) persist to the database

## Conventions

### Code Style

- UK English in all user-facing copy and comments
- Never use em dashes or en dashes as punctuation; use commas, colons, or restructured sentences
- Functional components with hooks throughout; no class components
- Named exports for components; default export only for page-level routes
- All component files use PascalCase; all utility files use camelCase
- Destructure props in function signatures
- Prefer early returns over nested conditionals

### TypeScript

- Strict mode enabled
- Interface over type for object shapes
- Explicit return types on exported functions
- No `any` except in third-party type gaps (documented with TODO)

### Styling

- Tailwind utility classes as default
- Custom CSS only for animations and complex effects
- Dark theme as default; design tokens in Tailwind config
- Font stack: DM Sans (body), JetBrains Mono (code)

### API & Backend

- All API routes prefixed with `/api/`
- Error responses use `{ error: string, code: string }` shape
- Request validation with Zod schemas
- Rate limiting on `/api/chat` endpoint
- API key loaded from `ANTHROPIC_API_KEY` env variable

### Git

- Conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`
- Feature branches off `main`
- Squash merge to main

## Agent Registry

Each agent is a config object with the following shape:

```typescript
interface AgentConfig {
  id: string;
  name: string;
  icon: string;
  colour: string;        // UK spelling
  description: string;
  systemPrompt: string;
  outputType: 'html' | 'react' | 'svg';
  maxTokens: number;
}
```

Current agents: website-builder, app-builder, game-builder, dashboard-builder, animation-studio, email-template.

## Common Tasks

### Adding a new agent

1. Create a config object in `src/lib/agentRegistry.ts`
2. Define its system prompt (must instruct model to return code in fenced blocks)
3. The dashboard and agent workspace pick it up automatically from the registry

### Running locally

```bash
npm install
cp .env.example .env          # Add your ANTHROPIC_API_KEY
npm run dev                    # Starts Vite dev server + Express backend
```

### Running tests

```bash
npm run test                   # Vitest unit tests
npm run test:e2e               # Playwright end-to-end tests
```

### Deploying

Target: Vercel (frontend) + Railway or Fly.io (backend), or a single deploy on Railway.

## Known Limitations / TODOs

- Preview iframe cannot access parent DOM (by design, for security)
- No real-time collaboration yet (future: WebSockets)
- Agent output is single-file HTML only; multi-file projects are a Phase 3 goal
- No usage metering or billing; assumed single-user for now
