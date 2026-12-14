import React from 'react';
import katex from 'katex';

interface RichTextProps {
  text: string;
  className?: string;
}

function renderInlineFormatting(segment: string, keyPrefix: string): React.ReactNode[] {
  // Handle **bold**, *italic*, and `code`
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = segment.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-[#0F172A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`${keyPrefix}-i-${idx}`} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.9em] font-medium text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function renderLatex(math: string, displayMode: boolean): string {
  try {
    return katex.renderToString(math.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return math;
  }
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  // Split by display math $$...$$ or inline math $...$
  const mathRegex = /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$)/g;
  const lines = text.split('\n');

  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={`empty-${lineIdx}`} className="h-1" />;

        const segments = line.split(mathRegex);
        return (
          <div key={`line-${lineIdx}`}>
            {segments.map((seg, segIdx) => {
              if (seg.startsWith('$$') && seg.endsWith('$$')) {
                const html = renderLatex(seg.slice(2, -2), true);
                return (
                  <div
                    key={`dm-${lineIdx}-${segIdx}`}
                    className="my-2 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              if (seg.startsWith('$') && seg.endsWith('$') && seg.length > 2) {
                const html = renderLatex(seg.slice(1, -1), false);
                return (
                  <span
                    key={`im-${lineIdx}-${segIdx}`}
                    className="inline-block align-baseline"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <React.Fragment key={`txt-${lineIdx}-${segIdx}`}>
                  {renderInlineFormatting(seg, `${lineIdx}-${segIdx}`)}
                </React.Fragment>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
