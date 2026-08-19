import { useState, useEffect } from "react";
import { Shield } from "lucide-react";
import { cn } from "../lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 py-4",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div 
        className={cn(
          "max-w-6xl mx-auto flex items-center justify-between px-6 transition-all duration-300",
          scrolled ? "neu-raised h-16 rounded-2xl shadow-[4px_4px_8px_rgba(0,0,0,0.5),-4px_-4px_8px_rgba(255,255,255,0.03)]" : "h-14"
        )}
      >
        <div className="flex items-center gap-2 text-text-primary">
          <Shield className="text-accent-cyan" size={24} />
          <span className="font-bold text-xl tracking-tight">AegisGate</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Product</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Architecture</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Security</a>
          <a href="#" className="hover:text-text-primary transition-colors focus-ring rounded">Documentation</a>
        </nav>

        <button className="neu-raised-sm hover:neu-pressed-sm active:neu-pressed px-5 py-2 rounded-full text-sm font-bold text-text-primary transition-all focus-ring">
          Deploy to Edge
        </button>
      </div>
    </header>
  );
}
