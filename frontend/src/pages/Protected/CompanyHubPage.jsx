
import React, { useMemo, useState } from "react";
import {
  Search,
  Building2,
  ArrowUpRight,
  Globe,
  BriefcaseBusiness,
  Code2,
  Database,
  X,
  ExternalLink,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const companies = [
  {
    name: "Google",
    slug: "google",
    category: "Technology",
    description:
      "Explore careers in software engineering, cloud, AI, product and other technology domains.",
    website: "https://careers.google.com/",
    initials: "G",
    color: "from-blue-500 to-red-500",
    tags: ["Software Engineering", "AI", "Cloud"],
  },
  {
    name: "Microsoft",
    slug: "microsoft",
    category: "Technology",
    description:
      "Explore opportunities across software development, cloud computing, security and AI.",
    website: "https://careers.microsoft.com/",
    initials: "M",
    color: "from-sky-500 to-blue-700",
    tags: ["Azure", "Development", "AI"],
  },
  {
    name: "Amazon",
    slug: "amazon",
    category: "Technology",
    description:
      "Explore technology and business careers across Amazon's different teams and services.",
    website: "https://www.amazon.jobs/",
    initials: "A",
    color: "from-orange-400 to-amber-600",
    tags: ["AWS", "Software", "Operations"],
  },
  {
    name: "TCS",
    slug: "tcs",
    category: "IT Services",
    description:
      "Explore technology, consulting, engineering and digital services career opportunities.",
    website: "https://www.tcs.com/careers",
    initials: "T",
    color: "from-blue-600 to-indigo-800",
    tags: ["IT Services", "Development", "Consulting"],
  },
  {
    name: "Infosys",
    slug: "infosys",
    category: "IT Services",
    description:
      "Explore careers in digital transformation, software engineering and technology consulting.",
    website: "https://www.infosys.com/careers/",
    initials: "I",
    color: "from-sky-400 to-blue-700",
    tags: ["Digital", "Software", "Consulting"],
  },
  {
    name: "Accenture",
    slug: "accenture",
    category: "IT Services",
    description:
      "Explore careers in technology, consulting, cloud, data and digital services.",
    website: "https://www.accenture.com/in-en/careers",
    initials: "A",
    color: "from-violet-500 to-purple-800",
    tags: ["Technology", "Data", "Consulting"],
  },
  {
    name: "Deloitte",
    slug: "deloitte",
    category: "Consulting",
    description:
      "Explore opportunities in technology, consulting, risk advisory and professional services.",
    website: "https://www.deloitte.com/global/en/careers.html",
    initials: "D",
    color: "from-emerald-500 to-green-800",
    tags: ["Consulting", "Technology", "Analytics"],
  },
  {
    name: "Wipro",
    slug: "wipro",
    category: "IT Services",
    description:
      "Explore careers in IT consulting, engineering, cloud and digital transformation.",
    website: "https://careers.wipro.com/",
    initials: "W",
    color: "from-indigo-500 to-blue-800",
    tags: ["IT Services", "Cloud", "Engineering"],
  },
];

const categories = ["All", "Technology", "IT Services", "Consulting"];

// Company logo with automatic initials fallback
function CompanyLogo({ company }) {
  const [logoError, setLogoError] = useState(false);

  const logoUrl = `https://cdn.simpleicons.org/${company.slug}`;

  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700">
      {logoError ? (
        <div
          className={`flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br ${company.color} text-2xl font-bold text-white`}
        >
          {company.initials}
        </div>
      ) : (
        <img
          src={logoUrl}
          alt={`${company.name} logo`}
          loading="lazy"
          className="h-full w-full object-contain"
          onError={() => setLogoError(true)}
        />
      )}
    </div>
  );
}

function CompanyHubPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        company.name.toLowerCase().includes(search.toLowerCase()) ||
        company.category.toLowerCase().includes(search.toLowerCase()) ||
        company.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        activeCategory === "All" ||
        company.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-9 overflow-hidden rounded-[28px] border border-indigo-500/20 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-7 text-white shadow-xl sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-100">
              <Sparkles size={14} />
              CareerSakha Company Intelligence
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Explore Companies.
              <span className="block text-indigo-300">
                Prepare With Purpose.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover real companies, explore their official career websites
              and understand the technology domains you can prepare for.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <Building2 size={19} className="text-indigo-300" />
                <div>
                  <p className="text-lg font-bold">{companies.length}</p>
                  <p className="text-xs text-slate-300">Companies listed</p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <Globe size={19} className="text-emerald-300" />
                <div>
                  <p className="text-sm font-semibold">Official links</p>
                  <p className="text-xs text-slate-300">Career websites</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Search and filters */}
        <section className="mb-8">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Explore Companies
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Search companies by name, industry or technology.
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              Showing {filteredCompanies.length} of {companies.length}
            </p>
          </div>

          <div className="relative mb-5">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Google, Microsoft, IT Services, Cloud..."
              className="h-13 w-full rounded-2xl border border-border bg-card pl-12 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "border border-border bg-card text-muted-foreground hover:border-indigo-400 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Company cards */}
        {filteredCompanies.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCompanies.map((company, index) => (
              <motion.article
                key={company.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5"
              >
                <div className="mb-5 flex items-start justify-between">
                  <CompanyLogo company={company} />

                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                    Company
                  </span>
                </div>

                <h3 className="text-xl font-bold">{company.name}</h3>

                <p className="mt-1 text-xs font-medium text-indigo-500">
                  {company.category}
                </p>

                <p className="mt-3 min-h-[76px] text-sm leading-6 text-muted-foreground">
                  {company.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {company.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Official Career Website
                    <ExternalLink size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-16 text-center">
            <Search size={35} className="mx-auto text-muted-foreground" />
            <h3 className="mt-4 text-lg font-bold">No companies found</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try another company name or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Preparation section */}
        <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <BriefcaseBusiness size={27} />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold">
                Build Your Company Preparation Plan
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Strengthen your programming, problem-solving, technical
                fundamentals and communication skills before applying.
              </p>
            </div>

            <a
              href="/dashboard/roadmap"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Open Roadmap
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <Code2 className="text-indigo-500" size={22} />
              <div>
                <p className="text-sm font-semibold">Programming</p>
                <p className="text-xs text-muted-foreground">DSA and coding</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Database className="text-indigo-500" size={22} />
              <div>
                <p className="text-sm font-semibold">Core Subjects</p>
                <p className="text-xs text-muted-foreground">DBMS, OS, CN</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-500" size={22} />
              <div>
                <p className="text-sm font-semibold">Interview Skills</p>
                <p className="text-xs text-muted-foreground">Technical and HR</p>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
          CareerSakha is an independent career preparation platform.
          Company names and career links belong to their respective owners.
          Listings here do not imply active vacancies or recruitment partnerships.
        </p>
      </div>
    </div>
  );
}

export default CompanyHubPage;
