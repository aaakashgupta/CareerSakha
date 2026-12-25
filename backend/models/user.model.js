
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const educationSchema = new mongoose.Schema({
  degree: { type: String, trim: true, default: "" },
  institution: { type: String, trim: true, default: "" },
  fieldOfStudy: { type: String, trim: true, default: "" },
  startYear: { type: String, default: "" },
  endYear: { type: String, default: "" },
  grade: { type: String, default: "" },
});

const experienceSchema = new mongoose.Schema({
  jobTitle: { type: String, trim: true, default: "" },
  company: { type: String, trim: true, default: "" },
  employmentType: { type: String, default: "" },
  startDate: { type: Date },
  endDate: { type: Date },
  currentlyWorking: { type: Boolean, default: false },
  description: { type: String, default: "" },
});

const projectSchema = new mongoose.Schema({
  title: { type: String, trim: true, default: "" },
  description: { type: String, default: "" },
  technologies: [{ type: String }],
  projectLink: { type: String, default: "" },
});

const certificationSchema = new mongoose.Schema({
  name: { type: String, trim: true, default: "" },
  organization: { type: String, default: "" },
  issueDate: { type: Date },
  credentialUrl: { type: String, default: "" },
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      maxlength: [50, "Name should be less than 50 characters"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email address",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
    },

    profilePhoto: {
      type: String,
      default: "",
    },

    phone: { type: String, default: "" },
    bio: { type: String, maxlength: 500, default: "" },
    location: { type: String, default: "" },
    headline: { type: String, default: "" },
    dateOfBirth: { type: Date },

    education: {
      type: [educationSchema],
      default: [],
    },

    skills: {
      type: [String],
      default: [],
    },

    experience: {
      type: [experienceSchema],
      default: [],
    },

    projects: {
      type: [projectSchema],
      default: [],
    },

    certifications: {
      type: [certificationSchema],
      default: [],
    },

    careerGoals: {
      type: [String],
      default: [],
    },

    preferredJobRole: {
      type: String,
      default: "",
    },

    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },

    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
    },

    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: [true, "Role is required"],
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
