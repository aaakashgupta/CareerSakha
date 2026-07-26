const ResumePreview = ({ data, template }) => {
  const templateClass = {
    modern: "bg-white",
    ats: "bg-white font-serif",
    minimal: "bg-gray-50",
  };

  return (
    <div
      className={`${templateClass[template]} shadow-lg rounded-xl p-8`}
    >
      {/* Personal Info */}

<div className="text-center mb-6">

  {data.personalInfo.photo && (
    <img
      src={data.personalInfo.photo}
      alt="Profile"
      className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-gray-300"
    />
  )}

  <h1 className="text-3xl font-bold">
    {data.personalInfo.name || "Your Name"}
  </h1>

  <p>{data.personalInfo.email}</p>

  <p>{data.personalInfo.phone}</p>

  <p>{data.personalInfo.linkedin}</p>

  <p>{data.personalInfo.github}</p>

</div>

      <hr className="my-6" />

      {/* Education */}
      <h2 className="text-xl font-bold mb-3 border-b pb-2">
        Education
      </h2>

      <p>
        <strong>College:</strong>{" "}
        {data.education[0].college}
      </p>

      <p>
        <strong>Degree:</strong>{" "}
        {data.education[0].degree}
      </p>

      <p>
        <strong>Branch:</strong>{" "}
        {data.education[0].branch}
      </p>

      <p>
        <strong>CGPA:</strong>{" "}
        {data.education[0].cgpa}
      </p>

      <hr className="my-6" />

      {/* Skills */}
      <h2 className="text-xl font-bold mb-3 border-b pb-2">
        Skills
      </h2>

      <div className="flex flex-wrap gap-2">
        {data.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      <hr className="my-6" />

      {/* Projects */}
      <h2 className="text-xl font-bold mb-3 border-b pb-2">
        Projects
      </h2>

      {data.projects.map((project, index) => (
        <div key={index} className="mb-6">
          <h3 className="font-bold text-lg">
            {project.title || "Project Name"}
          </h3>

          <p className="mt-1">
            {project.description}
          </p>

          {project.github && (
            <p className="mt-2">
              <strong>GitHub:</strong>{" "}
              {project.github}
            </p>
          )}

          {project.live && (
            <p>
              <strong>Live:</strong>{" "}
              {project.live}
            </p>
          )}
        </div>
      ))}

      <hr className="my-6" />

      {/* Experience */}
      <h2 className="text-xl font-bold mb-3 border-b pb-2">
        Experience
      </h2>

      {data.experience.map((exp, index) => (
        <div key={index} className="mb-6">
          <h3 className="font-bold text-lg">
            {exp.role}
          </h3>

          <p>
            <strong>Company:</strong>{" "}
            {exp.company}
          </p>

          <p>
            <strong>Duration:</strong>{" "}
            {exp.duration}
          </p>

          <p className="mt-2">
            {exp.description}
          </p>
        </div>
      ))}
      <hr className="my-6" />

{/* Certificates */}

<h2 className="text-xl font-bold mb-3 border-b pb-2">
  Certificates
</h2>

{data.certificates.map((certificate, index) => (
  <div key={index} className="mb-6">

    <h3 className="font-bold">
      {certificate.title}
    </h3>

    <p>
      <strong>Organization:</strong>{" "}
      {certificate.organization}
    </p>

    <p>
      <strong>Year:</strong>{" "}
      {certificate.year}
    </p>

  </div>
))}
    </div>
  );
};

export default ResumePreview;