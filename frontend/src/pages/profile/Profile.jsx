import { useMemo, useState } from "react";

import {
  Check,
  Eye,
  Lightbulb,
  User,
  FileText,
  Clock3,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  FolderGit2,
  Award,
  Target,
  MapPin,
  Mail,
  Phone,
  Camera,
  Pencil,
  Plus,
  X,
  Save,
} from "lucide-react";

import "./profile.css";


// ======================================================
// DEFAULT PROFILE
// ======================================================

const defaultProfile = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  mobile: "",
  photo: "",

  courseType: "Engineering",
  course: "B.Tech / BE",
  specialization: "Information Technology",

  startYear: "2023",
  endYear: "2027",

  college: "",

  purpose: "Compete & Upskill",

  careerGoals: [],

  currentLocation: "",

  about: "",

  skills: [],

  resume: "",

  experience: [],

  projects: [],

  certifications: [],
};


// ======================================================
// PROFILE SECTIONS
// ======================================================

const sections = [
  {
    id: "basic",
    title: "Basic Details",
    required: true,
    icon: User,
  },

  {
    id: "resume",
    title: "Resume",
    required: false,
    icon: FileText,
  },

  {
    id: "about",
    title: "About",
    required: true,
    icon: Clock3,
  },

  {
    id: "skills",
    title: "Skills",
    required: true,
    icon: Code2,
  },

  {
    id: "education",
    title: "Education",
    required: false,
    icon: GraduationCap,
  },

  {
    id: "experience",
    title: "Experience",
    required: false,
    icon: BriefcaseBusiness,
  },

  {
    id: "projects",
    title: "Projects",
    required: false,
    icon: FolderGit2,
  },

  {
    id: "certifications",
    title: "Certifications",
    required: false,
    icon: Award,
  },
];


// ======================================================
// CAREER GOALS
// ======================================================

const careerGoalOptions = [
  "Full Stack Developer",
  "Front-End Developer",
  "Back-End Developer",
  "MERN Stack Developer",
  "Software Developer",
  "Java Developer",
  "Python Developer",
  "Data Analyst",
  "Data Scientist",
  "DevOps Engineer",
  "Cloud Engineer",
  "UI/UX Designer",
  "Cyber Security",
];


// ======================================================
// PURPOSE OPTIONS
// ======================================================

const purposeOptions = [
  "To find a Job",
  "Compete & Upskill",
  "To Host an Event",
  "To be a Mentor",
];


// ======================================================
// PROFILE COMPONENT
// ======================================================

const Profile = () => {

  const [profile, setProfile] =
    useState(defaultProfile);

  const [activeSection, setActiveSection] =
    useState("basic");

  const [editing, setEditing] =
    useState(true);

  const [newSkill, setNewSkill] =
    useState("");


  // ====================================================
  // UPDATE FIELD
  // ====================================================

  const updateField = (field, value) => {

    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

  };


  // ====================================================
  // SAVE PROFILE
  // ====================================================

  const handleSave = () => {

    localStorage.setItem(
      "careerSakhaProfile",
      JSON.stringify(profile)
    );

    setEditing(false);

    alert("Profile saved successfully!");
  };


  // ====================================================
  // PHOTO
  // ====================================================

  const handlePhoto = (event) => {

    const file =
      event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      alert("Please select an image.");

      return;
    }

    const reader =
      new FileReader();

    reader.onload = () => {

      updateField(
        "photo",
        reader.result
      );

    };

    reader.readAsDataURL(file);
  };


  // ====================================================
  // ADD SKILL
  // ====================================================

  const addSkill = () => {

    const skill =
      newSkill.trim();

    if (!skill) return;

    if (
      profile.skills.some(
        (item) =>
          item.toLowerCase() ===
          skill.toLowerCase()
      )
    ) {

      setNewSkill("");

      return;
    }

    setProfile((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        skill,
      ],
    }));

    setNewSkill("");
  };


  // ====================================================
  // REMOVE SKILL
  // ====================================================

  const removeSkill = (skill) => {

    setProfile((prev) => ({
      ...prev,

      skills:
        prev.skills.filter(
          (item) => item !== skill
        ),
    }));

  };


  // ====================================================
  // CAREER GOAL
  // ====================================================

  const addCareerGoal = (goal) => {

    if (!goal) return;

    if (
      profile.careerGoals.includes(goal)
    ) {
      return;
    }

    setProfile((prev) => ({
      ...prev,

      careerGoals: [
        ...prev.careerGoals,
        goal,
      ],
    }));
  };


  const removeCareerGoal = (goal) => {

    setProfile((prev) => ({
      ...prev,

      careerGoals:
        prev.careerGoals.filter(
          (item) => item !== goal
        ),
    }));

  };


  // ====================================================
  // SECTION COMPLETION
  // ====================================================

  const isSectionComplete = (sectionId) => {

    switch (sectionId) {

      case "basic":

        return Boolean(
          profile.firstName &&
          profile.email &&
          profile.mobile
        );


      case "about":

        return Boolean(
          profile.about
        );


      case "skills":

        return (
          profile.skills.length > 0
        );


      case "education":

        return Boolean(
          profile.college &&
          profile.course &&
          profile.specialization
        );


      case "resume":

        return Boolean(
          profile.resume
        );


      default:

        return false;
    }
  };


  // ====================================================
  // COMPLETION
  // ====================================================

  const completion =
    useMemo(() => {

      const requiredSections =
        sections.filter(
          (section) =>
            section.required
        );

      const completed =
        requiredSections.filter(
          (section) =>
            isSectionComplete(
              section.id
            )
        ).length;

      return Math.round(
        (completed /
          requiredSections.length) *
          100
      );

    }, [profile]);


  // ====================================================
  // ACTIVE CONTENT
  // ====================================================

  const renderSection = () => {

    switch (activeSection) {

      case "basic":

        return (
          <BasicDetails
            profile={profile}
            editing={editing}
            updateField={updateField}
            handlePhoto={handlePhoto}
          />
        );


      case "resume":

        return (
          <ResumeSection
            profile={profile}
            editing={editing}
            updateField={updateField}
          />
        );


      case "about":

        return (
          <AboutSection
            profile={profile}
            editing={editing}
            updateField={updateField}
          />
        );


      case "skills":

        return (
          <SkillsSection
            profile={profile}
            editing={editing}
            newSkill={newSkill}
            setNewSkill={setNewSkill}
            addSkill={addSkill}
            removeSkill={removeSkill}
          />
        );


      case "education":

        return (
          <EducationSection
            profile={profile}
            editing={editing}
            updateField={updateField}
          />
        );


      case "experience":

        return (
          <SimpleSection
            title="Experience"
            description="Add your professional experience."
            icon={
              <BriefcaseBusiness />
            }
            value={profile.experience}
          />
        );


      case "projects":

        return (
          <SimpleSection
            title="Projects"
            description="Showcase your best projects."
            icon={<FolderGit2 />}
            value={profile.projects}
          />
        );


      case "certifications":

        return (
          <SimpleSection
            title="Certifications"
            description="Add your certificates and achievements."
            icon={<Award />}
            value={profile.certifications}
          />
        );


      default:

        return null;
    }
  };


  // ====================================================
  // UI
  // ====================================================

  return (

    <div className="profile-page">


      {/* =================================================
          TOP HEADER
      ================================================= */}

      <header className="profile-topbar">

        <div className="profile-title">

          <div className="profile-title-icon">

            <User size={21} />

          </div>

          <div>

            <h1>
              Complete Your Profile
            </h1>

            <p>
              Build your professional identity
            </p>

          </div>

        </div>


        <div className="profile-top-actions">

          <button
            type="button"
            title="Preview Profile"
          >
            <Eye size={22} />
          </button>

          <button
            type="button"
            title="Profile Tips"
          >
            <Lightbulb size={22} />
          </button>

        </div>

      </header>


      {/* =================================================
          MAIN PROFILE AREA
      ================================================= */}

      <div className="profile-builder">


        {/* =================================================
            LEFT SIDEBAR
        ================================================= */}

        <aside className="profile-sidebar">


          {/* CREATE RESUME */}

          <button
            type="button"
            className="create-resume-card"
            onClick={() =>
              window.location.href =
                "/dashboard/resume-builder"
            }
          >

            <div className="resume-mini-preview">

              <div className="mini-photo" />

              <div className="mini-lines">

                <span />
                <span />
                <span />
                <span />

              </div>

            </div>

            <div>

              <strong>
                Create your Resume
              </strong>

              <small>
                Build a professional resume
              </small>

            </div>

            <FileText size={22} />

          </button>


          {/* COMPLETION */}

          <div className="completion-card">

            <h2>
              Complete your Profile
            </h2>

            <p>
              Stay ahead of the competition by regularly updating your profile.
            </p>

            <div className="completion-row">

              <div className="completion-bar">

                <div
                  style={{
                    width: `${completion}%`,
                  }}
                />

              </div>

              <strong>
                {completion}%
              </strong>

            </div>

          </div>


          {/* SECTIONS */}

          <div className="profile-section-list">

            {sections.map(
              (section) => {

                const Icon =
                  section.icon;

                const completed =
                  isSectionComplete(
                    section.id
                  );

                const active =
                  activeSection ===
                  section.id;

                return (

                  <button
                    key={section.id}
                    type="button"
                    className={`profile-section-item ${
                      active
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveSection(
                        section.id
                      )
                    }
                  >

                    <div
                      className={`section-status ${
                        completed
                          ? "completed"
                          : ""
                      }`}
                    >

                      {completed ? (
                        <Check size={15} />
                      ) : (
                        <Icon size={17} />
                      )}

                    </div>


                    <span>
                      {section.title}
                    </span>


                    {section.required && (
                      <small>
                        Required
                      </small>
                    )}

                  </button>

                );
              }
            )}

          </div>

        </aside>


        {/* =================================================
            RIGHT CONTENT
        ================================================= */}

        <main className="profile-content">


          {/* SECTION HEADER */}

          <div className="content-header">

            <div>

              <h2>

                {
                  sections.find(
                    (section) =>
                      section.id ===
                      activeSection
                  )?.title
                }

              </h2>

              <p>
                Keep your information accurate and up to date.
              </p>

            </div>


            <div className="content-icons">

              <button
                type="button"
                title="Preview"
              >
                <Eye size={21} />
              </button>

              <button
                type="button"
                title="Tips"
              >
                <Lightbulb size={21} />
              </button>

            </div>

          </div>


          {/* CONTENT */}

          <div className="profile-form-container">

            {renderSection()}

          </div>


          {/* SAVE */}

          <div className="profile-save-bar">

            <button
              type="button"
              onClick={handleSave}
              className="save-profile-button"
            >

              <Check size={19} />

              Save

            </button>

          </div>

        </main>

      </div>

    </div>
  );
};


// ======================================================
// BASIC DETAILS
// ======================================================

const BasicDetails = ({
  profile,
  editing,
  updateField,
  handlePhoto,
}) => {

  return (

    <div className="section-form">


      <FormSectionTitle
        title="Basic Details"
        description="Tell us about yourself."
      />


      <div className="basic-profile-grid">


        {/* PHOTO */}

        <div className="photo-column">

          <div className="profile-photo">

            {profile.photo ? (

              <img
                src={profile.photo}
                alt="Profile"
              />

            ) : (

              <User size={48} />

            )}

          </div>


          {editing && (

            <label className="photo-upload">

              <Camera size={16} />

              Change Photo

              <input
                type="file"
                accept="image/*"
                onChange={handlePhoto}
              />

            </label>

          )}

        </div>


        {/* FIELDS */}

        <div className="form-grid">


          <Input
            label="First Name"
            required
            value={profile.firstName}
            placeholder="Akash"
            disabled={!editing}
            onChange={(value) =>
              updateField(
                "firstName",
                value
              )
            }
          />


          <Input
            label="Last Name"
            value={profile.lastName}
            placeholder="Gupta"
            disabled={!editing}
            onChange={(value) =>
              updateField(
                "lastName",
                value
              )
            }
          />


          <div className="full-width">

            <Input
              label="Username"
              required
              value={profile.username}
              placeholder="Enter username"
              disabled={!editing}
              onChange={(value) =>
                updateField(
                  "username",
                  value
                )
              }
            />

          </div>


          <div className="full-width">

            <Input
              label="Email"
              required
              value={profile.email}
              placeholder="you@example.com"
              icon={
                <Mail size={17} />
              }
              disabled={!editing}
              onChange={(value) =>
                updateField(
                  "email",
                  value
                )
              }
            />

          </div>


          <div className="full-width">

            <Input
              label="Mobile"
              required
              value={profile.mobile}
              placeholder="+91 XXXXX XXXXX"
              icon={
                <Phone size={17} />
              }
              disabled={!editing}
              onChange={(value) =>
                updateField(
                  "mobile",
                  value
                )
              }
            />

          </div>

        </div>

      </div>


      {/* COURSE */}

      <div className="form-block">

        <FormSectionTitle
          title="Education Details"
          description="Tell us about your current education."
        />


        <div className="choice-group">

          <label>
            User Type
          </label>

          <div className="choice-row">

            {[
              "College Student",
              "Professional",
              "School Student",
              "Fresher",
            ].map((item) => (

              <button
                key={item}
                type="button"
                className={
                  profile.courseType ===
                  item
                    ? "choice selected"
                    : "choice"
                }
                onClick={() =>
                  updateField(
                    "courseType",
                    item
                  )
                }
              >

                {item}

              </button>

            ))}

          </div>

        </div>


        {/* STREAM */}

        <div className="choice-group">

          <label>
            Stream
          </label>

          <div className="choice-row">

            {[
              "Management",
              "Engineering",
              "Arts & Science",
              "Medicine",
              "Law",
              "Others",
            ].map((item) => (

              <button
                key={item}
                type="button"
                className={
                  profile.courseType ===
                  item
                    ? "choice selected"
                    : "choice"
                }
                onClick={() =>
                  updateField(
                    "courseType",
                    item
                  )
                }
              >

                {item}

              </button>

            ))}

          </div>

        </div>


        <div className="form-grid">


          <SelectInput
            label="Course"
            required
            value={profile.course}
            disabled={!editing}
            options={[
              "B.Tech / BE",
              "BCA",
              "MCA",
              "BBA",
              "MBA",
              "B.Sc",
              "M.Sc",
              "Other",
            ]}
            onChange={(value) =>
              updateField(
                "course",
                value
              )
            }
          />


          <SelectInput
            label="Course Specialization"
            required
            value={
              profile.specialization
            }
            disabled={!editing}
            options={[
              "Information Technology",
              "Computer Science",
              "Artificial Intelligence",
              "Data Science",
              "Electronics",
              "Mechanical",
              "Civil",
              "Other",
            ]}
            onChange={(value) =>
              updateField(
                "specialization",
                value
              )
            }
          />


          <Input
            label="Start Year"
            required
            value={
              profile.startYear
            }
            disabled={!editing}
            onChange={(value) =>
              updateField(
                "startYear",
                value
              )
            }
          />


          <Input
            label="End Year"
            required
            value={
              profile.endYear
            }
            disabled={!editing}
            onChange={(value) =>
              updateField(
                "endYear",
                value
              )
            }
          />


          <div className="full-width">

            <Input
              label="Organisation / College"
              required
              value={
                profile.college
              }
              placeholder="Enter your college name"
              disabled={!editing}
              onChange={(value) =>
                updateField(
                  "college",
                  value
                )
              }
            />

          </div>

        </div>

      </div>


      {/* PURPOSE */}

      <div className="form-block">

        <div className="field-label">
          Purpose
          <span className="required">
            *
          </span>
        </div>


        <div className="choice-row">

          {purposeOptions.map(
            (purpose) => (

              <button
                key={purpose}
                type="button"
                className={
                  profile.purpose ===
                  purpose
                    ? "choice selected"
                    : "choice"
                }
                onClick={() =>
                  updateField(
                    "purpose",
                    purpose
                  )
                }
              >

                {purpose}

              </button>

            )
          )}

        </div>

      </div>


      {/* CAREER GOAL */}

      <div className="form-block">

        <div className="field-label">
          Career Goal
        </div>


        <div className="career-goal-box">

          <div className="selected-goals">

            {profile.careerGoals.map(
              (goal) => (

                <span
                  key={goal}
                  className="goal-tag"
                >

                  {goal}

                  <button
                    type="button"
                    onClick={() =>
                      removeGoal(
                        goal,
                        profile,
                        updateField
                      )
                    }
                  >
                    <X size={15} />
                  </button>

                </span>

              )
            )}

          </div>


          <select
            value=""
            onChange={(event) => {

              const goal =
                event.target.value;

              if (!goal) return;

              const goals =
                profile.careerGoals.includes(
                  goal
                )
                  ? profile.careerGoals
                  : [
                      ...profile.careerGoals,
                      goal,
                    ];

              updateField(
                "careerGoals",
                goals
              );

            }}
          >

            <option value="">
              Select Role
            </option>

            {careerGoalOptions.map(
              (goal) => (

                <option
                  key={goal}
                  value={goal}
                >
                  {goal}
                </option>

              )
            )}

          </select>

        </div>

      </div>


      {/* LOCATION */}

      <div className="form-block">

        <Input
          label="Current Location"
          required
          value={
            profile.currentLocation
          }
          placeholder="Lucknow, Uttar Pradesh, India"
          icon={
            <MapPin size={17} />
          }
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "currentLocation",
              value
            )
          }
        />

      </div>

    </div>
  );
};


// ======================================================
// REMOVE GOAL HELPER
// ======================================================

const removeGoal = (
  goal,
  profile,
  updateField
) => {

  updateField(
    "careerGoals",
    profile.careerGoals.filter(
      (item) => item !== goal
    )
  );

};


// ======================================================
// RESUME
// ======================================================

const ResumeSection = ({
  profile,
  editing,
  updateField,
}) => {

  return (

    <div className="section-form">

      <FormSectionTitle
        title="Resume"
        description="Create or upload your latest resume."
      />


      <div className="resume-action-card">

        <FileText size={42} />

        <div>

          <h3>
            Create your Resume
          </h3>

          <p>
            Build an ATS-friendly resume using CareerSakha Resume Builder.
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            window.location.href =
              "/dashboard/resume-builder"
          }
        >

          Create Resume

        </button>

      </div>


      <div className="form-block">

        <Input
          label="Resume URL"
          value={
            profile.resume
          }
          placeholder="Paste resume link"
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "resume",
              value
            )
          }
        />

      </div>

    </div>
  );
};


// ======================================================
// ABOUT
// ======================================================

const AboutSection = ({
  profile,
  editing,
  updateField,
}) => {

  return (

    <div className="section-form">

      <FormSectionTitle
        title="About"
        description="Write a short professional introduction."
      />


      <textarea
        value={
          profile.about
        }
        disabled={!editing}
        rows={9}
        placeholder="Tell recruiters and other users about yourself, your interests, experience and career goals..."
        onChange={(event) =>
          updateField(
            "about",
            event.target.value
          )
        }
        className="large-textarea"
      />


      <div className="character-count">

        {profile.about.length}
        / 1000 characters

      </div>

    </div>
  );
};


// ======================================================
// SKILLS
// ======================================================

const SkillsSection = ({
  profile,
  editing,
  newSkill,
  setNewSkill,
  addSkill,
  removeSkill,
}) => {

  return (

    <div className="section-form">

      <FormSectionTitle
        title="Skills"
        description="Add the skills you want recruiters to discover."
      />


      {editing && (

        <div className="skill-input">

          <input
            value={newSkill}
            placeholder="e.g. React.js"
            onChange={(event) =>
              setNewSkill(
                event.target.value
              )
            }
            onKeyDown={(event) => {

              if (
                event.key ===
                "Enter"
              ) {

                event.preventDefault();

                addSkill();

              }

            }}
          />


          <button
            type="button"
            onClick={addSkill}
          >

            <Plus size={18} />

            Add

          </button>

        </div>

      )}


      <div className="skills-container">

        {profile.skills.length ===
        0 ? (

          <div className="empty-state">

            <Code2 size={38} />

            <p>
              No skills added yet.
            </p>

          </div>

        ) : (

          profile.skills.map(
            (skill) => (

              <span
                className="skill-tag"
                key={skill}
              >

                {skill}

                {editing && (

                  <button
                    type="button"
                    onClick={() =>
                      removeSkill(
                        skill
                      )
                    }
                  >

                    <X size={14} />

                  </button>

                )}

              </span>

            )
          )

        )}

      </div>

    </div>
  );
};


// ======================================================
// EDUCATION
// ======================================================

const EducationSection = ({
  profile,
  editing,
  updateField,
}) => {

  return (

    <div className="section-form">

      <FormSectionTitle
        title="Education"
        description="Add your academic qualifications."
      />


      <div className="form-grid">

        <Input
          label="College / University"
          required
          value={
            profile.college
          }
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "college",
              value
            )
          }
        />

        <Input
          label="Degree"
          value={
            profile.course
          }
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "course",
              value
            )
          }
        />

        <Input
          label="Specialization"
          value={
            profile.specialization
          }
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "specialization",
              value
            )
          }
        />

        <Input
          label="CGPA / Percentage"
          placeholder="8.10 / 10"
          disabled={!editing}
          onChange={(value) =>
            updateField(
              "cgpa",
              value
            )
          }
          value={
            profile.cgpa || ""
          }
        />

      </div>

    </div>
  );
};


// ======================================================
// SIMPLE SECTION
// ======================================================

const SimpleSection = ({
  title,
  description,
  icon,
  value,
}) => {

  return (

    <div className="section-form">

      <FormSectionTitle
        title={title}
        description={description}
        icon={icon}
      />


      <div className="empty-state large">

        {icon}

        <h3>
          No {title.toLowerCase()} added yet.
        </h3>

        <p>
          This section will allow you to add and manage your {title.toLowerCase()}.
        </p>

        <button
          type="button"
          className="primary-outline-button"
        >

          <Plus size={17} />

          Add {title}

        </button>

      </div>

    </div>
  );
};


// ======================================================
// FORM SECTION TITLE
// ======================================================

const FormSectionTitle = ({
  title,
  description,
}) => {

  return (

    <div className="form-section-title">

      <div>

        <h2>
          {title}
        </h2>

        <p>
          {description}
        </p>

      </div>

    </div>
  );
};


// ======================================================
// INPUT
// ======================================================

const Input = ({
  label,
  required,
  value,
  placeholder,
  disabled,
  onChange,
  icon,
}) => {

  return (

    <div className="input-wrapper">

      <label>

        {label}

        {required && (
          <span className="required">
            *
          </span>
        )}

      </label>


      <div className="input-with-icon">

        {icon && (
          <span className="input-icon">
            {icon}
          </span>
        )}

        <input
          value={value || ""}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) =>
            onChange(
              event.target.value
            )
          }
        />

      </div>

    </div>
  );
};


// ======================================================
// SELECT
// ======================================================

const SelectInput = ({
  label,
  required,
  value,
  options,
  disabled,
  onChange,
}) => {

  return (

    <div className="input-wrapper">

      <label>

        {label}

        {required && (
          <span className="required">
            *
          </span>
        )}

      </label>


      <select
        value={value}
        disabled={disabled}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      >

        {options.map(
          (option) => (

            <option
              key={option}
              value={option}
            >
              {option}
            </option>

          )
        )}

      </select>

    </div>
  );
};


export default Profile;