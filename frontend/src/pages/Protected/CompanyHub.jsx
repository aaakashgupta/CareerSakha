
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Building2,
  ArrowRight,
  ExternalLink,
  X,
  BriefcaseBusiness,
  Code2,
  Sparkles,
  Target,
  ShieldCheck,
  Filter,
  GraduationCap,
  Globe,
} from "lucide-react";
import { motion } from "framer-motion";
import { companyData } from "../../data/companies";

// Company presentation settings
const companyPresentation = {
  google: {
    difficulty: "Hard",
    color: "from-blue-500 to-red-500",
    logoDomain: "google.com",
    logoLabel: "G",
  },
  microsoft: {
    difficulty: "Medium-Hard",
    color: "from-sky-500 to-blue-700",
    logoDomain: "microsoft.com",
    logoLabel: "M",
  },
  amazon: {
    difficulty: "Medium",
    color: "from-orange-400 to-amber-600",
    logoDomain: "amazon.com",
    logoLabel: "a",
  },
  apple: {
    difficulty: "Hard",
    color: "from-slate-500 to-slate-900",
    logoDomain: "apple.com",
    logoLabel: "A",
  },
  meta: {
    difficulty: "Hard",
    color: "from-blue-500 to-indigo-700",
    logoDomain: "meta.com",
    logoLabel: "M",
  },
  adobe: {
    difficulty: "Medium-Hard",
    color: "from-red-500 to-rose-800",
    logoDomain: "adobe.com",
    logoLabel: "A",
  },
  oracle: {
    difficulty: "Medium",
    color: "from-red-600 to-rose-900",
    logoDomain: "oracle.com",
    logoLabel: "O",
  },
  deloitte: {
    difficulty: "Medium",
    color: "from-green-500 to-emerald-800",
    logoDomain: "deloitte.com",
    logoLabel: "D",
  },
  tcs: {
    difficulty: "Easy",
    color: "from-blue-600 to-indigo-900",
    logoDomain: "www.tcs.com",
    logoLabel: "TCS",
  },
  infosys: {
    difficulty: "Easy",
    color: "from-sky-400 to-blue-800",
    logoDomain: "infosys.com",
    logoLabel: "I",
  },
};

// Connect companies.js data with existing card design
const companies = Object.values(companyData).map((company) => {
  const presentation = companyPresentation[company.id] || {
    difficulty: "Medium",
    color: "from-indigo-500 to-purple-700",
    logoDomain: "",
    logoLabel: company.name?.charAt(0) || "?",
  };

  return {
    ...company,
    slug: company.id,
    category: company.industry || "Technology",
    website: company.careersUrl || company.officialWebsite || "#",
    difficulty: presentation.difficulty,
    color: presentation.color,
    logoDomain: presentation.logoDomain,
    logoLabel: presentation.logoLabel,
    skills: company.skills || [],
    roles: company.roles || [],
    preparationTopics: company.preparationTopics || [],
  };
});

const difficultyOptions = ["All", "Easy", "Medium", "Hard"];

const getDifficultyColor = (difficulty) => {
  if (difficulty.includes("Hard")) {
    return "bg-rose-500/10 text-rose-600 border-rose-500/20";
  }

  if (difficulty.includes("Medium")) {
    return "bg-amber-500/10 text-amber-600 border-amber-500/20";
  }

  return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
};

// Company Logo Component with branded fallback
function CompanyLogo({ company }) {
  const [logoError, setLogoError] = useState(false);

  const logoUrl = company.logoDomain
    ? `https://www.google.com/s2/favicons?domain=${company.logoDomain}&sz=128`
    : null;

  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm">
      {logoUrl && !logoError ? (
        <img
          src={logoUrl}
          alt={`${company.name} logo`}
          className="h-full w-full object-contain"
          loading="eager"
          onError={() => setLogoError(true)}
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br ${company.color} text-xl font-extrabold tracking-tight text-white`}
        >
          {company.logoLabel || company.name.charAt(0)}
        </div>
      )}
    </div>
  );
}

const CompanyHub = () => {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const searchText = search.toLowerCase();

      const searchMatch =
        company.name.toLowerCase().includes(searchText) ||
        company.category.toLowerCase().includes(searchText) ||
        company.description?.toLowerCase().includes(searchText) ||
        company.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        ) ||
        company.roles.some((role) =>
          String(role).toLowerCase().includes(searchText)
        ) ||
        company.preparationTopics.some((topic) =>
          String(topic).toLowerCase().includes(searchText)
        );

      const difficultyMatch =
        difficulty === "All" ||
        company.difficulty.includes(difficulty);

      return searchMatch && difficultyMatch;
    });
  }, [search, difficulty]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-9 overflow-hidden rounded-[28px] border border-indigo-500/20 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-7 text-white shadow-xl sm:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-100">
              <Sparkles size={14} />
              CareerSakha Company Intelligence
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Your Dream Company.
              <span className="block text-indigo-300">
                Your Preparation Starts Here.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover companies, understand technology domains and build
              your preparation strategy with CareerSakha.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <Building2 size={22} className="text-indigo-300" />
                <div>
                  <p className="text-xl font-bold">{companies.length}</p>
                  <p className="text-xs text-slate-300">Companies listed</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <Target size={22} className="text-emerald-300" />
                <div>
                  <p className="text-sm font-bold">Career Preparation</p>
                  <p className="text-xs text-slate-300">Skills and guidance</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Search and Filters */}
        <section className="mb-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Explore Companies
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Find companies and explore their preparation areas.
              </p>
            </div>

            <span className="text-sm text-muted-foreground">
              {filteredCompanies.length} companies found
            </span>
          </div>

          <div className="grid gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm md:grid-cols-[1fr_240px_auto] md:items-center">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Google, Microsoft, DSA..."
                className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-10 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
              >
                {difficultyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === "All" ? "All preparation levels" : option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white">
              <Building2 size={18} />
              Total: {filteredCompanies.length}
            </div>
          </div>
        </section>

        {/* Company Cards */}
        {filteredCompanies.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCompanies.map((company, index) => (
              <motion.article
                key={company.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5"
              >
                <div className="mb-5 flex items-start justify-between">
                  <CompanyLogo company={company} />

                  <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600">
                    {company.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{company.name}</h3>

                <p className="mt-2 min-h-[72px] text-sm leading-6 text-muted-foreground">
                  {company.description}
                </p>

                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Preparation focus
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {company.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {company.roles.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Career roles
                    </p>

                    <p className="text-xs leading-5 text-muted-foreground">
                      {company.roles.slice(0, 3).join(" • ")}
                      {company.roles.length > 3 &&
                        ` +${company.roles.length - 3} more`}
                    </p>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getDifficultyColor(company.difficulty)}`}
                    title="Indicative preparation guidance, not an official hiring criterion"
                  >
                    {company.difficulty} preparation
                  </span>

                  <span className="text-[10px] text-muted-foreground">
                    Indicative
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                  <Link
                    to={`/dashboard/company/${company.slug}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Official ${company.name} careers website`}
                    aria-label={`Open ${company.name} careers website`}
                    onClick={(e) => {
                      if (!company.website || company.website === "#") {
                        e.preventDefault();
                      }
                    }}
                    className="flex items-center justify-center rounded-xl border border-border bg-background px-3 text-muted-foreground transition hover:border-indigo-500 hover:text-indigo-500"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-16 text-center">
            <Search size={36} className="mx-auto text-muted-foreground" />

            <h3 className="mt-4 text-lg font-bold">No companies found</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try a different company name or preparation level.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setDifficulty("All");
              }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Preparation Section */}
        <section className="mt-12 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <GraduationCap size={28} />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold">
                Prepare for Your Target Company
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Build your skills in programming, DSA, core computer science,
                aptitude and communication before applying.
              </p>
            </div>

            <Link
              to="/dashboard/roadmap"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Open Learning Roadmap
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <Code2 size={23} className="text-indigo-500" />
              <div>
                <p className="text-sm font-semibold">Coding Practice</p>
                <p className="text-xs text-muted-foreground">
                  DSA and algorithms
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BriefcaseBusiness size={23} className="text-indigo-500" />
              <div>
                <p className="text-sm font-semibold">Career Preparation</p>
                <p className="text-xs text-muted-foreground">
                  Technical and HR
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Globe size={23} className="text-indigo-500" />
              <div>
                <p className="text-sm font-semibold">Official Careers</p>
                <p className="text-xs text-muted-foreground">
                  Company websites
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Transparency */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-amber-600" />

          <p className="text-xs leading-6 text-muted-foreground">
            Preparation levels and skill tags are general learning guidance,
            not official company hiring criteria. Salary packages and active
            vacancies are intentionally not shown without verified sources.
            Use each company's official careers website for current openings
            and eligibility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyHub;
