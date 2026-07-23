import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import path from "path";

const app = express();

import "./Utils/db.js";

import authRouter from "./routes/auth.route.js";
import categoryRouter from "./routes/category.routes.js";
import quizRouter from "./routes/quiz.route.js";
import questionRouter from "./routes/question.route.js";
import attemptRouter from "./routes/attempt.route.js";
import leaderboardRouter from "./routes/leaderboard.route.js";
import userRouter from "./routes/user.route.js";
//import aiRouter from "./routes/ai.route.js";
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);
//middleware-helps to parse json
const jsonMiddleware = express.json();
app.use(jsonMiddleware);

// Server static uploads
app.use("/uploads",express.static ("uploads"));

//attach routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1", categoryRouter);
app.use("/api/v1", quizRouter);
app.use("/api/v1", questionRouter);
app.use("/api/v1", attemptRouter);
app.use("/api/v1", leaderboardRouter);
app.use("/api/v1", userRouter);
//app.use("/api/v1", aiRouter);
app.get("/api/data", (req, res) => {
  res.json({ message: "Hello" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});