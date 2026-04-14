import { useNavigate } from 'react-router-dom';
import type { AgentConfig } from '@/types';

interface Props {
  agent: AgentConfig;
}

export function AgentCard({ agent }: Props) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/agent/${agent.id}`)}
      className="group relative flex flex-col gap-4 rounded-2xl border p-6 text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
      style={{
        background: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at top left, ${agent.colour}18 0%, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
        style={{ background: `${agent.colour}22` }}
      >
        {agent.icon}
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1">
        <h3
          className="text-base font-semibold"
          style={{ color: agent.colour }}
        >
          {agent.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          {agent.description}
        </p>
      </div>

      {/* Arrow */}
      <div
        className="mt-auto flex items-center gap-1 text-xs font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ color: agent.colour }}
      >
        Launch agent
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}
