import Role from "../models/role.model.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const registerUserService = async (data) => {
  const { name, email, password } = data;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const userCount = await User.countDocuments();
  const roleName = userCount === 0 ? "admin" : "user";

  const role = await getOrCreateRole(roleName);

  const createdUser = await User.create({
    name,
    email,
    password,
    role: role._id,
  });

  return createdUser;
};

const getOrCreateRole = async (roleName) => {
  const role = await Role.findOne({ name: roleName });

  if (role) return role;

  return await Role.create({
    name: roleName,
  });
};

export const generateToken = async (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );
};