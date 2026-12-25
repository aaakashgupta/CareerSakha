import express from "express";
import { startLiveAvatarSession } from "../Controllers/liveAvatar.controller.js";

const router = express.Router();

router.post("/liveavatar/session", startLiveAvatarSession);

export default router;