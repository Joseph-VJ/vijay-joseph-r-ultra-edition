import React from 'react';
import { motion } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { cn } from '@/lib/utils';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  className?: string;
  animate?: boolean;
  delay?: number;
}

export function CodeBlock({
  code,
  language = 'typescript',
  title,
  showLineNumbers = true,
  highlightLines = [],
  className = '',
  animate = true,
  delay = 0,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const customStyle = {
    ...oneDark,
    'pre[class*="language-"]': {
      ...oneDark['pre[class*="language-"]'],
      background: 'transparent',
      margin: 0,
      padding: '1rem',
    },
    'code[class*="language-"]': {
      ...oneDark['code[class*="language-"]'],
      background: 'transparent',
    },
  };

  const Wrapper = animate ? motion.div : 'div';
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { delay, duration: 0.4 },
      }
    : {};

  return (
    <Wrapper
      className={cn(
        'relative overflow-hidden rounded-xl',
        'bg-[#0d1117] border border-white/10',
        className
      )}
      {...animationProps}
    >
      {/* Header */}
      {title && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-white/50 font-mono ml-2">{title}</span>
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-white/10 transition-colors"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-4 h-4 text-matrix-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-white/50" />
            )}
          </button>
        </div>
      )}

      {/* Code */}
      <div className="overflow-x-auto">
        <SyntaxHighlighter
          language={language}
          style={customStyle}
          showLineNumbers={showLineNumbers}
          wrapLines={true}
          lineProps={(lineNumber) => ({
            style: {
              backgroundColor: highlightLines.includes(lineNumber)
                ? 'rgba(139, 92, 246, 0.1)'
                : 'transparent',
              display: 'block',
              width: '100%',
            },
          })}
          customStyle={{
            margin: 0,
            padding: 0,
            background: 'transparent',
            fontSize: '0.875rem',
          }}
        >
          {code.trim()}
        </SyntaxHighlighter>
      </div>
    </Wrapper>
  );
}

interface CodeComparisonProps {
  left?: {
    code: string;
    language: string;
    title: string;
  };
  right?: {
    code: string;
    language: string;
    title: string;
  };
  // Alternative props format used by some slides (can be string or object)
  leftCode?: string | { code: string; language: string; title: string };
  rightCode?: string | { code: string; language: string; title: string };
  leftTitle?: string;
  rightTitle?: string;
  language?: string;
  className?: string;
}

export function CodeComparison({ 
  left, 
  right, 
  leftCode, 
  rightCode, 
  leftTitle, 
  rightTitle, 
  language = 'typescript',
  className = '' 
}: CodeComparisonProps) {
  // Support both prop formats (string or object)
  const leftData = left || (
    typeof leftCode === 'object' 
      ? leftCode 
      : { code: leftCode || '', language, title: leftTitle || 'Left' }
  );
  const rightData = right || (
    typeof rightCode === 'object' 
      ? rightCode 
      : { code: rightCode || '', language, title: rightTitle || 'Right' }
  );

  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-4', className)}>
      <CodeBlock
        code={leftData.code}
        language={leftData.language}
        title={leftData.title}
        animate={true}
        delay={0}
      />
      <CodeBlock
        code={rightData.code}
        language={rightData.language}
        title={rightData.title}
        animate={true}
        delay={0.1}
      />
    </div>
  );
}
