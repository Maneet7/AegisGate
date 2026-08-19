import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { NeuToggle } from "./NeuToggle";
import { MetricCard } from "./MetricCard";
import { cn } from "../lib/utils";
import { Shield, ShieldAlert, Play, Pause } from "lucide-react";
import { useTrafficSimulation } from "../hooks/useTrafficSimulation";

export function TrafficSimulator() {
  const {
    attackMode,
    setAttackMode,
    data,
    currentMetrics,
    recentEvents,
    edgeNodes,
    ticker,
    isScrubbing,
    setIsScrubbing,
    scrubIndex,
    setScrubIndex,
    historyLength
  } = useTrafficSimulation();

  const [showAllowed, setShowAllowed] = useState(true);
  const [showBlocked, setShowBlocked] = useState(true);

  // Safely get data for chart based on scrub status (to show a marker or just pause).
  // When scrubbing, we still show the whole chart, but we want the tooltip to reflect the scrubbed index.
  // Recharts doesn't natively support "locking" the tooltip to a specific index via external prop easily without custom shape,
  // but scrubbing the timeline slider lets the user see the exact values via the Active Data Point.
  const activeDataPoint = data[Math.min(scrubIndex, data.length - 1)];

  return (
    <div className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">See the edge in action.</h2>
        <p className="text-lg text-text-muted">Watch AegisGate absorb an attack while legitimate traffic keeps moving.</p>
      </div>
      
      <div 
        className={cn(
          "neu-raised p-8 rounded-3xl transition-all duration-500",
          attackMode ? "shadow-[8px_8px_16px_rgba(0,0,0,0.65),-8px_-8px_16px_rgba(255,255,255,0.05),inset_0_0_20px_rgba(239,68,68,0.08)]" : ""
        )}
      >
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold font-mono">Traffic Monitor</h3>
            <div className={cn(
              "neu-pill px-3 py-1 flex items-center gap-2 text-xs font-bold transition-colors duration-300",
              attackMode ? "text-traffic-red shadow-[inset_0_0_8px_rgba(239,68,68,0.2)]" : "text-traffic-green"
            )}>
              {attackMode ? <ShieldAlert size={14} /> : <Shield size={14} />}
              {attackMode ? "Attack Mitigated" : "Protected"}
            </div>
            {/* Live Ticker */}
            {ticker && (
              <div className="hidden md:flex ml-4 px-3 py-1 neu-pressed-sm rounded font-mono text-[10px] text-text-muted max-w-[200px] truncate animate-pulse">
                {ticker}
              </div>
            )}
          </div>
          
          <NeuToggle 
            checked={attackMode} 
            onChange={setAttackMode} 
            label="Simulate DDoS Attack" 
          />
        </div>

        {/* Dashboard inner panel */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          
          {/* Main Chart Area */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setShowAllowed(!showAllowed)}
                className={cn("text-xs font-bold px-3 py-1 rounded-full transition-all focus-ring", showAllowed ? "neu-raised text-traffic-green" : "neu-pressed-sm text-text-muted")}
              >
                Allowed
              </button>
              <button 
                onClick={() => setShowBlocked(!showBlocked)}
                className={cn("text-xs font-bold px-3 py-1 rounded-full transition-all focus-ring", showBlocked ? "neu-raised text-traffic-red" : "neu-pressed-sm text-text-muted")}
              >
                Blocked
              </button>
            </div>

            <div className="neu-pressed rounded-2xl p-6 h-[260px] relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(var(--color-text-muted) 1px, transparent 1px), linear-gradient(90deg, var(--color-text-muted) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAllowed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-traffic-green)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-traffic-green)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-traffic-red)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-traffic-red)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" hide />
                  <YAxis 
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                    tickFormatter={(value) => {
                      if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                      if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
                      return value;
                    }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 'auto']}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--surface-light)', borderColor: 'var(--surface)', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: 'var(--color-text-primary)' }}
                    isAnimationActive={false}
                  />
                  {showAllowed && (
                    <Area type="monotone" dataKey="allowed" stroke="var(--color-traffic-green)" strokeWidth={2} fillOpacity={1} fill="url(#colorAllowed)" isAnimationActive={false} />
                  )}
                  {showBlocked && (
                    <Area type="monotone" dataKey="blocked" stroke="var(--color-traffic-red)" strokeWidth={2} fillOpacity={1} fill="url(#colorBlocked)" isAnimationActive={false} />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Timeline Scrubber */}
            <div className="flex items-center gap-4 px-2">
              <button 
                onClick={() => setIsScrubbing(!isScrubbing)}
                className="w-8 h-8 neu-raised-sm flex items-center justify-center text-accent-cyan focus-ring rounded-full shrink-0"
                aria-label={isScrubbing ? "Resume live updates" : "Pause and scrub"}
              >
                {isScrubbing ? <Play size={14} className="ml-1" /> : <Pause size={14} />}
              </button>
              <div className="flex-1 relative h-6 flex items-center group">
                <div className="absolute inset-x-0 h-2 neu-pressed-sm rounded-full pointer-events-none" />
                <input 
                  type="range"
                  min="0"
                  max={historyLength - 1}
                  value={scrubIndex}
                  onMouseDown={() => setIsScrubbing(true)}
                  onChange={(e) => {
                    setIsScrubbing(true);
                    setScrubIndex(parseInt(e.target.value, 10));
                  }}
                  className="w-full absolute opacity-0 cursor-ew-resize h-full z-10"
                  aria-label="Scrub timeline"
                />
                {/* Custom Knob */}
                <div 
                  className="absolute h-5 w-5 rounded-full neu-raised bg-accent-cyan pointer-events-none group-focus-within:ring-2 group-focus-within:ring-white transition-all shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                  style={{ left: `calc(${(scrubIndex / (historyLength - 1)) * 100}% - 10px)` }}
                />
              </div>
              <span className="text-xs font-mono text-text-muted shrink-0 w-16 text-right">
                {activeDataPoint?.time || "00:00:00"}
              </span>
            </div>
          </div>

          {/* Sidebar Panels (Events & Nodes) */}
          <div className="w-full lg:w-72 flex flex-col gap-6">
            <div className="neu-pressed-sm rounded-2xl p-4 flex-1 flex flex-col">
              <h4 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4">Recent Activity</h4>
              <div className="flex-1 overflow-hidden flex flex-col gap-2">
                {recentEvents.map((evt) => (
                  <div key={evt.id} className="text-[11px] font-mono flex items-start gap-2 bg-white/5 p-2 rounded animate-in fade-in duration-200">
                    <span className="text-text-muted shrink-0">{evt.time.split(':').slice(1).join(':')}</span>
                    <span className={cn("font-bold shrink-0", evt.action === 'BLOCK' ? 'text-traffic-red' : 'text-traffic-green')}>{evt.action}</span>
                    <span className="text-text-primary truncate">{evt.ip}</span>
                  </div>
                ))}
                {recentEvents.length === 0 && <div className="text-xs text-text-muted italic">Awaiting events...</div>}
              </div>
            </div>

            <div className="neu-pressed-sm rounded-2xl p-4">
              <h4 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-3">Edge Network</h4>
              <div className="grid grid-cols-2 gap-2">
                {edgeNodes.map(node => (
                  <div key={node.id} className="neu-raised-sm px-2 py-1.5 flex items-center gap-2 rounded-lg">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full transition-colors duration-300",
                      node.status === 'healthy' ? "bg-traffic-green shadow-[0_0_5px_rgba(34,197,94,0.5)]" : "bg-traffic-red shadow-[0_0_5px_rgba(239,68,68,0.8)]"
                    )} />
                    <span className="text-[10px] text-text-primary font-medium truncate">{node.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Tiles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <MetricCard 
            label="Requests / sec" 
            value={currentMetrics.requestsPerSec} 
            highlight={attackMode ? "red" : "none"} 
            detail={activeDataPoint ? `Allowed: ${activeDataPoint.allowed.toLocaleString()} / Blocked: ${activeDataPoint.blocked.toLocaleString()}` : undefined}
          />
          <MetricCard 
            label="Requests Blocked" 
            value={currentMetrics.requestsBlocked} 
            highlight={attackMode ? "red" : "none"} 
            detail={attackMode ? "Rate limits enforced across 6 edge nodes" : "Normal background noise rejected"}
          />
          <MetricCard 
            label="Origin Load" 
            value={currentMetrics.originLoad} 
            highlight="green" 
            detail="CPU 22% · Memory 31% · Queue depth 4"
          />
          <MetricCard 
            label="Edge Decision" 
            value={currentMetrics.edgeDecision} 
            highlight={attackMode ? "red" : "green"} 
            detail={ticker || "Stable"}
          />
        </div>
      </div>
    </div>
  );
}
