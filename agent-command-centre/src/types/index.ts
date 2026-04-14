// ─── Agent Types ─────────────────────────────────────────────

export interface AgentConfig {
  id: string;
  name: string;
  icon: string;
  colour: string;
  description: string;
  systemPrompt: string;
  outputType: 'html' | 'react' | 'svg';
  maxTokens: number;
}

// ─── Chat Types ──────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  rawContent?: string;
  generatedCode?: string | null;
  timestamp: number;
}

export interface Conversation {
  id: string;
  agentId: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

// ─── Project Types ───────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  agentId: string;
  conversationId: string;
  latestCode: string | null;
  createdAt: number;
  updatedAt: number;
}

// ─── API Types ───────────────────────────────────────────────

export interface ChatRequest {
  agentId: string;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface ChatResponse {
  content: string;
  generatedCode: string | null;
}

export interface ApiError {
  error: string;
  code: string;
}

// ─── Auth Types ──────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  displayName: string;
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
