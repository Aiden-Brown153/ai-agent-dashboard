import type { ChatMessage } from '@/types';

interface Props {
  message: ChatMessage;
  agentColour: string;
}

export function MessageBubble({ message, agentColour }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      {!isUser && (
        <div
          className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
          style={{ background: `${agentColour}33`, color: agentColour }}
        >
          AI
        </div>
      )}

      {/* Bubble */}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'rounded-tr-sm'
            : 'rounded-tl-sm'
        }`}
        style={
          isUser
            ? { background: 'var(--color-surface-2)', color: 'var(--color-text)' }
            : { background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }
        }
      >
        {message.generatedCode ? (
          <span>
            {message.content}{' '}
            <span
              className="ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
              style={{ background: `${agentColour}22`, color: agentColour }}
            >
              ✦ code
            </span>
          </span>
        ) : (
          message.content
        )}
      </div>
    </div>
  );
}
