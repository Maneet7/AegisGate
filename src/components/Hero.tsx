import { ArrowRight, Activity } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-40 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
      
      {/* Enhanced Background glow for hero focus */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/3 left-1/2 -translate-x-[60%] -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="neu-pill px-5 py-2 mb-8 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        <Activity size={16} className="text-accent-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
        <span className="text-xs font-bold tracking-[0.2em] text-text-muted uppercase">Edge Security Infrastructure</span>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-extrabold text-text-primary tracking-tight max-w-5xl mb-6 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 ease-out fill-mode-both">
        Stop Malicious Traffic{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-blue-400 to-indigo-400 drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]">
          at the Edge.
        </span>
        <br />
        Zero Latency Penalty.
      </h1>

      <p className="text-lg md:text-xl text-text-muted max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200 ease-out fill-mode-both">
        Stateful, distributed rate-limiting proxy. Drop DDoS floods before they hit your origin servers.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-6 mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 ease-out fill-mode-both">
        <button className="neu-raised hover:neu-pressed active:neu-pressed group px-8 py-4 rounded-full flex items-center gap-3 text-text-primary font-bold transition-all focus-ring text-lg">
          Deploy to Edge
          <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
        </button>
        <button className="neu-ghost px-8 py-4 rounded-full text-text-muted hover:text-text-primary font-semibold transition-all focus-ring text-lg">
          View Documentation
        </button>
      </div>

      <div className="flex items-center gap-6 text-xs font-bold text-text-muted tracking-[0.25em] animate-in fade-in duration-1000 delay-500 fill-mode-both">
        <span className="hover:text-accent-cyan transition-colors cursor-default">STATEFUL</span>
        <div className="w-1.5 h-1.5 rounded-full neu-pressed-sm" />
        <span className="hover:text-accent-cyan transition-colors cursor-default">DISTRIBUTED</span>
        <div className="w-1.5 h-1.5 rounded-full neu-pressed-sm" />
        <span className="hover:text-accent-cyan transition-colors cursor-default">EDGE-FIRST</span>
      </div>

      {/* Hero Diagram (Subtle) */}
      <div className="mt-24 max-w-3xl w-full flex items-center justify-center relative opacity-80 pointer-events-none animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700 fill-mode-both">
        <div className="flex items-center gap-4 w-full justify-between">
          <div className="neu-raised-sm p-4 rounded-xl text-sm font-medium text-text-muted">Internet</div>
          <div className="h-1 flex-1 neu-pressed-sm relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent animate-pulse" />
          </div>
          <div className="neu-raised-sm p-4 rounded-xl text-sm font-bold text-accent-cyan border border-accent-cyan/10">AegisGate Edge</div>
          <div className="h-1 flex-1 neu-pressed-sm" />
          <div className="neu-raised-sm p-4 rounded-xl text-sm font-medium text-traffic-green">Origin Server</div>
        </div>
      </div>
    </section>
  );
}
