import { useState } from "react";
import { Server, Globe, ShieldCheck } from "lucide-react";
import { cn } from "../lib/utils";

type NodeId = 'client' | 'edge' | 'classification' | 'rate-limit' | 'threat' | 'origin' | null;

export function Architecture() {
  const [activeNode, setActiveNode] = useState<NodeId>(null);

  const nodeDetails = {
    'client': { title: 'Internet', desc: 'Any incoming request from users, bots, or malicious actors.', example: 'Example: 198.51.100.9 (Mobile client) requests /api/login' },
    'edge': { title: 'AegisGate Edge Proxy', desc: 'Globally distributed Anycast network intercepts traffic closest to the user.', example: 'Example: Routed to edge-eu-west in 12ms' },
    'classification': { title: 'Request Classification', desc: 'Determines the intent and payload safety of the request.', example: 'Example: User-Agent validation and payload inspection passed' },
    'rate-limit': { title: 'Stateful Rate Limiting', desc: 'Checks cross-node request history for abusive patterns.', example: 'Example: 40 req/s from a single IP → flagged after 3 consecutive windows' },
    'threat': { title: 'Threat Intelligence', desc: 'Matches IP and fingerprint against global threat feeds.', example: 'Example: IP 203.0.113.12 found in known botnet list → BLOCK' },
    'origin': { title: 'Origin Server', desc: 'Your core application servers. Only receives clean traffic.', example: 'Example: Handling stable load (31% CPU) without latency spikes' },
  };

  const toggleNode = (id: NodeId) => {
    setActiveNode(prev => prev === id ? null : id);
  };

  return (
    <div className="w-full max-w-6xl mx-auto my-32 px-4 flex flex-col items-center">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">From request to decision in milliseconds.</h2>
        <p className="text-lg text-text-muted">Distributed infrastructure designed to evaluate and route traffic with zero latency penalty.</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8 relative w-full">
        
        {/* Node 1: Client / Internet */}
        <button 
          onClick={() => toggleNode('client')}
          aria-expanded={activeNode === 'client'}
          className={cn(
            "p-6 flex flex-col items-center justify-center w-full lg:w-48 z-10 transition-all focus-ring rounded-xl",
            activeNode === 'client' ? "neu-pressed-sm border border-accent-cyan/20" : "neu-raised-sm hover:neu-pressed-sm"
          )}
        >
          <Globe className={cn("mb-3 transition-colors", activeNode === 'client' ? "text-accent-cyan" : "text-text-muted")} size={32} />
          <span className="font-semibold text-text-primary">Internet</span>
          <span className="text-xs text-text-muted mt-1">Incoming Traffic</span>
        </button>

        {/* Connecting Line */}
        <div className="hidden lg:flex flex-1 items-center justify-center h-2 neu-pressed-sm z-0 relative">
          <div className="absolute right-0 h-4 w-4 rounded-full neu-raised-sm -translate-y-1/2 top-1/2" />
        </div>
        <div className="lg:hidden flex items-center justify-center w-2 h-8 neu-pressed-sm z-0" />

        {/* Node 2: AegisGate Proxy (The Core) */}
        <div className="neu-raised p-8 flex flex-col items-center justify-center w-full lg:w-[400px] z-10">
          <button 
            onClick={() => toggleNode('edge')}
            aria-expanded={activeNode === 'edge'}
            className={cn("flex flex-col items-center justify-center mb-6 w-full p-4 rounded-xl transition-all focus-ring",
              activeNode === 'edge' ? "neu-pressed-sm" : "hover:neu-pressed-sm"
            )}
          >
            <ShieldCheck className={cn("mb-4 transition-colors", activeNode === 'edge' ? "text-accent-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" : "text-text-primary")} size={40} />
            <span className="text-xl font-bold text-text-primary">AegisGate Edge Proxy</span>
          </button>
          
          <div className="w-full flex flex-col gap-3">
            <button 
              onClick={() => toggleNode('classification')}
              aria-expanded={activeNode === 'classification'}
              className={cn(
                "py-3 px-4 flex items-center justify-between transition-all focus-ring rounded-lg",
                activeNode === 'classification' ? "neu-pressed border border-accent-cyan/30" : "neu-pressed-sm hover:border hover:border-white/5"
              )}
            >
              <span className={cn("text-sm font-medium", activeNode === 'classification' ? "text-accent-cyan" : "text-text-primary")}>Request Classification</span>
              <div className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
            </button>
            <button 
              onClick={() => toggleNode('rate-limit')}
              aria-expanded={activeNode === 'rate-limit'}
              className={cn(
                "py-3 px-4 flex items-center justify-between transition-all focus-ring rounded-lg",
                activeNode === 'rate-limit' ? "neu-pressed border border-accent-cyan/30" : "neu-pressed-sm hover:border hover:border-white/5"
              )}
            >
              <span className={cn("text-sm font-medium", activeNode === 'rate-limit' ? "text-accent-cyan" : "text-text-primary")}>Stateful Rate Limiting</span>
              <div className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
            </button>
            <button 
              onClick={() => toggleNode('threat')}
              aria-expanded={activeNode === 'threat'}
              className={cn(
                "py-3 px-4 flex items-center justify-between transition-all focus-ring rounded-lg",
                activeNode === 'threat' ? "neu-pressed border border-accent-cyan/30" : "neu-pressed-sm hover:border hover:border-white/5"
              )}
            >
              <span className={cn("text-sm font-medium", activeNode === 'threat' ? "text-accent-cyan" : "text-text-primary")}>Threat Intelligence</span>
              <div className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
            </button>
          </div>
        </div>

        {/* Connecting Line */}
        <div className="hidden lg:flex flex-1 items-center justify-center h-2 neu-pressed-sm z-0 relative">
          <div className="absolute right-0 h-4 w-4 rounded-full neu-raised-sm -translate-y-1/2 top-1/2" />
        </div>
        <div className="lg:hidden flex items-center justify-center w-2 h-8 neu-pressed-sm z-0" />

        {/* Node 3: Origin Server */}
        <button 
          onClick={() => toggleNode('origin')}
          aria-expanded={activeNode === 'origin'}
          className={cn(
            "p-6 flex flex-col items-center justify-center w-full lg:w-48 z-10 transition-all focus-ring rounded-xl",
            activeNode === 'origin' ? "neu-pressed-sm border border-traffic-green/30" : "neu-raised-sm hover:neu-pressed-sm"
          )}
        >
          <Server className={cn("mb-3 transition-colors", activeNode === 'origin' ? "text-traffic-green drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" : "text-traffic-green")} size={32} />
          <span className="font-semibold text-text-primary">Origin Server</span>
          <span className="text-xs text-traffic-green mt-1">Protected</span>
        </button>
      </div>

      {/* Details Panel */}
      <div 
        className={cn(
          "w-full max-w-3xl mt-8 overflow-hidden transition-all duration-300",
          activeNode ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="neu-pressed rounded-xl p-6 flex flex-col text-left">
          <h4 className="text-lg font-bold text-accent-cyan mb-2">{activeNode && nodeDetails[activeNode].title}</h4>
          <p className="text-sm text-text-primary mb-3 leading-relaxed">{activeNode && nodeDetails[activeNode].desc}</p>
          <div className="text-xs font-mono text-text-muted bg-black/20 p-2 rounded inline-block w-fit">
            {activeNode && nodeDetails[activeNode].example}
          </div>
        </div>
      </div>
    </div>
  );
}
