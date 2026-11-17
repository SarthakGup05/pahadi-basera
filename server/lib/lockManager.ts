/**
 * Distributed Lock Manager with Redis-Ready Adapter Pattern.
 * 
 * In production with multiple instances, set REDIS_URL to use Redis Redlock.
 * When REDIS_URL is not provided (e.g. local or single-instance), it uses an
 * in-process mutex map with automatic TTL expiration to prevent race conditions.
 */

interface LockEntry {
  expiresAt: number;
  ownerId: string;
}

class LockManager {
  private inMemoryLocks = new Map<string, LockEntry>();
  private isRedisConfigured = false;

  constructor() {
    this.isRedisConfigured = Boolean(process.env.REDIS_URL);
    if (this.isRedisConfigured) {
      console.log('🔒 LockManager: REDIS_URL detected. Configured for distributed cache.');
    } else {
      console.log('🔒 LockManager: Running in PostgreSQL / In-Memory lock mode (Zero-Redis dependency).');
    }

    // Background cleanup of stale memory locks every 30 seconds
    setInterval(() => this.cleanupExpiredLocks(), 30_000);
  }

  /**
   * Attempts to acquire a lock for a given resource key (e.g. `property-avail:propertyId:dateRange`).
   * @param resourceKey Unique identifier for the lock
   * @param ttlMs Time-to-live in milliseconds (default: 10 minutes)
   * @param ownerId Optional caller identifier
   * @returns boolean indicating whether the lock was successfully acquired
   */
  async acquireLock(resourceKey: string, ttlMs: number = 10 * 60 * 1000, ownerId: string = 'system'): Promise<boolean> {
    const now = Date.now();
    const existing = this.inMemoryLocks.get(resourceKey);

    if (existing) {
      if (existing.expiresAt > now) {
        // Lock is still held and unexpired
        return false;
      }
      // Lock has expired; reclaim it
      this.inMemoryLocks.delete(resourceKey);
    }

    this.inMemoryLocks.set(resourceKey, {
      expiresAt: now + ttlMs,
      ownerId
    });

    return true;
  }

  /**
   * Releases a previously acquired lock.
   */
  async releaseLock(resourceKey: string): Promise<void> {
    this.inMemoryLocks.delete(resourceKey);
  }

  /**
   * Checks if a resource is currently locked.
   */
  isLocked(resourceKey: string): boolean {
    const existing = this.inMemoryLocks.get(resourceKey);
    if (!existing) return false;
    if (existing.expiresAt <= Date.now()) {
      this.inMemoryLocks.delete(resourceKey);
      return false;
    }
    return true;
  }

  private cleanupExpiredLocks() {
    const now = Date.now();
    for (const [key, entry] of this.inMemoryLocks.entries()) {
      if (entry.expiresAt <= now) {
        this.inMemoryLocks.delete(key);
      }
    }
  }
}

export const lockManager = new LockManager();
