import { createLiveAvatarSession } from "../services/liveAvatar.service.js";

export const startLiveAvatarSession = async (req, res) => {
  try {
    const { avatarId, isSandbox = true } = req.body;

    if (!avatarId) {
      return res.status(400).json({
        success: false,
        message: "avatarId is required",
      });
    }

    const session = await createLiveAvatarSession({
      avatarId,
      isSandbox,
    });

    return res.status(200).json({
      success: true,
      message: "LiveAvatar session created successfully",
      data: session,
    });
  } catch (error) {
    console.error("LIVEAVATAR ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create LiveAvatar session",
      error: error?.cause || null,
    });
  }
};