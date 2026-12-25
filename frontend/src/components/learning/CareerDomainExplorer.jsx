
import React, { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Code2,
  ChevronRight,
  Video,
  Layers,
  Sparkles,
  X,
  CheckCircle2,
  Target,
} from "lucide-react";

import {
  allCareerDomains,
  domainCategories,
} from "../../data/learningResources";

const levelDescriptions = {
  Beginner: "Start with fundamentals and build your concepts step by step.",
  Intermediate: "Strengthen your knowledge and work on practical concepts.",
  Advanced: "Focus on advanced concepts and industry-level skills.",
};

export default function CareerDomainExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState("Beginner");

  const filteredDomains = useMemo(() => {
    return allCareerDomains.filter((domain) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        domain.name.toLowerCase().includes(searchText) ||
        domain.topics.some((topic) =>
          topic.toLowerCase().includes(searchText)
        );

      const matchesCategory =
        category === "All" || domain.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const categories = ["All", ...domainCategories];

  const openDomain = (domain) => {
    setSelectedDomain(domain);
    setSelectedLevel("Beginner");
  };

  const closeDomain = () => {
    setSelectedDomain(null);
    setSelectedLevel("Beginner");
  };

  const getSuggestedTopics = () => {
    if (!selectedDomain?.topics?.length) return [];

    const topics = selectedDomain.topics;
    const count = Math.min(3, topics.length);

    if (selectedLevel === "Beginner") {
      return topics.slice(0, count);
    }

    if (selectedLevel === "Intermediate") {
      const start = Math.max(0, Math.floor(topics.length / 3));
      return topics.slice(start, start + count);
    }

    return topics.slice(-count);
  };

  return (
    <section className="space-y-6">
      {/* Hero */}
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
              <Sparkles size={14} />
              CAREERSAKHA LEARNING LIBRARY
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Explore Your Future Career
            </h2>

            <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
              Explore IT and Computer Science career paths, discover important
              skills and start learning with Hindi and English resources.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="text-3xl font-extrabold">
                {allCareerDomains.length}
              </p>
              <p className="mt-1 text-xs text-indigo-100">Career Domains</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="text-3xl font-extrabold">
                {allCareerDomains.length * 2}
              </p>
              <p className="mt-1 text-xs text-indigo-100">
                Language Resources
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and categories */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search career, technology or skill..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === item
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="text-slate-800">
              {filteredDomains.length}
            </strong>{" "}
            career paths
          </span>
          <span>{allCareerDomains.length} total domains</span>
        </div>
      </div>

      {/* Domain cards */}
      {filteredDomains.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Search className="mx-auto text-slate-400" size={30} />
          <h3 className="mt-3 font-bold text-slate-800">No career found</h3>
          <p className="mt-1 text-sm text-slate-500">
            Try another career name or category.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDomains.map((domain, index) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => openDomain(domain)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-100"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                  <Code2 size={23} />
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500">
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {domain.name}
              </h3>

              <p className="mt-1 text-xs font-medium text-indigo-600">
                {domain.category}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {domain.topics.slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-600"
                  >
                    {topic}
                  </span>
                ))}

                {domain.topics.length > 3 && (
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[10px] font-semibold text-indigo-600">
                    +{domain.topics.length - 3} more
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <BookOpen size={15} />
                  Explore learning
                </span>

                <ChevronRight
                  size={18}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Learning modal */}
      {selectedDomain && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDomain();
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Career Learning Path
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  {selectedDomain.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeDomain}
                className="rounded-xl bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* Domain information */}
              <div className="rounded-2xl bg-indigo-50 p-4">
                <p className="text-xs font-semibold text-indigo-600">
                  DOMAIN CATEGORY
                </p>
                <p className="mt-1 font-bold text-slate-900">
                  {selectedDomain.category}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {selectedDomain.description}
                </p>
              </div>

              {/* Level selector */}
              <div>
                <div className="mb-3">
                  <h4 className="font-bold text-slate-900">
                    Choose Your Current Level
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Select the level that best matches your current knowledge.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {selectedDomain.levels.map((level) => {
                    const isSelected = selectedLevel === level;

                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSelectedLevel(level)}
                        aria-pressed={isSelected}
                        className={`rounded-xl border p-3 text-center transition ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-100"
                            : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50/50"
                        }`}
                      >
                        <Layers
                          size={19}
                          className={`mx-auto mb-2 ${
                            isSelected ? "text-indigo-600" : "text-slate-400"
                          }`}
                        />

                        <p className="text-xs font-bold">{level}</p>

                        {isSelected && (
                          <CheckCircle2
                            size={15}
                            className="mx-auto mt-2 text-indigo-600"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
                  <div className="flex items-center gap-2">
                    <Target size={16} className="text-indigo-600" />
                    <p className="text-xs font-bold text-indigo-700">
                      {selectedLevel} Learning
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {levelDescriptions[selectedLevel]}
                  </p>
                </div>
              </div>

              {/* Suggested topics */}
              <div>
                <h4 className="mb-2 font-bold text-slate-900">
                  Suggested Starting Topics
                </h4>

                <p className="mb-3 text-xs text-slate-500">
                  Suggested starting points based on your selected level.
                  The complete topic list is available below.
                </p>

                <div className="space-y-2">
                  {getSuggestedTopics().map((topic, index) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* All topics */}
              <div>
                <h4 className="mb-3 font-bold text-slate-900">
                  Complete Skills & Topics
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedDomain.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Language playlists */}
              <div>
                <h4 className="mb-2 font-bold text-slate-900">
                  Choose Your Learning Language
                </h4>

                <p className="mb-3 text-xs text-slate-500">
                  Click a language to open its YouTube learning resource.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {["hindi", "english"].map((language) => {
                    const resource = selectedDomain.resources?.[language];

                    if (!resource?.url) return null;

                    return (
                      <a
                        key={language}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between rounded-xl border p-4 transition ${
                          language === "hindi"
                            ? "border-orange-200 bg-orange-50 hover:border-orange-300 hover:bg-orange-100"
                            : "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {language === "hindi"
                              ? "Learn in Hindi"
                              : "Learn in English"}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            {resource.channel}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-500">
                            {resource.verificationStatus === "verified"
                              ? "Verified resource"
                              : "Resource verification pending"}
                          </p>
                        </div>

                        <Video size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
