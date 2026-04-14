import { create } from 'zustand';
import type { ChatMessage, AgentConfig } from '@/types';
import { uid, extractCode } from '@/lib/utils';

interface ChatState {
  activeAgent: AgentConfig | null;
  messages: ChatMessage[];
  isLoading: boolean;
  previewCode: string | null;

  // Actions
  setActiveAgent: (agent: AgentConfig | null) => void;
  addMessage: (role: 'user' | 'assistant', content: string, rawContent?: string) => void;
  setLoading: (loading: boolean) => void;
  setPreviewCode: (code: string | null) => void;
  sendMessage: (userInput: string) => Promise<void>;
  reset: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  activeAgent: null,
  messages: [],
  isLoading: false,
  previewCode: null,

  setActiveAgent: (agent) => {
    set({
      activeAgent: agent,
      messages: agent
        ? [
            {
              id: uid(),
              role: 'assistant',
              content: `Hey! I'm the **${agent.name}** agent. Describe what you'd like me to build and I'll generate it for you.`,
              timestamp: Date.now(),
            },
          ]
        : [],
      previewCode: null,
    });
  },

  addMessage: (role, content, rawContent) => {
    const code = rawContent ? extractCode(rawContent) : null;
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: uid(),
          role,
          content,
          rawContent,
          generatedCode: code,
          timestamp: Date.now(),
        },
      ],
    }));
  },

  setLoading: (loading) => set({ isLoading: loading }),
  setPreviewCode: (code) => set({ previewCode: code }),

  sendMessage: async (userInput: string) => {
    const { activeAgent, messages } = get();
    if (!activeAgent || !userInput.trim()) return;

    // Add user message
    get().addMessage('user', userInput.trim());
    set({ isLoading: true });

    try {
      // Build API messages from history
      const apiMessages = [...messages, { id: '', role: 'user' as const, content: userInput.trim(), timestamp: 0 }]
        .filter((m) => m.content)
        .map((m) => ({
          role: m.role,
          content: m.role === 'assistant' ? (m.rawContent || m.content) : m.content,
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: activeAgent.id,
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const code = extractCode(data.content);

      if (code) {
        set({ previewCode: code });
        get().addMessage(
          'assistant',
          'I\'ve generated your code. Check the live preview! Ask me to refine it, add features, or change the design.',
          data.content
        );
      } else {
        get().addMessage('assistant', data.content, data.content);
      }
    } catch (err) {
      get().addMessage(
        'assistant',
        'Something went wrong reaching the API. Please check your connection and try again.'
      );
    }

    set({ isLoading: false });
  },

  reset: () =>
    set({
      activeAgent: null,
      messages: [],
      isLoading: false,
      previewCode: null,
    }),
}));
