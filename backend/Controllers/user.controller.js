
import User from "../models/user.model.js";

const PROFILE_FIELDS = [
  "name",
  "phone",
  "bio",
  "location",
  "headline",
  "dateOfBirth",
  "education",
  "skills",
  "experience",
  "projects",
  "certifications",
  "careerGoals",
  "preferredJobRole",
  "socialLinks",
];

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role?.name || user.role,
  profilePhoto: user.profilePhoto,
  avatar: user.profilePhoto,
  phone: user.phone,
  bio: user.bio,
  location: user.location,
  headline: user.headline,
  dateOfBirth: user.dateOfBirth,
  education: user.education,
  skills: user.skills,
  experience: user.experience,
  projects: user.projects,
  certifications: user.certifications,
  careerGoals: user.careerGoals,
  preferredJobRole: user.preferredJobRole,
  socialLinks: user.socialLinks,
  status: user.status,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

// GET PROFILE
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      status: "success",
      data: { user: formatUser(user) },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (req.body.email) {
      const email = req.body.email.toLowerCase().trim();

      const exists = await User.findOne({
        email,
        _id: { $ne: user._id },
      });

      if (exists) {
        return res.status(409).json({
          message: "Email already in use",
        });
      }

      user.email = email;
    }

    PROFILE_FIELDS.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        user.set(field, req.body[field]);
      }
    });

    await user.save();

    const updatedUser = await User.findById(user._id).populate("role");

    return res.status(200).json({
      status: "success",
      message: "Profile updated successfully",
      data: { user: formatUser(updatedUser) },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE AVATAR
export const updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a file",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profilePhoto: `/uploads/avatars/${req.file.filename}` },
      { new: true, runValidators: true }
    ).populate("role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      status: "success",
      message: "Avatar uploaded successfully",
      data: { user: formatUser(user) },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE PASSWORD
export const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({
        message: "New password must be at least 8 characters",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await user.comparePassword(oldPassword);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid old password",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Password updated successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADMIN: GET ALL USERS
export const getAllUser = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .populate("role");

    return res.status(200).json({
      status: "success",
      results: users.length,
      data: { users },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADMIN: UPDATE USER STATUS
export const updateUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    if (!["active", "inactive", "suspended"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
      });
    }

    if (userId === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot change your own account status",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { status },
      { new: true, runValidators: true }
    )
      .select("-password")
      .populate("role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      status: "success",
      message: `User status changed to ${status}`,
      data: { user },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
