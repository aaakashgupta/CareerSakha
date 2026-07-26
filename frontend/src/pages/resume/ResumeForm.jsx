const ResumeForm = ({ data, setData }) => {
  const handleChange = (e) => {
    setData({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [e.target.name]: e.target.value,
      },
    });
  };

  // Add New Project
  const addProject = () => {
    setData({
      ...data,
      projects: [
        ...data.projects,
        {
          title: "",
          description: "",
          github: "",
          live: "",
        },
      ],
    });
  };

  // Add New Experience
  const addExperience = () => {
    setData({
      ...data,
      experience: [
        ...data.experience,
        {
          company: "",
          role: "",
          duration: "",
          description: "",
        },
      ],
    });
  };

  // Add New Certificate
  const addCertificate = () => {
    setData({
      ...data,
      certificates: [
        ...data.certificates,
        {
          title: "",
          organization: "",
          year: "",
        },
      ],
    });
  };

  return (
    <div>
      {/* Personal Information */}

      <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={data.personalInfo.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.personalInfo.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={data.personalInfo.phone}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn"
          value={data.personalInfo.linkedin}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          name="github"
          placeholder="GitHub"
          value={data.personalInfo.github}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        {/* Profile Photo */}

        <div>
          <label className="block font-semibold mb-2">Profile Photo</label>

          <input
            type="file"
            accept="image/*"
            className="w-full border rounded-lg p-3"
            onChange={(e) => {
              const file = e.target.files[0];

              if (!file) return;

              const reader = new FileReader();

              reader.onloadend = () => {
                setData({
                  ...data,
                  personalInfo: {
                    ...data.personalInfo,
                    photo: reader.result,
                  },
                });
              };

              reader.readAsDataURL(file);
            }}
          />
        </div>

        <hr className="my-6" />

        {/* Education */}

        <h2 className="text-2xl font-bold mb-6">Education</h2>

        <input
          type="text"
          placeholder="College Name"
          value={data.education[0].college}
          onChange={(e) =>
            setData({
              ...data,
              education: [
                {
                  ...data.education[0],
                  college: e.target.value,
                },
              ],
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Degree"
          value={data.education[0].degree}
          onChange={(e) =>
            setData({
              ...data,
              education: [
                {
                  ...data.education[0],
                  degree: e.target.value,
                },
              ],
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Branch"
          value={data.education[0].branch}
          onChange={(e) =>
            setData({
              ...data,
              education: [
                {
                  ...data.education[0],
                  branch: e.target.value,
                },
              ],
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="CGPA"
          value={data.education[0].cgpa}
          onChange={(e) =>
            setData({
              ...data,
              education: [
                {
                  ...data.education[0],
                  cgpa: e.target.value,
                },
              ],
            })
          }
          className="w-full border rounded-lg p-3"
        />
        <hr className="my-6" />

        {/* Skills */}

        <h2 className="text-2xl font-bold mb-6">Skills</h2>

        <input
          type="text"
          placeholder="Example: React, Node.js, MongoDB"
          value={data.skills.join(", ")}
          onChange={(e) =>
            setData({
              ...data,
              skills: e.target.value
                .split(",")
                .map((skill) => skill.trim())
                .filter((skill) => skill !== ""),
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <hr className="my-6" />

        {/* Projects */}

        <h2 className="text-2xl font-bold mb-6">Projects</h2>

        {data.projects.map((project, index) => (
          <div key={index} className="border rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-4">Project {index + 1}</h3>

            <input
              type="text"
              placeholder="Project Name"
              value={project.title}
              onChange={(e) => {
                const updatedProjects = [...data.projects];
                updatedProjects[index].title = e.target.value;

                setData({
                  ...data,
                  projects: updatedProjects,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <textarea
              placeholder="Project Description"
              value={project.description}
              onChange={(e) => {
                const updatedProjects = [...data.projects];
                updatedProjects[index].description = e.target.value;

                setData({
                  ...data,
                  projects: updatedProjects,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="GitHub Link"
              value={project.github}
              onChange={(e) => {
                const updatedProjects = [...data.projects];
                updatedProjects[index].github = e.target.value;

                setData({
                  ...data,
                  projects: updatedProjects,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="Live Demo Link"
              value={project.live}
              onChange={(e) => {
                const updatedProjects = [...data.projects];
                updatedProjects[index].live = e.target.value;

                setData({
                  ...data,
                  projects: updatedProjects,
                });
              }}
              className="w-full border rounded-lg p-3"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addProject}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg mb-6"
        >
          + Add Project
        </button>
        <hr className="my-6" />

        {/* Experience */}

        <h2 className="text-2xl font-bold mb-6">Experience</h2>

        {data.experience.map((exp, index) => (
          <div key={index} className="border rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-4">
              Experience {index + 1}
            </h3>

            <input
              type="text"
              placeholder="Company Name"
              value={exp.company}
              onChange={(e) => {
                const updatedExperience = [...data.experience];
                updatedExperience[index].company = e.target.value;

                setData({
                  ...data,
                  experience: updatedExperience,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="Role"
              value={exp.role}
              onChange={(e) => {
                const updatedExperience = [...data.experience];
                updatedExperience[index].role = e.target.value;

                setData({
                  ...data,
                  experience: updatedExperience,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="Duration"
              value={exp.duration}
              onChange={(e) => {
                const updatedExperience = [...data.experience];
                updatedExperience[index].duration = e.target.value;

                setData({
                  ...data,
                  experience: updatedExperience,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <textarea
              placeholder="Describe your work..."
              value={exp.description}
              onChange={(e) => {
                const updatedExperience = [...data.experience];
                updatedExperience[index].description = e.target.value;

                setData({
                  ...data,
                  experience: updatedExperience,
                });
              }}
              className="w-full border rounded-lg p-3"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addExperience}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg mb-6"
        >
          + Add Experience
        </button>

        <hr className="my-6" />

        {/* Certificates */}

        <h2 className="text-2xl font-bold mb-6">Certificates</h2>

        {data.certificates.map((certificate, index) => (
          <div key={index} className="border rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold mb-4">
              Certificate {index + 1}
            </h3>

            <input
              type="text"
              placeholder="Certificate Name"
              value={certificate.title}
              onChange={(e) => {
                const updatedCertificates = [...data.certificates];
                updatedCertificates[index].title = e.target.value;

                setData({
                  ...data,
                  certificates: updatedCertificates,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="Organization"
              value={certificate.organization}
              onChange={(e) => {
                const updatedCertificates = [...data.certificates];
                updatedCertificates[index].organization = e.target.value;

                setData({
                  ...data,
                  certificates: updatedCertificates,
                });
              }}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <input
              type="text"
              placeholder="Year"
              value={certificate.year}
              onChange={(e) => {
                const updatedCertificates = [...data.certificates];
                updatedCertificates[index].year = e.target.value;

                setData({
                  ...data,
                  certificates: updatedCertificates,
                });
              }}
              className="w-full border rounded-lg p-3"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addCertificate}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Certificate
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
