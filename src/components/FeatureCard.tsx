import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";
import { ArrowRight, RotateCcw } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  example?: string;
}

export function FeatureCard({ title, description, icon: Icon, example, className }: FeatureCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className={cn("relative w-full h-[320px] perspective-1000", className)}>
      <div 
        className={cn(
          "w-full h-full transition-transform duration-500 transform-style-3d relative",
          isFlipped ? "rotate-y-180" : "",
          "motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:rotate-y-0"
        )}
      >
        {/* Front */}
        <div className={cn(
          "absolute inset-0 backface-hidden neu-raised p-8 flex flex-col items-start text-left",
          "motion-reduce:backface-visible motion-reduce:absolute motion-reduce:inset-0",
          isFlipped ? "motion-reduce:opacity-0 motion-reduce:pointer-events-none z-0" : "motion-reduce:opacity-100 z-10"
        )}>
          <div className="neu-pressed-sm p-4 rounded-full mb-6 flex items-center justify-center">
            <Icon className="text-accent-cyan" size={28} />
          </div>
          <h4 className="text-xl font-semibold text-text-primary mb-3">{title}</h4>
          <p className="text-text-muted leading-relaxed flex-1">{description}</p>
          <button 
            onClick={() => setIsFlipped(true)}
            className="mt-4 text-xs font-bold text-accent-cyan flex items-center gap-1 hover:underline focus-ring px-2 py-1 rounded"
            aria-label={`Learn more about ${title}`}
            aria-expanded={isFlipped}
          >
            Learn more <ArrowRight size={12} />
          </button>
        </div>

        {/* Back */}
        <div className={cn(
          "absolute inset-0 backface-hidden rotate-y-180 neu-pressed p-8 flex flex-col items-start text-left border border-white/5",
          "motion-reduce:backface-visible motion-reduce:rotate-y-0",
          isFlipped ? "motion-reduce:opacity-100 z-10" : "motion-reduce:opacity-0 motion-reduce:pointer-events-none z-0"
        )}>
          <h4 className="text-sm font-bold text-accent-cyan mb-2 tracking-widest uppercase">Scenario</h4>
          <p className="text-sm text-text-primary mb-6 leading-relaxed flex-1">
            {example || "Example scenario demonstrating this capability in a production environment."}
          </p>
          <button 
            onClick={() => setIsFlipped(false)}
            className="mt-auto text-xs font-bold text-text-muted flex items-center gap-1 hover:text-text-primary focus-ring px-2 py-1 rounded"
            aria-label="Go back"
            aria-expanded={isFlipped}
          >
            <RotateCcw size={12} /> Back
          </button>
        </div>
      </div>
    </div>
  );
}
