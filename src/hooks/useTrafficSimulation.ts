import { useState, useEffect, useCallback, useRef } from 'react';
import { seededRandom, generateSafeIP } from '../lib/utils';

export interface DataPoint {
  time: string;
  allowed: number;
  blocked: number;
  isAttack: boolean;
}

export interface SimEvent {
  id: string;
  time: string;
  action: 'ALLOW' | 'BLOCK';
  node: string;
  ip: string;
  reason?: string;
}

export interface EdgeNode {
  id: string;
  name: string;
  status: 'healthy' | 'stressed';
}

const INITIAL_NODES: EdgeNode[] = [
  { id: 'us-east', name: 'edge-us-east', status: 'healthy' },
  { id: 'us-west', name: 'edge-us-west', status: 'healthy' },
  { id: 'eu-west', name: 'edge-eu-west', status: 'healthy' },
  { id: 'eu-central', name: 'edge-eu-central', status: 'healthy' },
  { id: 'ap-south', name: 'edge-ap-south', status: 'healthy' },
  { id: 'ap-northeast', name: 'edge-ap-northeast', status: 'healthy' },
];

const HISTORY_LENGTH = 60;

export function useTrafficSimulation() {
  const [attackMode, setAttackMode] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubIndex, setScrubIndex] = useState(HISTORY_LENGTH - 1);
  
  const [data, setData] = useState<DataPoint[]>([]);
  const [recentEvents, setRecentEvents] = useState<SimEvent[]>([]);
  const [edgeNodes, setEdgeNodes] = useState<EdgeNode[]>(INITIAL_NODES);
  const [ticker, setTicker] = useState<string | null>(null);
  
  // Seed for random variations during attack
  const seedRef = useRef(Math.floor(Math.random() * 10000));
  const tickCountRef = useRef(0);
  
  // Initialize data
  useEffect(() => {
    const initialData: DataPoint[] = [];
    const now = new Date();
    for (let i = HISTORY_LENGTH - 1; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 1000);
      initialData.push({
        time: `${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`,
        allowed: Math.floor(Math.random() * 50) + 12000,
        blocked: Math.floor(Math.random() * 10) + 140,
        isAttack: false,
      });
    }
    setData(initialData);
  }, []);

  const tick = useCallback(() => {
    tickCountRef.current += 1;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Generate new data point
    const time = new Date();
    const timeStr = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`;
    
    let allowed = Math.floor(Math.random() * 500) + 11800; // ambient jitter
    let blocked = Math.floor(Math.random() * 20) + 130; // ambient jitter
    
    if (attackMode) {
      const rng = seededRandom(seedRef.current + tickCountRef.current);
      // Spike with seeded jitter
      blocked = Math.floor(rng() * 500000) + 2000000;
      if (import.meta.env.DEV && tickCountRef.current % 10 === 0) {
        console.debug('sim seed:', seedRef.current + tickCountRef.current, 'blocked:', blocked);
      }
    }

    const newPoint = { time: timeStr, allowed, blocked, isAttack: attackMode };

    setData(prev => {
      const next = [...prev, newPoint];
      if (next.length > HISTORY_LENGTH) next.shift();
      return next;
    });

    // Update scrubber index if we are not scrubbing so the UI stays at the "end"
    if (!isScrubbing) {
      setScrubIndex(HISTORY_LENGTH - 1);
    }

    // Generate events
    if (!isReducedMotion || tickCountRef.current % 3 === 0) {
      const numEvents = attackMode ? (Math.floor(Math.random() * 2) + 2) : (tickCountRef.current % 4 === 0 ? 1 : 0);
      
      if (numEvents > 0) {
        const newEvents: SimEvent[] = [];
        for(let i = 0; i < numEvents; i++) {
          const action = attackMode && Math.random() > 0.1 ? 'BLOCK' : 'ALLOW';
          const node = INITIAL_NODES[Math.floor(Math.random() * INITIAL_NODES.length)].name;
          newEvents.push({
            id: Math.random().toString(36).substring(7),
            time: timeStr,
            action,
            node,
            ip: generateSafeIP(),
            reason: action === 'BLOCK' ? '(rate limit)' : undefined
          });
        }
        
        setRecentEvents(prev => {
          const combined = [...newEvents, ...prev];
          return combined.slice(0, 5); // Keep last 5
        });
        
        if (newEvents.length > 0) {
          setTicker(`${newEvents[0].action} ${newEvents[0].ip}`);
        }
      }
    }

    // Node status flashing
    if (attackMode) {
      setEdgeNodes(prev => prev.map(node => ({
        ...node,
        status: Math.random() > 0.7 ? 'stressed' : 'healthy'
      })));
    } else {
      setEdgeNodes(INITIAL_NODES);
    }
  }, [attackMode, isScrubbing]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    const handleVisibility = () => {
      if (document.hidden) {
        clearInterval(interval);
      } else if (!isScrubbing) {
        interval = setInterval(tick, 1000);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    if (!isScrubbing && !document.hidden) {
      interval = setInterval(tick, 1000);
    }

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [tick, isScrubbing]);

  // When attack mode changes, generate a new seed
  useEffect(() => {
    if (attackMode) {
      seedRef.current = Math.floor(Math.random() * 10000);
    }
  }, [attackMode]);

  // Derive active data point for metrics
  const activeDataPoint = data[Math.min(scrubIndex, data.length - 1)] || { allowed: 12400, blocked: 142, isAttack: false };

  // Calculate ambient origin load (jittering around 31%)
  const originLoadJitter = Math.floor(Math.random() * 3);
  const originLoad = activeDataPoint.isAttack ? 33 + originLoadJitter : 30 + originLoadJitter;

  const currentMetrics = {
    requestsPerSec: activeDataPoint.isAttack ? `${(activeDataPoint.blocked / 1000000).toFixed(2)}M` : `${(activeDataPoint.allowed / 1000).toFixed(1)}K`,
    requestsBlocked: activeDataPoint.isAttack ? `${(activeDataPoint.blocked / 1000000).toFixed(2)}M` : activeDataPoint.blocked.toString(),
    originLoad: `${originLoad}%`,
    edgeDecision: activeDataPoint.isAttack ? "BLOCK" : "ALLOW",
  };

  return {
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
    historyLength: HISTORY_LENGTH
  };
}
