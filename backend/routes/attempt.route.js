import express from "express";
import {
  startAttempt,
  saveProgressiveAnswers,
  submitAttempt,
  getAttemptResult,
  getUserHistory,
  getUserDashboardStats,
} from "../controllers/attempt.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const attemptRouter = express.Router();

// Apply auth middleware only to /attempt routes
attemptRouter.use("/attempts", authMiddleware);

attemptRouter.get("/attempts/dashboard", getUserDashboardStats);
attemptRouter.get("/attempts/history", getUserHistory);

attemptRouter.post("/attempts", startAttempt);
attemptRouter.post("/attempts/:id/save", saveProgressiveAnswers);
attemptRouter.post("/attempts/:id/submit", submitAttempt);
attemptRouter.get("/attempts/:id", getAttemptResult);

export default attemptRouter;
