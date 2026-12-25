
import React, { useEffect, useRef, useState } from "react";
import {
  UserRound,
  Camera,
  Upload,
  Trash2,
  Plus,
  X,
  Save,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Award,
  Globe,
  Mail,
  Phone,
  Search,
  Sparkles,
  FileText,
  Download,
  Eye,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const initialProfile = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  bio: "",
  college: "",
  city: "",
  state: "",
  degree: "B.Tech",
  branch: "Information Technology",
  graduationYear: "2027",
  targetRole: "",
  preferredLocation: "",
  github: "",
  linkedin: "",
  portfolio: "",
};

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

const cardClass =
  "rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6";

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="rounded-xl bg-primary/10 p-3 text-primary">
        <Icon size={21} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground">
        {label}
      </label>
      <input
        type={type}
        className={inputClass}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [profilePhoto, setProfilePhoto] = useState("");
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [projects, setProjects] = useState([]);
  const [achievements, setAchievements] = useState([]);

  const [collegeResults, setCollegeResults] = useState([]);
  const [collegeLoading, setCollegeLoading] = useState(false);
  const [showCollegeResults, setShowCollegeResults] = useState(false);

  const [resume, setResume] = useState(null);
  const [resumeMessage, setResumeMessage] = useState("");
  const [resumeError, setResumeError] = useState("");

  const [message, setMessage] = useState("");

  const photoInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const collegeTimerRef = useRef(null);

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Load saved profile
  useEffect(() => {
    try {
      const saved = localStorage.getItem("careerSakhaProfile");

      if (saved) {
        const data = JSON.parse(saved);

        setProfile({ ...initialProfile, ...data });
        setProfilePhoto(data.profilePhoto || "");
        setSkills(data.skills || []);
        setProjects(data.projects || []);
        setAchievements(data.achievements || []);
      }
    } catch (error) {
      console.error("Unable to load saved profile:", error);
    }
  }, []);

  // College autocomplete
  useEffect(() => {
    if (!profile.college || profile.college.trim().length < 2) {
      setCollegeResults([]);
      return;
    }

    clearTimeout(collegeTimerRef.current);

    collegeTimerRef.current = setTimeout(async () => {
      try {
        setCollegeLoading(true);

        const params = new URLSearchParams({
          search: profile.college,
          city: profile.city || "",
          state: profile.state || "",
        });

        const response = await fetch(
          `http://localhost:5000/api/v1/colleges?${params.toString()}`
        );

        if (!response.ok) {
          setCollegeResults([]);
          return;
        }

        const result = await response.json();

        const colleges =
          result?.data?.colleges ||
          result?.colleges ||
          result?.data ||
          [];

        setCollegeResults(
          Array.isArray(colleges) ? colleges : []
        );
      } catch (error) {
        setCollegeResults([]);
      } finally {
        setCollegeLoading(false);
      }
    }, 400);

    return () => clearTimeout(collegeTimerRef.current);
  }, [profile.college, profile.city, profile.state]);

  // Profile photo upload
  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be under 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfilePhoto(reader.result);
    };

    reader.onerror = () => {
      alert("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  const removeProfilePhoto = () => {
    setProfilePhoto("");

    if (photoInputRef.current) {
      photoInputRef.current.value = "";
    }
  };

  // Resume upload
  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setResumeMessage("");
    setResumeError("");

    const extension = file.name.split(".").pop()?.toLowerCase();
    const allowedExtensions = ["pdf", "docx"];

    if (!allowedExtensions.includes(extension)) {
      setResumeError("Please upload a PDF or DOCX resume.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResumeError("Resume size must be under 5 MB.");
      event.target.value = "";
      return;
    }

    const resumeUrl = URL.createObjectURL(file);

    setResume((previous) => {
      if (previous?.url) {
        URL.revokeObjectURL(previous.url);
      }

      return {
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        url: resumeUrl,
      };
    });

    setResumeMessage("Your resume has been selected successfully!");
    event.target.value = "";
  };

  const removeResume = () => {
    setResume((previous) => {
      if (previous?.url) {
        URL.revokeObjectURL(previous.url);
      }
      return null;
    });

    setResumeMessage("");
    setResumeError("");
  };

  // Clean up temporary resume URL
  useEffect(() => {
    return () => {
      if (resume?.url) {
        URL.revokeObjectURL(resume.url);
      }
    };
  }, [resume]);

  // Skills
  const addSkill = () => {
    const newSkill = skillInput.trim();
    if (!newSkill) return;

    const alreadyExists = skills.some(
      (skill) => skill.toLowerCase() === newSkill.toLowerCase()
    );

    if (alreadyExists) {
      setSkillInput("");
      return;
    }

    setSkills((previous) => [...previous, newSkill]);
    setSkillInput("");
  };

  const removeSkill = (skillToRemove) => {
    setSkills((previous) =>
      previous.filter((skill) => skill !== skillToRemove)
    );
  };

  // Projects
  const addProject = () => {
    setProjects((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: "",
        description: "",
        technologies: "",
        github: "",
        demo: "",
      },
    ]);
  };

  const updateProject = (id, field, value) => {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === id
          ? { ...project, [field]: value }
          : project
      )
    );
  };

  const removeProject = (id) => {
    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );
  };

  // Achievements
  const addAchievement = () => {
    setAchievements((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: "",
        organization: "",
        year: "",
      },
    ]);
  };

  const updateAchievement = (id, field, value) => {
    setAchievements((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeAchievement = (id) => {
    setAchievements((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // College selection
  const selectCollege = (college) => {
    updateProfile(
      "college",
      college.name ||
        college.collegeName ||
        college.instituteName ||
        ""
    );

    if (college.city) updateProfile("city", college.city);
    if (college.state) updateProfile("state", college.state);

    setShowCollegeResults(false);
    setCollegeResults([]);
  };

  // Profile completion
  const completionFields = [
    profile.fullName,
    profile.email,
    profile.phone,
    profile.location,
    profile.bio,
    profile.college,
    profile.degree,
    profile.branch,
    profile.graduationYear,
    profile.targetRole,
    profile.github || profile.linkedin || profile.portfolio,
    skills.length > 0,
    projects.length > 0,
    achievements.length > 0,
    profilePhoto,
    Boolean(resume),
  ];

  const completedFields = completionFields.filter(Boolean).length;
  const completion = Math.round(
    (completedFields / completionFields.length) * 100
  );

  // Save profile
  const handleSave = () => {
    const profileData = {
      ...profile,
      profilePhoto,
      skills,
      projects,
      achievements,
    };

    try {
      localStorage.setItem(
        "careerSakhaProfile",
        JSON.stringify(profileData)
      );

      setMessage("Profile saved successfully on this device!");

      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Profile save error:", error);
      setMessage(
        "Unable to save profile. Your profile photo may be too large."
      );
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
              <Sparkles size={16} />
              CAREERSAKHA PROFILE
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-muted-foreground">
              Build your professional identity and let CareerSakha understand your goals.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-md transition hover:opacity-90"
          >
            <Save size={18} />
            Save Profile
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-600">
            {message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="h-28 bg-gradient-to-r from-primary to-violet-500" />

              <div className="-mt-14 px-5 pb-6 text-center">
                <div className="relative mx-auto mb-4 h-28 w-28">
                  <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-card bg-muted shadow-lg">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound
                        size={48}
                        className="text-muted-foreground"
                      />
                    )}
                  </div>

                  <button
                    onClick={() => photoInputRef.current?.click()}
                    className="absolute bottom-0 right-0 rounded-full bg-primary p-3 text-primary-foreground shadow-md transition hover:scale-105"
                    title="Upload profile photo"
                  >
                    <Camera size={17} />
                  </button>

                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </div>

                <h2 className="text-xl font-bold">
                  {profile.fullName || "Your Name"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {profile.targetRole || "Your Target Role"}
                </p>

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => photoInputRef.current?.click()}
                    className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
                  >
                    <Upload size={14} />
                    Upload Photo
                  </button>

                  {profilePhoto && (
                    <button
                      onClick={removeProfilePhoto}
                      className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-500"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  )}
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  JPG, PNG or WEBP · Maximum 5 MB
                </p>
              </div>
            </div>

            {/* Completion */}
            <div className={cardClass}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Profile Completion</h3>
                <span className="text-lg font-extrabold text-primary">
                  {completion}%
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Complete your profile to get better career recommendations.
              </p>
            </div>

            {/* Career Snapshot */}
            <div className={cardClass}>
              <h3 className="mb-4 font-bold">Career Snapshot</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <GraduationCap size={18} className="text-primary" />
                  <div>
                    <p className="font-semibold">
                      {profile.degree || "Degree"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {profile.branch || "Branch"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BriefcaseBusiness size={18} className="text-primary" />
                  <div>
                    <p className="font-semibold">
                      {profile.targetRole || "Target Role"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Career Goal
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-primary" />
                  <div>
                    <p className="font-semibold">
                      {profile.location || "Location"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Preferred Location
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-primary" />
                  <div>
                    <p className="font-semibold">
                      {resume ? "Resume Added" : "No Resume"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Resume Status
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Form */}
          <div className="space-y-6">

            {/* Personal Information */}
            <section className={cardClass}>
              <SectionHeading
                icon={UserRound}
                title="Personal Information"
                description="Tell us about yourself."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  value={profile.fullName}
                  onChange={(e) => updateProfile("fullName", e.target.value)}
                  placeholder="Enter your full name"
                />

                <Field
                  label="Email Address"
                  type="email"
                  value={profile.email}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  placeholder="your@email.com"
                />

                <Field
                  label="Phone Number"
                  value={profile.phone}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                  placeholder="Enter phone number"
                />

                <Field
                  label="Current Location"
                  value={profile.location}
                  onChange={(e) => updateProfile("location", e.target.value)}
                  placeholder="City, State"
                />
              </div>

              <div className="mt-5 space-y-2">
                <label className="text-sm font-semibold">About Me</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={profile.bio}
                  onChange={(e) => updateProfile("bio", e.target.value)}
                  placeholder="Write a short professional introduction..."
                />
              </div>
            </section>

            {/* Education */}
            <section className={cardClass}>
              <SectionHeading
                icon={GraduationCap}
                title="Education"
                description="Add your academic background."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative space-y-2 sm:col-span-2">
                  <label className="text-sm font-semibold">
                    College / University
                  </label>

                  <div className="relative">
                    <input
                      className={inputClass}
                      value={profile.college}
                      onChange={(e) => {
                        updateProfile("college", e.target.value);
                        setShowCollegeResults(true);
                      }}
                      onFocus={() => setShowCollegeResults(true)}
                      placeholder="Search your college name..."
                    />

                    <Search
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                  </div>

                  {showCollegeResults &&
                    profile.college?.length >= 2 && (
                      <div className="absolute z-20 mt-2 max-h-56 w-full overflow-y-auto rounded-xl border border-border bg-card shadow-xl">
                        {collegeLoading && (
                          <p className="p-4 text-sm text-muted-foreground">
                            Searching colleges...
                          </p>
                        )}

                        {!collegeLoading &&
                          collegeResults.length > 0 &&
                          collegeResults.map((college, index) => (
                            <button
                              key={college._id || college.id || index}
                              type="button"
                              onClick={() => selectCollege(college)}
                              className="block w-full border-b border-border px-4 py-3 text-left text-sm transition hover:bg-muted"
                            >
                              <span className="font-semibold">
                                {college.name ||
                                  college.collegeName ||
                                  college.instituteName}
                              </span>
                              <span className="mt-1 block text-xs text-muted-foreground">
                                {[college.city, college.state]
                                  .filter(Boolean)
                                  .join(", ")}
                              </span>
                            </button>
                          ))}

                        {!collegeLoading &&
                          collegeResults.length === 0 && (
                            <p className="p-4 text-xs text-muted-foreground">
                              No suggestions found. You can enter your college name manually.
                            </p>
                          )}
                      </div>
                    )}
                </div>

                <Field
                  label="City"
                  value={profile.city}
                  onChange={(e) => updateProfile("city", e.target.value)}
                  placeholder="College city"
                />

                <Field
                  label="State"
                  value={profile.state}
                  onChange={(e) => updateProfile("state", e.target.value)}
                  placeholder="State"
                />

                <Field
                  label="Degree"
                  value={profile.degree}
                  onChange={(e) => updateProfile("degree", e.target.value)}
                  placeholder="B.Tech"
                />

                <Field
                  label="Branch / Specialization"
                  value={profile.branch}
                  onChange={(e) => updateProfile("branch", e.target.value)}
                  placeholder="Information Technology"
                />

                <Field
                  label="Graduation Year"
                  value={profile.graduationYear}
                  onChange={(e) =>
                    updateProfile("graduationYear", e.target.value)
                  }
                  placeholder="2027"
                />
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                College suggestions require a working backend colleges API. Manual entry is also supported.
              </p>
            </section>

            {/* Resume Management */}
            <section className={cardClass}>
              <SectionHeading
                icon={FileText}
                title="Resume & Documents"
                description="Upload and manage your professional resume."
              />

              {!resume ? (
                <button
                  type="button"
                  onClick={() => resumeInputRef.current?.click()}
                  className="w-full rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-8 text-center transition hover:border-primary hover:bg-primary/10"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Upload size={30} />
                  </div>

                  <h3 className="mt-4 font-bold text-foreground">
                    Upload your resume
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    Select your latest professional resume.
                  </p>

                  <span className="mt-4 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                    Choose File
                  </span>

                  <p className="mt-3 text-xs text-muted-foreground">
                    PDF or DOCX · Maximum 5 MB
                  </p>
                </button>
              ) : (
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FileText size={28} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-all font-bold">
                      {resume.name}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {(resume.size / 1024).toFixed(1)} KB
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-green-600">
                      <CheckCircle2 size={14} />
                      Resume selected
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {resume.type === "application/pdf" && (
                      <a
                        href={resume.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:bg-muted"
                      >
                        <Eye size={15} />
                        Preview
                      </a>
                    )}

                    <a
                      href={resume.url}
                      download={resume.name}
                      className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                    >
                      <Download size={15} />
                      Download
                    </a>

                    <button
                      type="button"
                      onClick={() => resumeInputRef.current?.click()}
                      className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"
                    >
                      <RefreshCw size={15} />
                      Replace
                    </button>

                    <button
                      type="button"
                      onClick={removeResume}
                      className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-500"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>
                </div>
              )}

              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={handleResumeUpload}
              />

              {resumeMessage && (
                <p className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600">
                  <CheckCircle2 size={16} />
                  {resumeMessage}
                </p>
              )}

              {resumeError && (
                <p className="mt-3 text-sm font-medium text-red-500">
                  {resumeError}
                </p>
              )}

              <div className="mt-5 rounded-xl bg-muted/50 p-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={17} className="text-primary" />
                  <p className="text-sm font-semibold">
                    AI Resume Intelligence
                  </p>
                  <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                    Coming Soon
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  In the next stage, CareerSakha will connect your resume
                  with the Resume Analyzer to identify skill gaps,
                  missing keywords and improvement opportunities.
                </p>
              </div>
            </section>

            {/* Skills */}
            <section className={cardClass}>
              <SectionHeading
                icon={Code2}
                title="Skills"
                description="Add your technical and professional skills."
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  className={inputClass}
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="e.g. React, JavaScript, Python..."
                />

                <button
                  type="button"
                  onClick={addSkill}
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Plus size={17} />
                  Add Skill
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {skills.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Your added skills will appear here.
                  </p>
                )}

                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-medium text-primary"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className={cardClass}>
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <SectionHeading
                  icon={Code2}
                  title="Projects & Portfolio"
                  description="Showcase your practical work and projects."
                />

                <button
                  type="button"
                  onClick={addProject}
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary"
                >
                  <Plus size={16} />
                  Add Project
                </button>
              </div>

              {projects.length === 0 && (
                <div className="rounded-xl border border-dashed border-border p-8 text-center">
                  <Code2 size={30} className="mx-auto text-muted-foreground" />
                  <p className="mt-3 font-semibold">
                    No projects added yet
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add your best academic or personal projects.
                  </p>
                </div>
              )}

              <div className="space-y-5">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-bold">Project {index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => removeProject(project.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"
                        aria-label="Remove project"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <Field
                        label="Project Title"
                        value={project.title}
                        onChange={(e) =>
                          updateProject(project.id, "title", e.target.value)
                        }
                        placeholder="Enter project name"
                      />

                      <div className="space-y-2">
                        <label className="text-sm font-semibold">
                          Description
                        </label>
                        <textarea
                          rows={3}
                          className={inputClass}
                          value={project.description}
                          onChange={(e) =>
                            updateProject(
                              project.id,
                              "description",
                              e.target.value
                            )
                          }
                          placeholder="What does this project do?"
                        />
                      </div>

                      <Field
                        label="Technologies Used"
                        value={project.technologies}
                        onChange={(e) =>
                          updateProject(
                            project.id,
                            "technologies",
                            e.target.value
                          )
                        }
                        placeholder="React, Node.js, MongoDB..."
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                          label="GitHub URL"
                          value={project.github}
                          onChange={(e) =>
                            updateProject(project.id, "github", e.target.value)
                          }
                          placeholder="https://github.com/..."
                        />

                        <Field
                          label="Live Demo URL"
                          value={project.demo}
                          onChange={(e) =>
                            updateProject(project.id, "demo", e.target.value)
                          }
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements */}
            <section className={cardClass}>
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <SectionHeading
                  icon={Award}
                  title="Achievements & Certifications"
                  description="Highlight your certifications, awards and accomplishments."
                />

                <button
                  type="button"
                  onClick={addAchievement}
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary"
                >
                  <Plus size={16} />
                  Add Achievement
                </button>
              </div>

              {achievements.length === 0 && (
                <div className="rounded-xl border border-dashed border-border p-8 text-center">
                  <Award size={30} className="mx-auto text-muted-foreground" />
                  <p className="mt-3 font-semibold">
                    No achievements added
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add certifications, awards or competition achievements.
                  </p>
                </div>
              )}

              <div className="space-y-4">
                {achievements.map((item, index) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-bold">
                        Achievement {index + 1}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeAchievement(item.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"
                        aria-label="Remove achievement"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Title"
                        value={item.title}
                        onChange={(e) =>
                          updateAchievement(item.id, "title", e.target.value)
                        }
                        placeholder="Certificate or award name"
                      />

                      <Field
                        label="Organization"
                        value={item.organization}
                        onChange={(e) =>
                          updateAchievement(
                            item.id,
                            "organization",
                            e.target.value
                          )
                        }
                        placeholder="Issuing organization"
                      />

                      <Field
                        label="Year"
                        value={item.year}
                        onChange={(e) =>
                          updateAchievement(item.id, "year", e.target.value)
                        }
                        placeholder="2026"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Career Preferences */}
            <section className={cardClass}>
              <SectionHeading
                icon={BriefcaseBusiness}
                title="Career Preferences"
                description="Help us understand the career you want to build."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Target Job Role"
                  value={profile.targetRole}
                  onChange={(e) => updateProfile("targetRole", e.target.value)}
                  placeholder="Frontend Developer, IT Officer..."
                />

                <Field
                  label="Preferred Work Location"
                  value={profile.preferredLocation}
                  onChange={(e) =>
                    updateProfile("preferredLocation", e.target.value)
                  }
                  placeholder="Remote, Delhi, All India..."
                />
              </div>
            </section>

            {/* Professional Links */}
            <section className={cardClass}>
              <SectionHeading
                icon={Globe}
                title="Professional Links"
                description="Connect your professional profiles and portfolio."
              />

              <div className="space-y-5">
                <Field
                  label="GitHub Profile"
                  value={profile.github}
                  onChange={(e) => updateProfile("github", e.target.value)}
                  placeholder="https://github.com/username"
                />

                <Field
                  label="LinkedIn Profile"
                  value={profile.linkedin}
                  onChange={(e) => updateProfile("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                />

                <Field
                  label="Portfolio Website"
                  value={profile.portfolio}
                  onChange={(e) => updateProfile("portfolio", e.target.value)}
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </section>

            {/* Final Save */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold">
                  Ready to update your profile?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Save your profile details on this device.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSave}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
