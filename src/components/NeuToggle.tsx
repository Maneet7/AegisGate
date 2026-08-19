
import { cn } from "../lib/utils";

interface NeuToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function NeuToggle({ checked, onChange, label, className }: NeuToggleProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {label && <span className="text-text-primary font-medium">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-10 w-20 rounded-full neu-pressed focus-ring transition-colors duration-300",
          checked ? "shadow-[inset_6px_6px_12px_rgba(239,68,68,0.15),inset_-4px_-4px_10px_var(--shadow-light)]" : ""
        )}
      >
        <div
          className={cn(
            "absolute top-1 left-1 h-8 w-8 rounded-full neu-raised transition-transform duration-300 flex items-center justify-center",
            checked ? "translate-x-10" : "translate-x-0"
          )}
        >
          {checked && (
            <div className="h-3 w-3 rounded-full bg-traffic-red shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
          )}
          {!checked && (
            <div className="h-3 w-3 rounded-full bg-traffic-green opacity-50" />
          )}
        </div>
      </button>
    </div>
  );
}
