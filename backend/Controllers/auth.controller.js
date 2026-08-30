import Role from "../models/role.model.js";
import User from "../models/user.model.js";

import {
  generateToken,
  registerUserService,
} from "../services/auth.service.js";

// =========================
// REGISTER USER
// =========================
export const registerUser = async (req, res) => {
  try {
    const result = await registerUserService(req.body);

    return res.status(201).json({
      message: "User created successfully",
      data: result,
    });
  } catch (error) {
    console.log("Register Error:", error);

    return res.status(400).json({
      message: error.message || "Unable to register user",
    });
  }
};

// =========================
// LOGIN USER
// =========================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    // Find user
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).populate("role");

    if (!user) {
      return res.status(401).json({
        message: "Invalid Email or Password !!",
      });
    }

    // Compare entered password with bcrypt hashed password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Email or Password !!",
      });
    }

    // Generate JWT
    const accessToken = await generateToken(user._id);

    console.log("Login successful for:", user.email);

    return res.status(200).json({
      message: "Login successful !!",
      accessToken,
      user,
    });
  } catch (error) {
    console.log("Login Error:", error);

    return res.status(500).json({
      message: "Something went wrong during login",
    });
  }
};

// =========================
// DELETE USER
// =========================
export const deleteUser = async (req, res) => {
  return res.json({
    message: "user deleted successfully",
  });
};

// =========================
// CHANGE USER ROLE
// =========================
export const changeUserRole = async (req, res) => {
  const { userId, role } = req.body;

  let user = null;

  try {
    user = await User.findOne({
      _id: userId,
    }).populate("role");
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      message: "User id is invalid",
    });
  }

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (user.role.name === role) {
    return res.status(400).json({
      message: "User already has this role",
    });
  }

  const roleOb = await Role.findOne({
    name: role,
  });

  if (!roleOb) {
    return res.status(404).json({
      message: "Role not found",
    });
  }

  user.role = roleOb;

  const result = await user.save();

  return res.json({
    message: "user role changed successfully",
    user: result,
  });
};