import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  if (!content) return null;

  // Process lines
  const lines = content.split('\n');

  return (
    <div className="space-y-4 text-gray-300 font-sans text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        // Empty lines
        if (!trimmed) return <div key={idx} className="h-2" />;

        // Headers
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="text-xl font-display font-bold text-brand-primary uppercase mt-4 mb-2 tracking-tight">
              {trimmed.replace('### ', '')}
            </h3>
          );
        }
        if (trimmed.startsWith('#### ')) {
          return (
            <h4 key={idx} className="text-base font-display font-bold text-white uppercase mt-3 mb-1.5 tracking-wide">
              {trimmed.replace('#### ', '')}
            </h4>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={idx} className="text-2xl font-display font-bold text-brand-primary uppercase mt-5 mb-3 tracking-tight">
              {trimmed.replace('## ', '')}
            </h2>
          );
        }

        // Bullet lists
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          const rawText = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2.5 ml-3 my-1">
              <span className="text-brand-primary text-sm mt-1">•</span>
              <span dangerouslySetInnerHTML={{ __html: parseBold(rawText) }} />
            </div>
          );
        }

        // Numbered lists
        if (/^\d+\.\s/.test(trimmed)) {
          const match = trimmed.match(/^(\d+)\.\s(.*)/);
          if (match) {
            const num = match[1];
            const rawText = match[2];
            return (
              <div key={idx} className="flex items-start gap-2 ml-3 my-1">
                <span className="text-brand-secondary font-display font-bold text-xs mt-1.5 mr-1">{num}.</span>
                <span dangerouslySetInnerHTML={{ __html: parseBold(rawText) }} />
              </div>
            );
          }
        }

        // Standard Paragraph
        return (
          <p key={idx} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: parseBold(trimmed) }} />
        );
      })}
    </div>
  );
};

// Simple helper to parse **bold** text to HTML
function parseBold(text: string): string {
  let result = text;
  // Replace **bold** with <strong>bold</strong>
  const boldRegex = /\*\*(.*?)\*\*/g;
  result = result.replace(boldRegex, '<strong class="text-white font-semibold">$1</strong>');
  
  // Replace `code` with styled code span
  const codeRegex = /`(.*?)`/g;
  result = result.replace(codeRegex, '<code class="bg-zinc-800 text-brand-primary px-1.5 py-0.5 rounded font-mono text-xs">$1</code>');
  
  return result;
}
