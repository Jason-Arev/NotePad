import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

import dotenv from 'dotenv';

dotenv.config();

let ratelimit;

try {
  // Validate environment variables first
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    console.warn('Missing Upstash Redis credentials. Rate limiting will be disabled.');
    ratelimit = null;
  } else {
    // Create Redis connection with explicit configuration
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
      retry: {
        retries: 3,
        backoff: (retryCount) => Math.exp(retryCount) * 50,
      },
    });

    // create a ratelimiter that allows 100 requests per minute
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, "60 s"),
      analytics: true,
    });
  }
} catch (error) {
  console.error('Failed to initialize Upstash Redis:', error);
  ratelimit = null;
}

export default ratelimit;