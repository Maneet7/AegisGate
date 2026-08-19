import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  highlight?: "none" | "red" | "green";
  detail?: string;
  className?: string;
}

function useAnimatedValue(value: string | number) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDisplayValue(value);
    }, 150);
    return () => clearTimeout(timeout);
  }, [value]);

  return displayValue;
}

export function MetricCard({ label, value, highlight = "none", detail, className }: MetricCardProps) {
  const displayValue = useAnimatedValue(value);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={cn(
        "relative group neu-raised p-6 flex flex-col items-start transition-all duration-300",
        highlight === "red" && "shadow-[8px_8px_16px_rgba(0,0,0,0.65),-8px_-8px_16px_rgba(255,255,255,0.05),inset_0_0_15px_rgba(239,68,68,0.15)]",
        className
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onClick={() => setIsExpanded(!isExpanded)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsExpanded(!isExpanded);
        }
      }}
      aria-expanded={isExpanded}
    >
      <span className="text-text-muted text-sm font-medium mb-2 uppercase tracking-wider">{label}</span>
      <span 
        className={cn(
          "text-3xl font-bold font-mono tracking-tight",
          highlight === "red" ? "text-traffic-red" : "text-text-primary",
          highlight === "green" ? "text-traffic-green" : ""
        )}
      >
        {displayValue}
      </span>

      {/* Hover Detail Panel */}
      {detail && (
        <div 
          className={cn(
            "absolute inset-0 neu-pressed rounded-2xl p-4 flex items-center justify-center text-center transition-opacity duration-300 pointer-events-none",
            isExpanded ? "opacity-100 z-10" : "opacity-0 -z-10"
          )}
        >
          <span className="text-xs font-medium text-text-primary leading-tight">
            {detail}
          </span>
        </div>
      )}
    </div>
  );
}
