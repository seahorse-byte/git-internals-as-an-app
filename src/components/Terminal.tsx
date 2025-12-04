import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TerminalLine {
  type: "command" | "output" | "comment";
  content: string;
  delay?: number;
}

interface TerminalProps {
  lines: TerminalLine[];
  title?: string;
  autoPlay?: boolean;
  onComplete?: () => void;
}

export function Terminal({
  lines,
  title = "Terminal",
  autoPlay = false,
  onComplete,
}: TerminalProps) {
  const [visibleLines, setVisibleLines] = useState<number>(
    autoPlay ? 0 : lines.length
  );
  const [isTyping, setIsTyping] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoPlay && visibleLines < lines.length) {
      const currentLine = lines[visibleLines];
      const delay =
        currentLine.delay ?? (currentLine.type === "command" ? 800 : 200);

      setIsTyping(true);
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setIsTyping(false);
        if (visibleLines === lines.length - 1 && onComplete) {
          onComplete();
        }
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [autoPlay, visibleLines, lines, onComplete]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleLines]);

  const handleStep = () => {
    if (visibleLines < lines.length) {
      setVisibleLines((v) => v + 1);
    }
  };

  const handleReset = () => {
    setVisibleLines(0);
  };

  const renderLine = (line: TerminalLine, index: number) => {
    if (line.type === "comment") {
      return (
        <div key={index} className="text-[var(--color-text-secondary)] italic">
          {line.content}
        </div>
      );
    }

    if (line.type === "command") {
      return (
        <div key={index} className="flex items-start gap-2">
          <span className="text-[var(--color-accent-green)] select-none">
            $
          </span>
          <span className="text-[var(--color-text-primary)]">
            {line.content}
          </span>
        </div>
      );
    }

    return (
      <div
        key={index}
        className="text-[var(--color-text-secondary)] pl-4 whitespace-pre-wrap"
      >
        {line.content}
      </div>
    );
  };

  return (
    <div className="terminal overflow-hidden">
      <div className="terminal-header">
        <div className="terminal-dot red"></div>
        <div className="terminal-dot yellow"></div>
        <div className="terminal-dot green"></div>
        <span className="ml-2 text-sm text-[var(--color-text-secondary)]">
          {title}
        </span>
      </div>
      <div
        ref={terminalRef}
        className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto text-sm leading-relaxed"
      >
        <AnimatePresence>
          {lines.slice(0, visibleLines).map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderLine(line, index)}
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <span className="inline-block w-2 h-4 bg-[var(--color-accent-green)] cursor-blink ml-1"></span>
        )}
      </div>
      {!autoPlay && (
        <div className="border-t border-[var(--color-border)] p-2 flex gap-2">
          <button
            onClick={handleStep}
            disabled={visibleLines >= lines.length}
            className="px-3 py-1 text-xs bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] rounded hover:bg-[var(--color-border)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next Step
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1 text-xs bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] rounded hover:bg-[var(--color-border)] transition-colors"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
