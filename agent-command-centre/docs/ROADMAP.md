# Agent Command Centre: Development Roadmap

## Phase 1: Foundation (Week 1)

**Goal:** Working full-stack app with chat, preview, and one agent.

### Tasks

1. **Project bootstrap**
   - Initialise React + Vite + TypeScript project from scaffold
   - Configure Tailwind v4 with custom dark theme tokens
   - Set up path aliases, ESLint, Prettier
   - Wire up Vite dev proxy to Express backend

2. **Backend API**
   - Express server with `/api/chat` endpoint (done in scaffold)
   - Anthropic SDK integration with proper error handling
   - Zod request validation
   - Rate limiting (20 req/min default)
   - `/api/agents` endpoint for dynamic agent list

3. **Core frontend components**
   - `<AgentDashboard />`: grid of agent cards from registry
   - `<AgentWorkspace />`: split-panel layout (chat + preview)
   - `<ChatThread />`: message list with auto-scroll
   - `<ChatInput />`: auto-resizing textarea with send
   - `<LivePreview />`: sandboxed iframe rendering generated code
   - `<PreviewToolbar />`: copy, download, fullscreen controls
   - `<ResizablePanel />`: draggable divider between chat and preview

4. **State management**
   - Zustand stores for chat, agents, and UI state
   - Message history per agent session
   - Preview code state synced with latest generation

5. **Code extraction and preview pipeline**
   - Extract fenced code blocks from API responses
   - Inject into iframe via `srcDoc`
   - Handle extraction failures gracefully with user feedback

### Definition of Done
- User can select an agent, send a prompt, receive generated code, and see it live in the preview panel.


## Phase 2: Polish and Multi-Agent (Week 2)

**Goal:** All six agents working, project persistence, and export.

### Tasks

1. **Agent registry completion**
   - Tune system prompts for each of the six agents
   - Test output quality across diverse prompts per agent
   - Add agent-specific example prompts (shown as chips in empty state)

2. **Project persistence**
   - SQLite database schema: users, projects, conversations, messages
   - Save/load conversations per agent session
   - Project list sidebar with rename, delete, duplicate
   - Auto-save on each new message

3. **Export system**
   - Download generated code as `.html` file
   - Copy code to clipboard with toast confirmation
   - "Open in new tab" for full-screen preview
   - ZIP export for multi-file outputs (future-proofed)

4. **Conversational refinement**
   - Maintain full conversation context across turns
   - "Start fresh" button to reset without leaving agent
   - Highlight which messages produced code (badge/indicator)

5. **UI polish**
   - Loading states with animated skeleton screens
   - Error states with retry actions
   - Empty states with suggested prompts per agent
   - Keyboard shortcuts (Enter to send, Escape to go back, Cmd+K for search)
   - Toast notifications for copy/download/error
   - Responsive layout for tablet and mobile


## Phase 3: Authentication and Multi-User (Week 3)

**Goal:** User accounts, saved projects, and protected API access.

### Tasks

1. **Authentication**
   - Passport.js with local strategy (email + password)
   - Session management with express-session
   - Login, register, and forgot password pages
   - Optional: Google/GitHub OAuth

2. **User-scoped data**
   - All projects and conversations tied to user ID
   - API routes protected with auth middleware
   - User settings page (display name, preferred agents, theme)

3. **API key management**
   - Users can optionally provide their own Anthropic API key
   - Encrypted storage for user API keys
   - Fallback to server key if user key not provided
   - Usage tracking per user


## Phase 4: Advanced Features (Week 4+)

**Goal:** Plugin system, deployment, and power-user features.

### Tasks

1. **Plugin architecture for agents**
   - JSON/YAML agent definition format
   - "Create custom agent" UI with system prompt editor
   - Agent sharing (export/import configs)
   - Agent performance metrics (success rate, avg tokens)

2. **Enhanced preview**
   - Multi-file project support (HTML + separate CSS + JS)
   - Console output panel (capture iframe console.log)
   - Device frame previews (phone, tablet, desktop)
   - Version history slider (scrub through iterations)

3. **Collaboration (stretch)**
   - WebSocket-based real-time updates
   - Share project via link
   - Comment on specific code lines

4. **Deployment**
   - Vercel frontend deployment config
   - Railway/Fly.io backend deployment
   - CI/CD with GitHub Actions (lint, test, build, deploy)
   - Environment variable management
   - Health check endpoint monitoring


## Claude Code Workflow

When working on this project with Claude Code, use the following approach.

**Starting a session:**
```
cd agent-command-centre
claude
```

Claude Code will read `CLAUDE.md` automatically and understand the project context, conventions, and architecture.

**Example prompts for Claude Code:**
- "Build out the AgentDashboard component with the grid layout from the design"
- "Create the Express backend with the /api/chat endpoint and Anthropic SDK integration"
- "Add SQLite persistence for projects and conversations"
- "Write Vitest tests for the code extraction utility"
- "Set up Playwright e2e tests for the agent workflow"
- "Add a custom agent creation form with system prompt editor"
- "Deploy the frontend to Vercel and backend to Railway"

**Using checkpoints:**
Before major changes, Claude Code will automatically checkpoint. Use `Esc Esc` or `/rewind` to roll back if a change does not work out.

**Using subagents:**
For parallel work, Claude Code can spin up subagents. For example, one agent building the backend API while another builds the frontend components simultaneously.
