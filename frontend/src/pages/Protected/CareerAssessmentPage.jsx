
import React, { useMemo, useState } from "react";
import {
  Sparkles,
  GraduationCap,
  Target,
  Building2,
  Code2,
  Clock3,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  BriefcaseBusiness,
  RotateCcw,
  Search,
  Layers,
  X,
} from "lucide-react";

import {
  allCareerDomains,
  domainCategories,
} from "../../data/learningResources";

const skillOptions = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "SQL",
  "MongoDB",
  "DSA",
  "Communication",
  "Problem Solving",
  "Git & GitHub",
  "Linux",
  "Networking",
  "Cloud Computing",
  "Machine Learning",
  "Data Analysis",
  "Cyber Security",
  "UI/UX Design",
  "Problem Solving",
  "Aptitude",
];

const initialForm = {
  name: "",
  degree: "B.Tech",
  branch: "Information Technology",
  graduationYear: "2027",
  skills: [],
  interest: "",
  careerCategory: "",
  targetDomain: "",
  dreamCompany: "",
  experience: "",
  studyHours: "2",
  preferredLanguage: "Hindi",
};

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

function CareerAssessmentPage() {
  const [formData, setFormData] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [domainSearch, setDomainSearch] = useState("");

  const filteredDomains = useMemo(() => {
    return allCareerDomains.filter((domain) => {
      const matchesCategory =
        !formData.careerCategory ||
        domain.category === formData.careerCategory;

      const matchesSearch =
        !domainSearch.trim() ||
        domain.name.toLowerCase().includes(domainSearch.toLowerCase()) ||
        domain.topics.some((topic) =>
          topic.toLowerCase().includes(domainSearch.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [formData.careerCategory, domainSearch]);

  const selectedDomain = useMemo(
    () =>
      allCareerDomains.find(
        (domain) => domain.name === formData.targetDomain
      ) || null,
    [formData.targetDomain]
  );

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const selectCategory = (category) => {
    setFormData((previous) => ({
      ...previous,
      careerCategory: category,
      targetDomain: "",
      interest: "",
    }));

    setDomainSearch("");

    setErrors((previous) => ({
      ...previous,
      careerCategory: "",
      targetDomain: "",
      interest: "",
    }));
  };

  const selectDomain = (domain) => {
    setFormData((previous) => ({
      ...previous,
      targetDomain: domain.name,
      interest: domain.name,
      careerCategory: domain.category,
    }));

    setErrors((previous) => ({
      ...previous,
      targetDomain: "",
      interest: "",
    }));
  };

  const toggleSkill = (skill) => {
    setFormData((previous) => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter((item) => item !== skill)
        : [...previous.skills, skill],
    }));

    setErrors((previous) => ({
      ...previous,
      skills: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.degree.trim()) {
      newErrors.degree = "Please enter your degree.";
    }

    if (!formData.careerCategory) {
      newErrors.careerCategory = "Please select a career category.";
    }

    if (!formData.targetDomain) {
      newErrors.targetDomain = "Please select your target career domain.";
    }

    if (!formData.experience) {
      newErrors.experience = "Please select your experience level.";
    }

    if (formData.skills.length === 0) {
      newErrors.skills = "Please select at least one skill.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const generateRoadmap = (data) => {
    const domain = allCareerDomains.find(
      (item) => item.name === data.targetDomain
    );

    if (!domain) {
      return [
        "Strengthen your fundamentals",
        "Practice relevant technical skills",
        "Build practical projects",
        "Prepare for interviews",
        "Create a professional portfolio",
      ];
    }

    const topics = domain.topics || [];
    const level = data.experience;

    let roadmapTopics = [...topics];

    if (level === "Beginner") {
      roadmapTopics = topics.slice(0, Math.max(2, Math.ceil(topics.length * 0.6)));
    } else if (level === "Advanced") {
      roadmapTopics = [
        ...topics,
        "Advanced practical projects",
        "Industry-level problem solving",
        "Portfolio and interview preparation",
      ];
    } else {
      roadmapTopics = [
        ...topics,
        "Practical projects",
        "Interview preparation",
      ];
    }

    const roadmap = [
      `Understand ${domain.name} fundamentals`,
      ...roadmapTopics.map((topic) => `Learn and practice ${topic}`),
      `Build practical ${domain.name} projects`,
      `Prepare for ${domain.name} interviews`,
      "Create your portfolio and review your progress",
    ];

    return roadmap;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const assessment = {
      ...formData,
      submittedAt: new Date().toISOString(),
      roadmap: generateRoadmap(formData),
      domainDetails: selectedDomain
        ? {
            id: selectedDomain.id,
            name: selectedDomain.name,
            category: selectedDomain.category,
            topics: selectedDomain.topics,
            resources: selectedDomain.resources,
          }
        : null,
    };

    try {
      localStorage.setItem(
        "careerSakhaAssessment",
        JSON.stringify(assessment)
      );

      setResult(assessment);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      alert("Unable to save your assessment on this device.");
    }
  };

  const resetAssessment = () => {
    setFormData(initialForm);
    setResult(null);
    setErrors({});
    setDomainSearch("");
    localStorage.removeItem("careerSakhaAssessment");
  };

  if (result) {
    return (
      <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-7 text-white sm:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <CheckCircle2 size={30} />
            </div>

            <p className="mb-2 text-sm font-semibold text-white/80">
              CAREER ASSESSMENT COMPLETED
            </p>

            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Your Career Roadmap is Ready!
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
              Great job, {result.name}! Here is a suggested learning path
              based on your selected career domain and preparation level.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <Target className="mb-4 text-primary" size={27} />
              <p className="text-sm text-muted-foreground">Target Career</p>
              <h2 className="mt-2 text-xl font-bold">
                {result.targetDomain || result.interest}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.careerCategory}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <Building2 className="mb-4 text-primary" size={27} />
              <p className="text-sm text-muted-foreground">Dream Company</p>
              <h2 className="mt-2 text-xl font-bold">
                {result.dreamCompany || "Not selected"}
              </h2>
            </div>
          </div>

          <section className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="text-primary" size={25} />
              <div>
                <h2 className="text-xl font-bold">
                  Your Suggested Learning Roadmap
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Follow these learning stages in order.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {result.roadmap.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                    {index + 1}
                  </div>

                  <div className="flex-1 border-b border-border pb-5">
                    <h3 className="font-semibold">{step}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Suggested learning stage
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-4 font-bold">Your Assessment Summary</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Education</p>
                <p className="mt-1 font-semibold">
                  {result.degree} - {result.branch}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Graduation Year
                </p>
                <p className="mt-1 font-semibold">
                  {result.graduationYear}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="mt-1 font-semibold">{result.experience}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Daily Study Hours</p>
                <p className="mt-1 font-semibold">
                  {result.studyHours} hours
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Learning Language</p>
                <p className="mt-1 font-semibold">
                  {result.preferredLanguage}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Career Category</p>
                <p className="mt-1 font-semibold">
                  {result.careerCategory}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs text-muted-foreground">
                Selected Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {result.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => (window.location.href = "/dashboard/roadmap")}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Open Learning Roadmap
              <ArrowRight size={18} />
            </button>

            <button
              onClick={resetAssessment}
              className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold transition hover:bg-muted"
            >
              <RotateCcw size={17} />
              Retake Assessment
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            This is a frontend-generated suggested roadmap, not an AI
            evaluation or verified job-readiness score.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Hero */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-7 text-white sm:p-10">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold">
              <Sparkles size={15} />
              CAREER INTELLIGENCE
            </div>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Discover Your Career Path.
              <span className="block text-indigo-200">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-5 text-sm leading-7 text-white/80 sm:text-base">
              Tell us about your education, skills and ambitions.
              CareerSakha will create a suggested learning path based on
              your selected career domain.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-white/80">
              <span className="flex items-center gap-2">
                <GraduationCap size={16} />
                Education
              </span>
              <span className="flex items-center gap-2">
                <Code2 size={16} />
                Skills
              </span>
              <span className="flex items-center gap-2">
                <Target size={16} />
                Career Goals
              </span>
              <span className="flex items-center gap-2">
                <Layers size={16} />
                73 Career Domains
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Details */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <GraduationCap size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  Education & Personal Details
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start with your basic information.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Full Name *</label>
                <input
                  className={fieldClass}
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Degree *</label>
                <select
                  className={fieldClass}
                  value={formData.degree}
                  onChange={(e) => updateField("degree", e.target.value)}
                >
                  <option>B.Tech</option>
                  <option>B.E.</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>M.Tech</option>
                  <option>B.Sc.</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Branch / Stream</label>
                <input
                  className={fieldClass}
                  value={formData.branch}
                  onChange={(e) => updateField("branch", e.target.value)}
                  placeholder="Information Technology"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Graduation Year</label>
                <select
                  className={fieldClass}
                  value={formData.graduationYear}
                  onChange={(e) =>
                    updateField("graduationYear", e.target.value)
                  }
                >
                  {Array.from({ length: 9 }, (_, i) => 2024 + i).map((year) => (
                    <option key={year} value={String(year)}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Code2 size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Your Skills</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select the skills you currently know.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => {
                const selected = formData.skills.includes(skill);

                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary hover:bg-primary/5"
                    }`}
                  >
                    {selected && "✓ "}
                    {skill}
                  </button>
                );
              })}
            </div>

            {errors.skills && (
              <p className="mt-3 text-xs text-red-500">{errors.skills}</p>
            )}

            <p className="mt-4 text-xs text-muted-foreground">
              You can select multiple skills.
            </p>
          </section>

          {/* Career Domain Selection */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <Target size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Choose Your Career Domain</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Explore all available career paths and select your target.
                </p>
              </div>
            </div>

            <div className="mb-6 rounded-xl bg-primary/5 p-4">
              <p className="text-sm font-semibold text-primary">
                Explore {allCareerDomains.length} career domains
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Select a category first, then choose the career domain you
                want to pursue.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                Career Category *
              </label>
              <select
                className={fieldClass}
                value={formData.careerCategory}
                onChange={(e) => selectCategory(e.target.value)}
              >
                <option value="">Select career category</option>
                {domainCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              {errors.careerCategory && (
                <p className="text-xs text-red-500">
                  {errors.careerCategory}
                </p>
              )}
            </div>

            {formData.careerCategory && (
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-sm font-semibold">
                    Search Career Domain *
                  </label>
                  <span className="text-xs text-muted-foreground">
                    {filteredDomains.length} found
                  </span>
                </div>

                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    className={`${fieldClass} pl-11 pr-10`}
                    value={domainSearch}
                    onChange={(e) => setDomainSearch(e.target.value)}
                    placeholder="Search domain or topic..."
                  />
                  {domainSearch && (
                    <button
                      type="button"
                      onClick={() => setDomainSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:bg-muted"
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {filteredDomains.map((domain) => {
                    const selected =
                      formData.targetDomain === domain.name;

                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => selectDomain(domain)}
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? "border-primary bg-primary/10 ring-1 ring-primary"
                            : "border-border bg-background hover:border-primary hover:bg-primary/5"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-semibold">{domain.name}</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {domain.topics.length} learning topics
                            </p>
                          </div>
                          {selected && (
                            <CheckCircle2
                              size={19}
                              className="shrink-0 text-primary"
                            />
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {domain.topics.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className="rounded-full bg-muted px-2 py-1 text-[10px] text-muted-foreground"
                            >
                              {topic}
                            </span>
                          ))}
                          {domain.topics.length > 3 && (
                            <span className="rounded-full bg-muted px-2 py-1 text-[10px] text-muted-foreground">
                              +{domain.topics.length - 3} more
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {filteredDomains.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border p-6 text-center">
                    <Search
                      size={25}
                      className="mx-auto mb-2 text-muted-foreground"
                    />
                    <p className="font-semibold">No domains found</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Try another search term.
                    </p>
                  </div>
                )}

                {errors.targetDomain && (
                  <p className="text-xs text-red-500">
                    {errors.targetDomain}
                  </p>
                )}
              </div>
            )}

            {selectedDomain && (
              <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 size={19} />
                  <p className="text-sm font-bold">Selected Career Domain</p>
                </div>

                <h3 className="mt-2 text-lg font-bold">
                  {selectedDomain.name}
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  {selectedDomain.category}
                </p>

                <p className="mt-3 text-sm text-muted-foreground">
                  {selectedDomain.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedDomain.levels.map((level) => (
                    <span
                      key={level}
                      className="rounded-full bg-background px-3 py-1.5 text-xs font-medium"
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Career Goals */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <BriefcaseBusiness size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  Career Goals & Preparation
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us about your target and preparation level.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Dream Company</label>
                <input
                  className={fieldClass}
                  value={formData.dreamCompany}
                  onChange={(e) =>
                    updateField("dreamCompany", e.target.value)
                  }
                  placeholder="e.g. Google, TCS, Infosys"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  Experience Level *
                </label>
                <select
                  className={fieldClass}
                  value={formData.experience}
                  onChange={(e) =>
                    updateField("experience", e.target.value)
                  }
                >
                  <option value="">Select experience</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                {errors.experience && (
                  <p className="text-xs text-red-500">
                    {errors.experience}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  Daily Study Time
                </label>
                <select
                  className={fieldClass}
                  value={formData.studyHours}
                  onChange={(e) =>
                    updateField("studyHours", e.target.value)
                  }
                >
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4 hours</option>
                  <option value="5">5+ hours</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  Preferred Learning Language
                </label>
                <select
                  className={fieldClass}
                  value={formData.preferredLanguage}
                  onChange={(e) =>
                    updateField("preferredLanguage", e.target.value)
                  }
                >
                  <option value="Hindi">Hindi</option>
                  <option value="English">English</option>
                  <option value="Hinglish">Hinglish</option>
                </select>
              </div>
            </div>
          </section>

          {/* Submit */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-7">
            <div className="mb-5 flex items-start gap-3">
              <Clock3 className="mt-1 text-primary" size={22} />
              <div>
                <h3 className="font-bold">
                  Ready to discover your career path?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review your details and generate your suggested learning
                  roadmap.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-primary-foreground shadow-md transition hover:opacity-90"
            >
              <Sparkles size={19} />
              Generate My Career Roadmap
              <ArrowRight size={19} />
            </button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              Your assessment is saved locally on this device in this
              frontend version.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CareerAssessmentPage;
