import { rateLimit } from "express-rate-limit";

// 1 minute default window with 60 requests per second using latest rate-limiting headers and not allowing old and deprecated X-Ratelimit headers

const limiter = rateLimit({
  windowMs: 6000,
  limit: 60,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error:
      "You have reached your rate limit for API calls, please try again later",
  },
});

export default limiter;
