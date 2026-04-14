import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAgentById } from '@/lib/agentRegistry';
import { useChatStore } from '@/stores/chatStore';
import { ChatThread } from '@/components/chat/ChatThread';
import { ChatInput } from '@/components/chat/ChatInput';
import { LivePreview } from '@/components/preview/LivePreview';
import { PreviewToolbar } from '@/components/preview/PreviewToolbar';

export function WorkspacePage() {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { activeAgent, messages, isLoading, previewCode, setActiveAgent, sendMessage, reset } = useChatStore();

  // Divider drag state
  const [chatWidth, setChatWidth] = useState(38); // percent
  const dragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!agentId) return;
    const agent = getAgentById(agentId);
    if (!agent) { navigate('/'); return; }
    setActiveAgent(agent);
    return () => { reset(); };
  }, [agentId]); // eslint-disable-line react-hooks/exhaustive-deps

  function startDrag() {
    dragging.current = true;
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', stopDrag);
  }

  function onDrag(e: MouseEvent) {
    if (!dragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setChatWidth(Math.min(Math.max(pct, 25), 65));
  }

  function stopDrag() {
    dragging.current = false;
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', stopDrag);
  }

  if (!activeAgent) return null;

  return (
    <div className="flex h-full flex-col">
      {/* Top bar */}
      <header
        className="flex shrink-0 items-center gap-4 border-b px-5 py-3"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs transition-colors hover:bg-[var(--color-surface-2)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          All agents
        </button>

        <div className="h-4 w-px" style={{ background: 'var(--color-border)' }} />

        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg text-base"
            style={{ background: `${activeAgent.colour}22` }}
          >
            {activeAgent.icon}
          </div>
          <span className="text-sm font-semibold" style={{ color: activeAgent.colour }}>
            {activeAgent.name}
          </span>
        </div>

        <div className="ml-auto">
          <button
            onClick={() => setActiveAgent(activeAgent)}
            className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--color-surface-2)]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Start fresh
          </button>
        </div>
      </header>

      {/* Split panels */}
      <div ref={containerRef} className="flex flex-1 overflow-hidden">
        {/* Chat panel */}
        <div
          className="flex flex-col overflow-hidden"
          style={{ width: `${chatWidth}%` }}
        >
          <ChatThread messages={messages} isLoading={isLoading} agentColour={activeAgent.colour} />
          <ChatInput onSend={sendMessage} isLoading={isLoading} agentColour={activeAgent.colour} />
        </div>

        {/* Drag handle */}
        <div
          onMouseDown={startDrag}
          className="flex w-1 shrink-0 cursor-col-resize items-center justify-center transition-colors hover:bg-[var(--color-accent)]"
          style={{ background: 'var(--color-border)' }}
        />

        {/* Preview panel */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <PreviewToolbar code={previewCode} agentColour={activeAgent.colour} />
          <LivePreview code={previewCode} />
        </div>
      </div>
    </div>
  );
}
