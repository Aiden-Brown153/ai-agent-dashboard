/**
 * Extracts generated code from an LLM response.
 * Handles fenced code blocks (```html, ```), and raw HTML fallback.
 */
export function extractCode(text: string): string | null {
  // Try ```html blocks first
  const htmlMatch = text.match(/```html\s*([\s\S]*?)```/);
  if (htmlMatch) return htmlMatch[1].trim();

  // Try any fenced block
  const codeMatch = text.match(/```[\w]*\s*([\s\S]*?)```/);
  if (codeMatch) return codeMatch[1].trim();

  // Fallback: if the whole response looks like HTML
  const trimmed = text.trim();
  if (
    trimmed.startsWith('<!DOCTYPE') ||
    trimmed.startsWith('<html') ||
    (trimmed.startsWith('<') && trimmed.endsWith('>'))
  ) {
    return trimmed;
  }

  return null;
}

/**
 * Generates a downloadable blob URL for an HTML string.
 */
export function createDownloadUrl(code: string): string {
  const blob = new Blob([code], { type: 'text/html' });
  return URL.createObjectURL(blob);
}

/**
 * Triggers a file download in the browser.
 */
export function downloadFile(code: string, filename: string): void {
  const url = createDownloadUrl(code);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

/**
 * Copies text to clipboard.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generates a unique ID for messages and conversations.
 */
export function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
