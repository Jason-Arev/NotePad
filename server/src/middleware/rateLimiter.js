import ratelimit from '../config/upstash.js';

// In-memory fallback rate limiter
const memoryStore = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100;

const memoryRateLimit = (identifier) => {
  const now = Date.now();
  const key = `${identifier}:${Math.floor(now / RATE_LIMIT_WINDOW)}`;
  
  const current = memoryStore.get(key) || 0;
  
  if (current >= MAX_REQUESTS) {
    return { success: false, remaining: 0 };
  }
  
  memoryStore.set(key, current + 1);
  
  // Clean up old entries
  for (const [k] of memoryStore) {
    const keyTime = parseInt(k.split(':')[1]) * RATE_LIMIT_WINDOW;
    if (now - keyTime > RATE_LIMIT_WINDOW) {
      memoryStore.delete(k);
    }
  }
  
  return { success: true, remaining: MAX_REQUESTS - current - 1 };
};

const rateLimiter = async (req, res, next) => {
  try {
    const identifier = req.ip || 'anonymous';
    let success = true;
    
    if (ratelimit) {
      // Use Upstash Redis rate limiter if available
      try {
        const result = await ratelimit.limit(identifier);
        success = result.success;
      } catch (error) {
        console.warn('Upstash rate limiter failed, falling back to memory store:', error.message);
        // Fall back to in-memory rate limiter
        const result = memoryRateLimit(identifier);
        success = result.success;
      }
    } else {
      // Use in-memory rate limiter as fallback
      const result = memoryRateLimit(identifier);
      success = result.success;
    }

    if (!success) {
      return res.status(429).json({
        message: 'Too many requests, please try again later',
      });
    }

    next();
  } catch (error) {
    console.error('Rate limiter error:', error);
    // If rate limiting fails completely, allow the request through but log the error
    console.warn('Rate limiting disabled due to error');
    next();
  }
};

export default rateLimiter;