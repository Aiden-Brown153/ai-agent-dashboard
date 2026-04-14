import { useRef, useState, type KeyboardEvent } from 'react';

interface Props {
  onSend: (value: string) => void;
  isLoading: boolean;
  agentColour: string;
}

export function ChatInput({ onSend, isLoading, agentColour }: Props) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInput() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }

  return (
    <div
      className="flex items-end gap-2 border-t px-4 py-3"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        disabled={isLoading}
        placeholder="Describe what you want to build..."
        rows={1}
        className="flex-1 resize-none rounded-xl px-4 py-3 text-sm outline-none placeholder:text-[var(--color-text-muted)] disabled:opacity-50"
        style={{
          background: 'var(--color-surface-2)',
          color: 'var(--color-text)',
          border: '1px solid var(--color-border)',
          fontFamily: 'var(--font-sans)',
          lineHeight: '1.5',
        }}
      />
      <button
        onClick={handleSend}
        disabled={!value.trim() || isLoading}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-150 disabled:opacity-40"
        style={{ background: agentColour, color: '#000' }}
        aria-label="Send message"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
