import { useState, useEffect, useRef } from "react";
import { cn } from "../lib/utils";
import { X, Copy, Check } from "lucide-react";

interface TerminalEasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_LOGS = [
  { text: "[INFO] edge node connected", delay: 500, color: "text-text-muted" },
  { text: "[INFO] traffic stream initialized", delay: 1200, color: "text-text-muted" },
  { text: "[WARN] abnormal request rate detected", delay: 2500, color: "text-yellow-500" },
  { text: "[BLOCK] request rejected", delay: 2800, color: "text-traffic-red" },
  { text: "[BLOCK] request rejected", delay: 2900, color: "text-traffic-red" },
  { text: "[BLOCK] request rejected", delay: 3000, color: "text-traffic-red" },
  { text: "[INFO] origin remains healthy", delay: 4500, color: "text-traffic-green" },
];

export function TerminalEasterEgg({ isOpen, onClose }: TerminalEasterEggProps) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [cmd, setCmd] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setVisibleLines(0);
      setLogs(INITIAL_LOGS);
      setCmd("");
      return;
    }

    const timeouts = logs.map((line, index) => {
      // If delay is 0 (added via command), show immediately
      return setTimeout(() => {
        setVisibleLines(prev => Math.max(prev, index + 1));
      }, line.delay || 0);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [isOpen, logs]);

  const handleCopy = () => {
    const textToCopy = logs.slice(0, visibleLines).map(l => l.text).join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const command = cmd.trim().toLowerCase();
      setCmd("");
      
      if (command === 'clear') {
        setLogs([]);
        setVisibleLines(0);
      } else if (command === 'status') {
        const newLogs = [
          ...logs.slice(0, visibleLines),
          { text: `> ${command}`, delay: 0, color: "text-text-primary" },
          { text: "[SYSTEM] All edge nodes operating nominally.", delay: 0, color: "text-traffic-green" },
          { text: "[SYSTEM] Active mitigations: 0", delay: 0, color: "text-text-muted" }
        ];
        setLogs(newLogs);
      } else if (command) {
        const newLogs = [
          ...logs.slice(0, visibleLines),
          { text: `> ${command}`, delay: 0, color: "text-text-primary" },
          { text: `command not found: ${command}`, delay: 0, color: "text-traffic-red" }
        ];
        setLogs(newLogs);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="neu-raised w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col relative animate-in fade-in zoom-in duration-300"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Terminal Header */}
        <div className="h-12 flex items-center px-4 justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full neu-pressed-sm" />
            <div className="w-3 h-3 rounded-full neu-pressed-sm" />
            <div className="w-3 h-3 rounded-full neu-pressed-sm" />
          </div>
          <div className="text-xs font-mono text-text-muted font-medium">aegisgate@edge:~</div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="neu-raised-sm px-3 h-6 flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-text-muted hover:text-text-primary transition-colors focus-ring"
              aria-label="Copy logs"
            >
              {copied ? <Check size={12} className="text-traffic-green" /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button 
              onClick={onClose}
              className="neu-raised-sm w-6 h-6 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors focus-ring"
              aria-label="Close terminal"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div 
          className="p-6 h-[300px] flex flex-col neu-pressed m-4 rounded-xl overflow-y-auto font-mono text-sm cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex-1 flex flex-col justify-end">
            {logs.slice(0, visibleLines).map((line, i) => (
              <div key={i} className={cn("mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300", line.color)}>
                {line.text}
              </div>
            ))}
            {visibleLines === logs.length && (
              <div className="mt-2 flex items-center text-text-primary">
                <span className="text-accent-cyan mr-2">aegisgate@edge ~ %</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={cmd}
                  onChange={(e) => setCmd(e.target.value)}
                  onKeyDown={handleCommand}
                  className="bg-transparent border-none outline-none flex-1 text-text-primary focus:ring-0"
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
