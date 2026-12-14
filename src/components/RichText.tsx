import React from 'react';
import katex from 'katex';

interface RichTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

function renderInlineFormatting(segment: string, keyPrefix: string): React.ReactNode[] {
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

const MATH_REGEX = /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$)/g;

function renderSegments(line: string, lineKey: string): React.ReactNode[] {
  const segments = line.split(MATH_REGEX);
  return segments.map((seg, segIdx) => {
    if (seg.startsWith('$$') && seg.endsWith('$$')) {
      const html = renderLatex(seg.slice(2, -2), true);
      return (
        <span
          key={`dm-${lineKey}-${segIdx}`}
          className="my-2 block overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    if (seg.startsWith('$') && seg.endsWith('$') && seg.length > 2) {
      const html = renderLatex(seg.slice(1, -1), false);
      return (
        <span
          key={`im-${lineKey}-${segIdx}`}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return (
      <React.Fragment key={`txt-${lineKey}-${segIdx}`}>
        {renderInlineFormatting(seg, `${lineKey}-${segIdx}`)}
      </React.Fragment>
    );
  });
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '', inline = false }) => {
  if (inline) {
    return <span className={className}>{renderSegments(text, 'inline')}</span>;
  }

  const lines = text.split('\n');

  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={`empty-${lineIdx}`} className="h-1" />;
        return <div key={`line-${lineIdx}`}>{renderSegments(line, String(lineIdx))}</div>;
      })}
    </div>
  );
};
