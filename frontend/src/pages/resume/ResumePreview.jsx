const ResumePreview = ({ data, template }) => {
  const personalInfo = data?.personalInfo || {};
  const summary = data?.summary || "";
  const education = data?.education || [];
  const technicalSkills = data?.technicalSkills || {};
  const projects = data?.projects || [];
  const experience = data?.experience || [];
  const certificates = data?.certificates || [];
  const achievements = data?.achievements || [];
  const strengths = data?.strengths || [];
  const languages = data?.languages || [];

  const styles = {
    modern: {
      page: "bg-white text-gray-900",
      name: "text-4xl font-extrabold text-blue-700",
      heading:
        "mb-3 border-b-2 border-blue-600 pb-1 text-base font-bold uppercase tracking-wide text-blue-700",
      link: "text-blue-600",
      divider: "border-gray-300",
    },

    ats: {
      page: "bg-white text-black",
      name: "text-3xl font-bold",
      heading:
        "mb-3 border-b border-black pb-1 text-base font-bold uppercase tracking-wide",
      link: "text-black underline",
      divider: "border-gray-300",
    },

    minimal: {
      page: "bg-white text-gray-800",
      name: "text-4xl font-light tracking-tight",
      heading:
        "mb-3 border-b border-gray-400 pb-1 text-base font-semibold uppercase tracking-widest",
      link: "text-gray-700 underline",
      divider: "border-gray-300",
    },
  };

  const style = styles[template] || styles.modern;

  const hasTechnicalSkills = Object.values(
    technicalSkills
  ).some(
    (items) =>
      Array.isArray(items) && items.length > 0
  );

  const validAchievements =
    achievements.filter(Boolean);

  const validStrengths =
    strengths.filter(Boolean);

  const validLanguages =
    languages.filter(Boolean);

  return (
    <div
      className={`resume-page mx-auto w-full max-w-[794px] ${style.page}`}
    >

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b-2 border-gray-800 pb-5">

        <div className="flex items-center gap-5">

          {personalInfo.photo && (
            <img
              src={personalInfo.photo}
              alt="Profile"
              className="h-24 w-24 shrink-0 rounded-full border border-gray-300 object-cover"
            />
          )}

          <div className="min-w-0 flex-1">

            <h1 className={style.name}>
              {personalInfo.name || "Your Name"}
            </h1>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-gray-600 sm:justify-start">

              {personalInfo.email && (
                <span>{personalInfo.email}</span>
              )}

              {personalInfo.phone && (
                <span>• {personalInfo.phone}</span>
              )}

              {personalInfo.address && (
                <span>• {personalInfo.address}</span>
              )}

            </div>

            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:justify-start">

              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={style.link}
                >
                  LinkedIn
                </a>
              )}

              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={style.link}
                >
                  GitHub
                </a>
              )}

              {personalInfo.portfolio && (
                <a
                  href={personalInfo.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={style.link}
                >
                  Portfolio
                </a>
              )}

            </div>

          </div>

        </div>

      </header>


      {/* =====================================================
          PROFESSIONAL SUMMARY
      ===================================================== */}

      {summary.trim() && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Professional Summary
          </h2>

          <p className="text-sm leading-5 text-gray-700">
            {summary}
          </p>

        </section>
      )}


      {/* =====================================================
          EDUCATION
      ===================================================== */}

      {education.some(
        (item) =>
          item.college ||
          item.degree ||
          item.branch ||
          item.cgpa ||
          item.year
      ) && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Education
          </h2>

          <div className="space-y-4">

            {education.map((item, index) => (

              <div
                key={index}
                className="resume-item"
              >

                <div className="flex items-start justify-between gap-4">

                  <div className="min-w-0">

                    {item.college && (
                      <h3 className="text-sm font-bold">
                        {item.college}
                      </h3>
                    )}

                    {(item.degree ||
                      item.branch) && (
                      <p className="text-sm">
                        {item.degree}

                        {item.degree &&
                          item.branch &&
                          " • "}

                        {item.branch}
                      </p>
                    )}

                  </div>

                  {item.year && (
                    <span className="shrink-0 text-xs font-medium text-gray-600">
                      {item.year}
                    </span>
                  )}

                </div>

                {item.cgpa && (
                  <p className="mt-1 text-xs text-gray-600">
                    CGPA / Percentage: {item.cgpa}
                  </p>
                )}

              </div>

            ))}

          </div>

        </section>
      )}


      {/* =====================================================
          TECHNICAL SKILLS
      ===================================================== */}

      {hasTechnicalSkills && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Technical Skills
          </h2>

          <div className="space-y-1 text-sm">

            {technicalSkills.frontend?.length >
              0 && (
              <p>
                <strong>Frontend:</strong>{" "}
                {technicalSkills.frontend.join(
                  ", "
                )}
              </p>
            )}

            {technicalSkills.backend?.length >
              0 && (
              <p>
                <strong>Backend:</strong>{" "}
                {technicalSkills.backend.join(
                  ", "
                )}
              </p>
            )}

            {technicalSkills.database?.length >
              0 && (
              <p>
                <strong>Database:</strong>{" "}
                {technicalSkills.database.join(
                  ", "
                )}
              </p>
            )}

            {technicalSkills.tools?.length >
              0 && (
              <p>
                <strong>Tools:</strong>{" "}
                {technicalSkills.tools.join(
                  ", "
                )}
              </p>
            )}

            {technicalSkills.concepts?.length >
              0 && (
              <p>
                <strong>Concepts:</strong>{" "}
                {technicalSkills.concepts.join(
                  ", "
                )}
              </p>
            )}

          </div>

        </section>
      )}


      {/* =====================================================
          EXPERIENCE
      ===================================================== */}

      {experience.some(
        (item) =>
          item.company ||
          item.role ||
          item.duration ||
          item.description
      ) && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Experience
          </h2>

          <div className="space-y-4">

            {experience.map((item, index) => (

              <div
                key={index}
                className="resume-item"
              >

                <div className="flex items-start justify-between gap-4">

                  <div>

                    {item.role && (
                      <h3 className="text-sm font-bold">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="text-sm font-medium">
                        {item.company}
                      </p>
                    )}

                  </div>

                  {item.duration && (
                    <span className="shrink-0 text-xs text-gray-600">
                      {item.duration}
                    </span>
                  )}

                </div>

                {item.description && (
                  <p className="mt-1 whitespace-pre-line text-sm leading-5 text-gray-700">
                    {item.description}
                  </p>
                )}

              </div>

            ))}

          </div>

        </section>
      )}


      {/* =====================================================
          PROJECTS
      ===================================================== */}

      {projects.some(
        (item) =>
          item.title ||
          item.description ||
          item.github ||
          item.live ||
          item.techStack?.length > 0
      ) && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Projects
          </h2>

          <div className="space-y-5">

            {projects.map((project, index) => (

              <div
                key={index}
                className="resume-item"
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="flex min-w-0 gap-2">

                    <span className="text-sm font-bold">
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                      .
                    </span>

                    <h3 className="text-sm font-bold">
                      {project.title ||
                        `Project ${
                          index + 1
                        }`}
                    </h3>

                  </div>

                  <div className="flex shrink-0 gap-3 text-xs">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={style.link}
                      >
                        GitHub
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={style.link}
                      >
                        Live
                      </a>
                    )}

                  </div>

                </div>

                {project.description && (
                  <p className="mt-1 ml-7 whitespace-pre-line text-sm leading-5 text-gray-700">
                    {project.description}
                  </p>
                )}

                {project.techStack?.length >
                  0 && (
                  <p className="mt-1 ml-7 text-xs text-gray-600">
                    <strong>
                      Tech Stack:
                    </strong>{" "}
                    {project.techStack.join(
                      ", "
                    )}
                  </p>
                )}

              </div>

            ))}

          </div>

        </section>
      )}


      {/* =====================================================
          CERTIFICATIONS
      ===================================================== */}

      {certificates.some(
        (item) =>
          item.title ||
          item.organization ||
          item.year
      ) && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Certifications
          </h2>

          <div className="space-y-2">

            {certificates.map(
              (certificate, index) => (

                <div
                  key={index}
                  className="flex items-start justify-between gap-4 text-sm"
                >

                  <div>

                    {certificate.title && (
                      <span className="font-semibold">
                        {certificate.title}
                      </span>
                    )}

                    {certificate.organization && (
                      <span className="text-gray-700">
                        {" — "}
                        {certificate.organization}
                      </span>
                    )}

                  </div>

                  {certificate.year && (
                    <span className="shrink-0 text-xs text-gray-600">
                      {certificate.year}
                    </span>
                  )}

                </div>

              )
            )}

          </div>

        </section>
      )}


      {/* =====================================================
          ACHIEVEMENTS
      ===================================================== */}

      {validAchievements.length > 0 && (
        <section className="resume-section mt-5">

          <h2 className={style.heading}>
            Achievements & Activities
          </h2>

          <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">

            {validAchievements.map(
              (achievement, index) => (

                <li key={index}>
                  {achievement}
                </li>

              )
            )}

          </ul>

        </section>
      )}


      {/* =====================================================
          STRENGTHS + LANGUAGES
      ===================================================== */}

      {(validStrengths.length > 0 ||
        validLanguages.length > 0) && (

        <section className="resume-section mt-5">

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">

            {/* STRENGTHS */}

            {validStrengths.length > 0 && (
              <div>

                <h2 className={style.heading}>
                  Strengths
                </h2>

                <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">

                  {validStrengths.map(
                    (strength, index) => (

                      <li key={index}>
                        {strength}
                      </li>

                    )
                  )}

                </ul>

              </div>
            )}


            {/* LANGUAGES */}

            {validLanguages.length > 0 && (
              <div>

                <h2 className={style.heading}>
                  Languages
                </h2>

                <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">

                  {validLanguages.map(
                    (language, index) => (

                      <li key={index}>
                        {language}
                      </li>

                    )
                  )}

                </ul>

              </div>
            )}

          </div>

        </section>

      )}

    </div>
  );
};

export default ResumePreview;