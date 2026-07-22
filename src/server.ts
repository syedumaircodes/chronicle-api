//Imports
import express from "express";
import cors from "cors";
import config from "@/config";
import limiter from "@/lib/rate_limiter";
import v1Routes from "@/routes/v1/index";
import type { CorsOptions } from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import helmet from "helmet";

// Core functionality
const app = express();

// Enable CORS
const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (
      config.NODE_ENV == "development" ||
      !origin ||
      config.WHITELIST_ORIGINS.includes(origin)
    ) {
      callback(null, true);
    } else {
      callback(
        new Error(`CORS error: ${origin} is not allowed by cors`),
        false,
      );
    }
  },
};
app.use(cors(corsOptions));

// JSON Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression({ threshold: 1024 })); // we only compress files larger than 1KB
app.use(helmet()); // using helmet for setting HTTP Headers

// API rate limiter
app.use(limiter);
// Routes
(async () => {
  try {
    app.use("/api/v1", v1Routes);
    app.listen(config.PORT, () => {
      console.log(`Server running on http://localhost:${config.PORT}`);
    });
  } catch (err) {
    console.log("Failed to start the server");
    if (config.NODE_ENV == "production") {
      process.exit(1);
    }
  }
})();
