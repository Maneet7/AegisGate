import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simple seeded PRNG (Mulberry32)
export function seededRandom(seed: number) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

// Generate a random RFC 5737 documentation IP
export function generateSafeIP(rng: () => number = Math.random) {
  const ranges = [
    "192.0.2.",    // TEST-NET-1
    "198.51.100.", // TEST-NET-2
    "203.0.113."   // TEST-NET-3
  ];
  const prefix = ranges[Math.floor(rng() * ranges.length)];
  const suffix = Math.floor(rng() * 254) + 1; // 1-254
  return prefix + suffix;
}
