import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/types';
import { MessageBubble } from './MessageBubble';

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
  agentColour: string;
}

export function ChatThread({ messages, isLoading, agentColour }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} agentColour={agentColour} />
      ))}

      {isLoading && (
        <div className="flex gap-3">
          <div
            className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            style={{ background: `${agentColour}33`, color: agentColour }}
          >
            AI
          </div>
          <div
            className="flex items-center gap-1 rounded-2xl rounded-tl-sm px-4 py-3"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
          >
            <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: agentColour, animationDelay: '0ms' }} />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: agentColour, animationDelay: '150ms' }} />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: agentColour, animationDelay: '300ms' }} />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
