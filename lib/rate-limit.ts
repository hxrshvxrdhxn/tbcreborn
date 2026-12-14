interface RateLimitOptions {
  windowMs: number;
  max: number;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * In-memory sliding rate limiter suitable for single-server production deployment.
 * Automatically cleans up expired entries on access and periodic sweep.
 */
export class MemoryRateLimiter {
  private store = new Map<string, RateLimitEntry>();
  private readonly windowMs: number;
  private readonly max: number;

  private lastSweep = 0;
  // Hard cap on tracked keys so a flood of distinct IPs cannot exhaust memory.
  private static readonly MAX_KEYS = 10_000;

  constructor(options: RateLimitOptions) {
    this.windowMs = options.windowMs;
    this.max = options.max;
  }

  private sweep(now: number): void {
    if (now - this.lastSweep < 60_000 && this.store.size < MemoryRateLimiter.MAX_KEYS) return;
    this.lastSweep = now;
    this.store.forEach((entry, key) => {
      if (now > entry.resetAt) this.store.delete(key);
    });
    // Still full of live entries: drop the oldest ones.
    while (this.store.size >= MemoryRateLimiter.MAX_KEYS) {
      const oldest = this.store.keys().next().value;
      if (oldest === undefined) break;
      this.store.delete(oldest);
    }
  }

  public isRateLimited(key: string): boolean {
    const now = Date.now();
    this.sweep(now);
    const entry = this.store.get(key);

    if (!entry || now > entry.resetAt) {
      this.store.set(key, { count: 1, resetAt: now + this.windowMs });
      return false;
    }

    if (entry.count >= this.max) {
      return true;
    }

    entry.count++;
    return false;
  }

  public reset(key?: string): void {
    if (key) {
      this.store.delete(key);
    } else {
      this.store.clear();
    }
  }
}

// Pre-configured rate limiters across the application
export const authRateLimiter = new MemoryRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
});

export const contactRateLimiter = new MemoryRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
});

export const analysisRateLimiter = new MemoryRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
});

export const howToRequestLimiter = new MemoryRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
});

export const howToSearchLimiter = new MemoryRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
});

export const visitRateLimiter = new MemoryRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
});

/**
 * Site-wide caps, shared by every visitor. Per-IP limits alone can be dodged
 * by rotating addresses; these put a ceiling on total form traffic and on
 * admin password guesses, whatever the source.
 */
export const globalFormLimiter = new MemoryRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour, across contact, analysis and how-to forms
  max: 40,
});

export const globalAuthLimiter = new MemoryRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes, all admin login attempts
  max: 20,
});

export const GLOBAL_KEY = "all";
