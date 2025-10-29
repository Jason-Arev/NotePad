// Temporary bypass for rate limiting when Upstash is unavailable
const rateLimiterBypass = async (req, res, next) => {
  // Simply pass through all requests without rate limiting
  console.log('Rate limiting bypassed - using temporary middleware');
  next();
};

export default rateLimiterBypass;