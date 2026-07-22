//Imports
import express from "express";
import cors from "cors";
import config from "@/config";
import type { CorsOptions } from "cors";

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

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

app.listen(config.PORT, () => {
  console.log(`Server running on http://localhost:${config.PORT}`);
});
