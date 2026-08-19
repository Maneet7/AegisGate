import { useState } from "react";
import { TerminalEasterEgg } from "./TerminalEasterEgg";

export function Footer() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <footer className="border-t border-white/5 mt-32 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xl text-text-primary tracking-tight">AegisGate</span>
          </div>
          <p className="text-sm text-text-muted">Edge protection for modern infrastructure.</p>
        </div>

        <nav className="flex gap-6 text-sm font-medium text-text-muted">
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Product</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Architecture</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Security</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Documentation</a>
        </nav>

        <div className="flex items-center gap-4 text-xs text-text-muted">
          <span>© 2026 AegisGate.</span>
          <button 
            onClick={(e) => {
              e.preventDefault();
              setIsTerminalOpen(true);
            }}
            className="hover:underline opacity-50 hover:opacity-100 transition-opacity focus-ring rounded"
            aria-label="Open Terminal"
          >
            Terminal
          </button>
        </div>
      </div>

      <TerminalEasterEgg isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </footer>
  );
}
