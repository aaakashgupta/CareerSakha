
import express from "express";

import {
  getProfile,
  updateProfile,
  updateAvatar,
  updatePassword,
  getAllUser,
  updateUserStatus,
} from "../controllers/user.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleCheckMiddleware } from "../middlewares/roleCheckMiddleware.js";
import upload from "../middlewares/upload.middleware.js";

const userRouter = express.Router();

// Authentication required
userRouter.use("/users", authMiddleware);

// Student routes
userRouter.get("/users/profile", getProfile);
userRouter.put("/users/profile", updateProfile);
userRouter.put("/users/avatar", upload.single("avatar"), updateAvatar);
userRouter.put("/users/password", updatePassword);

// Admin routes
userRouter.get("/users", roleCheckMiddleware, getAllUser);
userRouter.patch(
  "/users/:userId/status",
  roleCheckMiddleware,
  updateUserStatus
);

export default userRouter;
