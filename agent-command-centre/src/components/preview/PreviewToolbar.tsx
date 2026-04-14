import { useState } from 'react';
import { copyToClipboard, downloadFile } from '@/lib/utils';

interface Props {
  code: string | null;
  agentColour: string;
}

export function PreviewToolbar({ code, agentColour }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!code) return;
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleDownload() {
    if (!code) return;
    downloadFile(code, 'output.html');
  }

  function handleOpenTab() {
    if (!code) return;
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  }

  const btnClass =
    'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40';

  return (
    <div
      className="flex items-center justify-between border-b px-4 py-2"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
        Live Preview
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={handleCopy}
          disabled={!code}
          className={btnClass}
          style={{ color: copied ? agentColour : 'var(--color-text-muted)' }}
        >
          {copied ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
              Copied
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              Copy
            </>
          )}
        </button>
        <button
          onClick={handleDownload}
          disabled={!code}
          className={btnClass}
          style={{ color: 'var(--color-text-muted)' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download
        </button>
        <button
          onClick={handleOpenTab}
          disabled={!code}
          className={btnClass}
          style={{ color: 'var(--color-text-muted)' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          Open
        </button>
      </div>
    </div>
  );
}
