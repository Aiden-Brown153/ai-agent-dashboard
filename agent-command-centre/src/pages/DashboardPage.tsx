import { agents } from '@/lib/agentRegistry';
import { AgentCard } from '@/components/agents/AgentCard';

export function DashboardPage() {
  return (
    <div className="flex min-h-full flex-col">
      {/* Top bar */}
      <header
        className="flex items-center justify-between border-b px-8 py-5"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold"
            style={{ background: 'var(--color-accent)', color: '#000' }}
          >
            A
          </div>
          <span className="text-sm font-semibold tracking-wide" style={{ color: 'var(--color-text)' }}>
            Agent Command Centre
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center px-8 py-16">
        <div className="w-full max-w-4xl">
          {/* Heading */}
          <div className="mb-12 text-center">
            <h1 className="mb-3 text-4xl font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              What would you like to build?
            </h1>
            <p className="text-base" style={{ color: 'var(--color-text-muted)' }}>
              Choose an agent and describe what you want. It will generate runnable code instantly.
            </p>
          </div>

          {/* Agent grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
