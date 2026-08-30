import {
  User,
  FileText,
  GraduationCap,
  Code2,
  FolderGit2,
  Briefcase,
  Award,
  Trophy,
  Star,
  Languages,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";

const ResumeForm = ({ data, setData }) => {
  // ==========================================
  // COMMON STYLES
  // ==========================================

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const textareaClass =
    "w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const sectionClass =
    "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm";

  // ==========================================
  // PERSONAL INFORMATION
  // ==========================================

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      personalInfo: {
        ...(prev.personalInfo || {}),
        [name]: value,
      },
    }));
  };

  // ==========================================
  // PROFESSIONAL SUMMARY
  // ==========================================

  const handleSummaryChange = (e) => {
    setData((prev) => ({
      ...prev,
      summary: e.target.value,
    }));
  };

  // ==========================================
  // PROFILE PHOTO
  // ==========================================

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setData((prev) => ({
        ...prev,
        personalInfo: {
          ...(prev.personalInfo || {}),
          photo: reader.result,
        },
      }));
    };

    reader.readAsDataURL(file);
  };

  // ==========================================
  // EDUCATION
  // ==========================================

  const addEducation = () => {
    setData((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        {
          college: "",
          degree: "",
          branch: "",
          cgpa: "",
          year: "",
        },
      ],
    }));
  };

  const updateEducation = (index, field, value) => {
    setData((prev) => {
      const updated = [...(prev.education || [])];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        education: updated,
      };
    });
  };

  const removeEducation = (index) => {
    setData((prev) => ({
      ...prev,
      education: (prev.education || []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  // ==========================================
  // TECHNICAL SKILLS
  // ==========================================

  const skillCategories = [
    {
      key: "frontend",
      label: "Frontend",
      placeholder:
        "HTML5, CSS3, JavaScript, React.js, Tailwind CSS",
    },
    {
      key: "backend",
      label: "Backend",
      placeholder:
        "Node.js, Express.js, REST API",
    },
    {
      key: "database",
      label: "Database",
      placeholder:
        "MongoDB, MySQL, PostgreSQL",
    },
    {
      key: "tools",
      label: "Tools",
      placeholder:
        "Git, GitHub, VS Code, Postman",
    },
    {
      key: "concepts",
      label: "Concepts",
      placeholder:
        "CRUD, API, OOP, Responsive Design, Problem Solving",
    },
  ];

  const handleSkillChange = (
    category,
    value
  ) => {
    const skills = value
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    setData((prev) => ({
      ...prev,
      technicalSkills: {
        ...(prev.technicalSkills || {}),
        [category]: skills,
      },
    }));
  };

  // ==========================================
  // PROJECTS
  // ==========================================

  const addProject = () => {
    setData((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        {
          title: "",
          description: "",
          github: "",
          live: "",
          techStack: [],
        },
      ],
    }));
  };

  const updateProject = (
    index,
    field,
    value
  ) => {
    setData((prev) => {
      const updated = [...(prev.projects || [])];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        projects: updated,
      };
    });
  };

  const removeProject = (index) => {
    setData((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  // ==========================================
  // EXPERIENCE
  // ==========================================

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        {
          company: "",
          role: "",
          duration: "",
          description: "",
        },
      ],
    }));
  };

  const updateExperience = (
    index,
    field,
    value
  ) => {
    setData((prev) => {
      const updated = [
        ...(prev.experience || []),
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        experience: updated,
      };
    });
  };

  const removeExperience = (index) => {
    setData((prev) => ({
      ...prev,
      experience: (
        prev.experience || []
      ).filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // CERTIFICATES
  // ==========================================

  const addCertificate = () => {
    setData((prev) => ({
      ...prev,
      certificates: [
        ...(prev.certificates || []),
        {
          title: "",
          organization: "",
          year: "",
        },
      ],
    }));
  };

  const updateCertificate = (
    index,
    field,
    value
  ) => {
    setData((prev) => {
      const updated = [
        ...(prev.certificates || []),
      ];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        certificates: updated,
      };
    });
  };

  const removeCertificate = (index) => {
    setData((prev) => ({
      ...prev,
      certificates: (
        prev.certificates || []
      ).filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // ACHIEVEMENTS
  // ==========================================

  const addAchievement = () => {
    setData((prev) => ({
      ...prev,
      achievements: [
        ...(prev.achievements || []),
        "",
      ],
    }));
  };

  const updateAchievement = (
    index,
    value
  ) => {
    setData((prev) => {
      const updated = [
        ...(prev.achievements || []),
      ];

      updated[index] = value;

      return {
        ...prev,
        achievements: updated,
      };
    });
  };

  const removeAchievement = (index) => {
    setData((prev) => ({
      ...prev,
      achievements: (
        prev.achievements || []
      ).filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // STRENGTHS
  // ==========================================

  const addStrength = () => {
    setData((prev) => ({
      ...prev,
      strengths: [
        ...(prev.strengths || []),
        "",
      ],
    }));
  };

  const updateStrength = (
    index,
    value
  ) => {
    setData((prev) => {
      const updated = [
        ...(prev.strengths || []),
      ];

      updated[index] = value;

      return {
        ...prev,
        strengths: updated,
      };
    });
  };

  const removeStrength = (index) => {
    setData((prev) => ({
      ...prev,
      strengths: (
        prev.strengths || []
      ).filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // LANGUAGES
  // ==========================================

  const addLanguage = () => {
    setData((prev) => ({
      ...prev,
      languages: [
        ...(prev.languages || []),
        "",
      ],
    }));
  };

  const updateLanguage = (
    index,
    value
  ) => {
    setData((prev) => {
      const updated = [
        ...(prev.languages || []),
      ];

      updated[index] = value;

      return {
        ...prev,
        languages: updated,
      };
    });
  };

  const removeLanguage = (index) => {
    setData((prev) => ({
      ...prev,
      languages: (
        prev.languages || []
      ).filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="space-y-6">

      {/* ======================================
          PERSONAL INFORMATION
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-2">
            <User className="h-5 w-5 text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Personal Information
            </h2>

            <p className="text-sm text-gray-500">
              Add your contact and profile details
            </p>
          </div>

        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={
              data.personalInfo?.name || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={
              data.personalInfo?.email || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={
              data.personalInfo?.phone || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="text"
            name="address"
            placeholder="City, State, Country"
            value={
              data.personalInfo?.address || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            value={
              data.personalInfo?.linkedin || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="text"
            name="github"
            placeholder="GitHub URL"
            value={
              data.personalInfo?.github || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

          <input
            type="text"
            name="portfolio"
            placeholder="Portfolio URL"
            value={
              data.personalInfo?.portfolio || ""
            }
            onChange={handlePersonalChange}
            className={inputClass}
          />

        </div>

        {/* PHOTO */}

        <div className="mt-5 rounded-xl border border-dashed border-gray-300 p-4">

          <div className="flex flex-wrap items-center gap-4">

            {data.personalInfo?.photo && (
              <img
                src={data.personalInfo.photo}
                alt="Profile"
                className="h-20 w-20 rounded-full border-2 border-gray-200 object-cover"
              />
            )}

            <div>

              <p className="font-semibold">
                Profile Photo
              </p>

              <p className="mb-3 text-sm text-gray-500">
                Optional
              </p>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">

                <Upload className="h-4 w-4" />

                Upload Photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

              </label>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================
          PROFESSIONAL SUMMARY
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-indigo-100 p-2">
            <FileText className="h-5 w-5 text-indigo-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Professional Summary
            </h2>

            <p className="text-sm text-gray-500">
              Write a concise career introduction
            </p>
          </div>

        </div>

        <textarea
          rows="6"
          placeholder="Example: Motivated B.Tech Information Technology student with a strong foundation in web development and MERN stack. Seeking opportunities to apply technical skills, contribute to real-world projects, and gain practical industry experience."
          value={data.summary || ""}
          onChange={handleSummaryChange}
          className={textareaClass}
        />

        <div className="mt-2 flex justify-between text-xs text-gray-500">

          <span>
            Recommended: 3–5 lines
          </span>

          <span>
            {(data.summary || "").length} characters
          </span>

        </div>

      </section>


      {/* ======================================
          EDUCATION
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-purple-100 p-2">
              <GraduationCap className="h-5 w-5 text-purple-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Education
              </h2>

              <p className="text-sm text-gray-500">
                Add your academic qualifications
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addEducation}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-5">

          {(data.education || []).map(
            (item, index) => (

              <div
                key={index}
                className="rounded-xl border bg-gray-50 p-4"
              >

                <div className="mb-4 flex items-center justify-between">

                  <h3 className="font-semibold">
                    Education {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      removeEducation(index)
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                </div>

                <div className="grid gap-3 md:grid-cols-2">

                  <input
                    type="text"
                    placeholder="College / University"
                    value={item.college || ""}
                    onChange={(e) =>
                      updateEducation(
                        index,
                        "college",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="Degree"
                    value={item.degree || ""}
                    onChange={(e) =>
                      updateEducation(
                        index,
                        "degree",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="Branch / Specialization"
                    value={item.branch || ""}
                    onChange={(e) =>
                      updateEducation(
                        index,
                        "branch",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="CGPA / Percentage"
                    value={item.cgpa || ""}
                    onChange={(e) =>
                      updateEducation(
                        index,
                        "cgpa",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="Year / Duration (2023 - 2027)"
                    value={item.year || ""}
                    onChange={(e) =>
                      updateEducation(
                        index,
                        "year",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          TECHNICAL SKILLS
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-green-100 p-2">
            <Code2 className="h-5 w-5 text-green-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Technical Skills
            </h2>

            <p className="text-sm text-gray-500">
              Add skills category-wise
            </p>
          </div>

        </div>

        <div className="space-y-4">

          {skillCategories.map(
            (category) => {

              const values =
                data.technicalSkills?.[
                  category.key
                ] || [];

              return (
                <div key={category.key}>

                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {category.label}
                  </label>

                  <input
                    type="text"
                    placeholder={category.placeholder}
                    value={values.join(", ")}
                    onChange={(e) =>
                      handleSkillChange(
                        category.key,
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                </div>
              );
            }
          )}

        </div>

      </section>


      {/* ======================================
          PROJECTS
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-orange-100 p-2">
              <FolderGit2 className="h-5 w-5 text-orange-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Projects
              </h2>

              <p className="text-sm text-gray-500">
                Showcase your best projects
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-5">

          {(data.projects || []).map(
            (project, index) => (

              <div
                key={index}
                className="rounded-xl border bg-gray-50 p-4"
              >

                <div className="mb-4 flex items-center justify-between">

                  <h3 className="font-semibold">
                    Project {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      removeProject(index)
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                </div>

                <div className="space-y-3">

                  <input
                    type="text"
                    placeholder="Project Name"
                    value={project.title || ""}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <textarea
                    rows="5"
                    placeholder="Describe what you built, your contribution, key features and results..."
                    value={
                      project.description ||
                      ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                    className={textareaClass}
                  />

                  <input
                    type="text"
                    placeholder="Tech Stack: React, Node.js, MongoDB, Express"
                    value={(
                      project.techStack ||
                      []
                    ).join(", ")}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "techStack",
                        e.target.value
                          .split(",")
                          .map((item) =>
                            item.trim()
                          )
                          .filter(Boolean)
                      )
                    }
                    className={inputClass}
                  />

                  <div className="grid gap-3 md:grid-cols-2">

                    <input
                      type="text"
                      placeholder="GitHub URL"
                      value={
                        project.github || ""
                      }
                      onChange={(e) =>
                        updateProject(
                          index,
                          "github",
                          e.target.value
                        )
                      }
                      className={inputClass}
                    />

                    <input
                      type="text"
                      placeholder="Live Demo URL"
                      value={
                        project.live || ""
                      }
                      onChange={(e) =>
                        updateProject(
                          index,
                          "live",
                          e.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          EXPERIENCE
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-cyan-100 p-2">
              <Briefcase className="h-5 w-5 text-cyan-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Experience
              </h2>

              <p className="text-sm text-gray-500">
                Add internships or work experience
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-5">

          {(data.experience || []).map(
            (exp, index) => (

              <div
                key={index}
                className="rounded-xl border bg-gray-50 p-4"
              >

                <div className="mb-4 flex items-center justify-between">

                  <h3 className="font-semibold">
                    Experience {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      removeExperience(index)
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                </div>

                <div className="space-y-3">

                  <div className="grid gap-3 md:grid-cols-2">

                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company || ""}
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "company",
                          e.target.value
                        )
                      }
                      className={inputClass}
                    />

                    <input
                      type="text"
                      placeholder="Job Role"
                      value={exp.role || ""}
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "role",
                          e.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                  <input
                    type="text"
                    placeholder="Duration (Jan 2025 - Jun 2025)"
                    value={exp.duration || ""}
                    onChange={(e) =>
                      updateExperience(
                        index,
                        "duration",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <textarea
                    rows="5"
                    placeholder="Describe responsibilities, achievements and technologies used..."
                    value={
                      exp.description || ""
                    }
                    onChange={(e) =>
                      updateExperience(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                    className={textareaClass}
                  />

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          CERTIFICATIONS
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-yellow-100 p-2">
              <Award className="h-5 w-5 text-yellow-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Certifications
              </h2>

              <p className="text-sm text-gray-500">
                Add relevant certifications
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addCertificate}
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-5">

          {(data.certificates || []).map(
            (certificate, index) => (

              <div
                key={index}
                className="rounded-xl border bg-gray-50 p-4"
              >

                <div className="mb-4 flex items-center justify-between">

                  <h3 className="font-semibold">
                    Certificate {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      removeCertificate(index)
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                </div>

                <div className="grid gap-3 md:grid-cols-2">

                  <input
                    type="text"
                    placeholder="Certificate Name"
                    value={
                      certificate.title || ""
                    }
                    onChange={(e) =>
                      updateCertificate(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="Organization"
                    value={
                      certificate.organization ||
                      ""
                    }
                    onChange={(e) =>
                      updateCertificate(
                        index,
                        "organization",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    type="text"
                    placeholder="Year / Date"
                    value={
                      certificate.year || ""
                    }
                    onChange={(e) =>
                      updateCertificate(
                        index,
                        "year",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                </div>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          ACHIEVEMENTS & ACTIVITIES
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-red-100 p-2">
              <Trophy className="h-5 w-5 text-red-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Achievements & Activities
              </h2>

              <p className="text-sm text-gray-500">
                Add achievements, activities and
                participation
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addAchievement}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-3">

          {(data.achievements || []).map(
            (achievement, index) => (

              <div
                key={index}
                className="flex gap-2"
              >

                <input
                  type="text"
                  placeholder={`Achievement / Activity ${
                    index + 1
                  }`}
                  value={achievement}
                  onChange={(e) =>
                    updateAchievement(
                      index,
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() =>
                    removeAchievement(index)
                  }
                  className="rounded-xl p-3 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          STRENGTHS
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-pink-100 p-2">
              <Star className="h-5 w-5 text-pink-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Strengths
              </h2>

              <p className="text-sm text-gray-500">
                Add your professional strengths
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addStrength}
            className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-3">

          {(data.strengths || []).map(
            (strength, index) => (

              <div
                key={index}
                className="flex gap-2"
              >

                <input
                  type="text"
                  placeholder={`Strength ${
                    index + 1
                  }`}
                  value={strength}
                  onChange={(e) =>
                    updateStrength(
                      index,
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() =>
                    removeStrength(index)
                  }
                  className="rounded-xl p-3 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

              </div>

            )
          )}

        </div>

      </section>


      {/* ======================================
          LANGUAGES
      ====================================== */}

      <section className={sectionClass}>

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-teal-100 p-2">
              <Languages className="h-5 w-5 text-teal-600" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Languages
              </h2>

              <p className="text-sm text-gray-500">
                Add languages you know
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={addLanguage}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>

        </div>

        <div className="space-y-3">

          {(data.languages || []).map(
            (language, index) => (

              <div
                key={index}
                className="flex gap-2"
              >

                <input
                  type="text"
                  placeholder={`Language ${
                    index + 1
                  } (Example: English)`}
                  value={language}
                  onChange={(e) =>
                    updateLanguage(
                      index,
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() =>
                    removeLanguage(index)
                  }
                  className="rounded-xl p-3 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

              </div>

            )
          )}

        </div>

      </section>

    </div>
  );
};

export default ResumeForm;