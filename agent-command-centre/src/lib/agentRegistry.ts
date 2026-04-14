import type { AgentConfig } from '@/types';

/**
 * Agent Registry
 *
 * Add new agents here. The dashboard and workspace components
 * consume this registry automatically. Each agent needs a unique id,
 * a system prompt that instructs the model to return fenced code blocks,
 * and metadata for the UI.
 */

export const agents: AgentConfig[] = [
  {
    id: 'website-builder',
    name: 'Website Builder',
    icon: '🌐',
    colour: '#00E5A0',
    description: 'Creates responsive websites, landing pages, and portfolios with modern design.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert web developer specialising in beautiful, responsive websites. When the user describes a website, generate complete HTML/CSS/JS code. Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Include inline CSS and JS. Use Google Fonts for distinctive typography. Make it visually polished, responsive, and production-quality. Do not include any explanation outside the code block.`,
  },
  {
    id: 'app-builder',
    name: 'App Builder',
    icon: '📱',
    colour: '#7B61FF',
    description: 'Builds interactive web applications, tools, and utilities.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert application developer. When the user describes an app, generate complete HTML/CSS/JS code for it. Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Include all logic inline. Make it functional, interactive, and beautifully designed. Use Google Fonts. Do not include any explanation outside the code block.`,
  },
  {
    id: 'game-builder',
    name: 'Game Builder',
    icon: '🎮',
    colour: '#FF6B6B',
    description: 'Creates browser-based games with Canvas or DOM manipulation.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert game developer. When the user describes a game, generate complete HTML/CSS/JS code using Canvas API or DOM manipulation. Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Include all game logic inline. Make it fun, polished, and playable. Do not include any explanation outside the code block.`,
  },
  {
    id: 'dashboard-builder',
    name: 'Dashboard Builder',
    icon: '📊',
    colour: '#FFB800',
    description: 'Creates data dashboards, charts, and admin panels.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert dashboard/UI developer. When the user describes a dashboard, generate complete HTML/CSS/JS code with charts (use Chart.js from CDN), tables, and interactive widgets. Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Include all data and logic inline. Make it professional and data-rich. Do not include any explanation outside the code block.`,
  },
  {
    id: 'animation-studio',
    name: 'Animation Studio',
    icon: '✨',
    colour: '#FF61DC',
    description: 'Creates CSS/JS animations, SVG art, and visual effects.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert creative coder and animator. When the user describes an animation or visual effect, generate complete HTML/CSS/JS code with stunning animations using CSS, JS, Canvas, or SVG. Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Make it visually spectacular. Do not include any explanation outside the code block.`,
  },
  {
    id: 'email-template',
    name: 'Email Template',
    icon: '✉️',
    colour: '#00B4D8',
    description: 'Creates responsive HTML email templates compatible with all clients.',
    outputType: 'html',
    maxTokens: 8000,
    systemPrompt: `You are an expert email template developer. When the user describes an email, generate complete HTML email code using tables for layout (email-compatible). Always respond with ONLY the full HTML code wrapped in \`\`\`html code blocks. Use inline styles only. Make it professional and email-client compatible. Do not include any explanation outside the code block.`,
  },
];

export function getAgentById(id: string): AgentConfig | undefined {
  return agents.find((a) => a.id === id);
}

export function getAgentColours(): Record<string, string> {
  return Object.fromEntries(agents.map((a) => [a.id, a.colour]));
}
