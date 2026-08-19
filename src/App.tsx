
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrafficSimulator } from "./components/TrafficSimulator";
import { FeatureCard } from "./components/FeatureCard";
import { Architecture } from "./components/Architecture";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { Network, Shield, Zap, Layers } from "lucide-react";

const FEATURES = [
  {
    title: "Stateful Rate Limiting",
    description: "Track request behavior across distributed edge nodes and enforce consistent limits.",
    icon: Layers,
  },
  {
    title: "Edge-Level Filtering",
    description: "Block abusive traffic before it consumes origin resources.",
    icon: Shield,
  },
  {
    title: "Adaptive Protection",
    description: "Respond to changing traffic patterns without manual intervention.",
    icon: Zap,
  },
  {
    title: "Origin Isolation",
    description: "Keep legitimate application traffic flowing while hostile requests are absorbed upstream.",
    icon: Network,
  }
];

function App() {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--color-text-primary)] selection:bg-[var(--color-accent-cyan)] selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        
        <TrafficSimulator />

        {/* Product Capabilities */}
        <section className="w-full max-w-6xl mx-auto my-32 px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4 tracking-tight">Protection built for the edge.</h2>
            <p className="text-lg text-text-muted">Advanced traffic classification without the performance overhead.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <FeatureCard 
                key={i}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </section>

        <Architecture />

        {/* Technical Highlights */}
        <section className="w-full max-w-4xl mx-auto my-32 px-4 flex flex-wrap justify-center gap-4">
          <div className="neu-pill px-6 py-3 text-sm font-bold tracking-widest text-text-primary uppercase">STATEFUL</div>
          <div className="neu-pill px-6 py-3 text-sm font-bold tracking-widest text-text-primary uppercase">DISTRIBUTED</div>
          <div className="neu-pill px-6 py-3 text-sm font-bold tracking-widest text-text-primary uppercase">EDGE-FIRST</div>
          <div className="neu-pill px-6 py-3 text-sm font-bold tracking-widest text-text-primary uppercase">ORIGIN-AWARE</div>
        </section>

        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
