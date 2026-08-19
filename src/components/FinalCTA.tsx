
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="px-6 py-24 my-20">
      <div className="max-w-4xl mx-auto neu-raised p-12 md:p-20 rounded-3xl text-center flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight">
          Keep your origin focused on users, not attacks.
        </h2>
        
        <p className="text-lg text-text-muted max-w-2xl mb-12">
          Deploy protection at the edge and keep malicious traffic away from your infrastructure.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button className="neu-raised hover:neu-pressed active:neu-pressed group px-8 py-4 rounded-full flex items-center gap-3 text-text-primary font-bold transition-all focus-ring">
            Deploy to Edge
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="neu-ghost px-8 py-4 rounded-full text-text-muted hover:text-text-primary font-semibold transition-all focus-ring">
            Read Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
