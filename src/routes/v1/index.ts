import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Chronicle API",
    status: "ok",
    version: "v1.0.0",
    docs: "chronicle-api.vercel.app",
    timestamp: new Date().toISOString(),
  });
});

export default router;
