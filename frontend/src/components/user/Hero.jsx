
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Target,
  BrainCircuit,
  FileText,
  Mic,
  BriefcaseBusiness,
  CheckCircle2,
  TrendingUp,
  GraduationCap,
  Map,
  Building2,
  Search,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

const careerTools = [
  {
    icon: Target,
    title: "Career Assessment",
    description: "Discover your strengths and direction.",
    path: "/dashboard/career-assessment",
    number: "01",
  },
  {
    icon: FileText,
    title: "Resume Intelligence",
    description: "Build a resume that represents your skills.",
    path: "/dashboard/resume-builder",
    number: "02",
  },
  {
    icon: Mic,
    title: "Mock Interview",
    description: "Practice and improve your interview skills.",
    path: "/dashboard/mock-interview",
    number: "03",
  },
];

const journeySteps = [
  { number: "01", label: "Discover", icon: Compass },
  { number: "02", label: "Prepare", icon: GraduationCap },
  { number: "03", label: "Improve", icon: TrendingUp },
  { number: "04", label: "Apply", icon: BriefcaseBusiness },
];

export default function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    const query = search.trim();

    navigate(
      query
        ? `/dashboard/jobs?search=${encodeURIComponent(query)}`
        : "/dashboard/jobs"
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-primary/[0.09] blur-[110px]" />
        <div className="absolute right-[-140px] top-[25%] h-[380px] w-[380px] rounded-full bg-blue-500/[0.08] blur-[100px]" />
        <div className="absolute bottom-[-180px] left-[-100px] h-[350px] w-[350px] rounded-full bg-primary/[0.06] blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.12]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">

        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-4 py-2 text-xs font-semibold tracking-wide text-primary sm:text-sm">
              <Sparkles size={15} />
              YOUR PERSONAL CAREER INTELLIGENCE
              <ArrowUpRight size={14} />
            </div>

            <h1 className="max-w-3xl text-[42px] font-black leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
              Don't Just Find
              <span className="block">A Career.</span>
              <span className="block bg-gradient-to-r from-primary via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              From discovering your strengths to preparing for your dream
              company, CareerSakha brings your entire career journey into
              one intelligent workspace.
            </p>

            {/* SEARCH */}
            <form
              onSubmit={handleSearch}
              className="mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-xl shadow-black/[0.04] sm:flex-row sm:items-center"
            >
              <div className="flex min-h-12 flex-1 items-center gap-3 px-3">
                <Search size={20} className="shrink-0 text-muted-foreground" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search jobs, internships or job roles..."
                  aria-label="Search jobs and internships"
                  className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 gap-2 rounded-xl px-5"
              >
                Explore Opportunities
                <ArrowRight size={17} />
              </Button>
            </form>

            {/* PRIMARY ACTIONS */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="h-12 w-full gap-2 rounded-xl px-6 shadow-lg shadow-primary/20 sm:w-auto"
                >
                  Start Your Journey
                  <ArrowUpRight size={17} />
                </Button>
              </Link>

              <Link to="/features">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full gap-2 rounded-xl px-6 sm:w-auto"
                >
                  Explore CareerSakha
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </div>

            {/* VALUE POINTS */}
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {[
                "Personalized Guidance",
                "Skill Gap Analysis",
                "Interview Preparation",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-primary" />
                  {item}
                </span>
              ))}
            </div>

            {/* JOURNEY */}
            <div className="mt-12 max-w-2xl border-t border-border pt-7">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Your journey, connected
              </p>

              <div className="grid grid-cols-4 gap-2">
                {journeySteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="relative">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary">
                        <Icon size={19} />
                      </div>

                      <p className="text-[10px] font-bold tracking-wider text-primary">
                        {step.number}
                      </p>

                      <p className="mt-1 text-xs font-semibold sm:text-sm">
                        {step.label}
                      </p>

                      {index !== journeySteps.length - 1 && (
                        <ArrowRight className="absolute right-1 top-3 hidden h-4 w-4 text-muted-foreground/50 sm:block" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[570px]"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/[0.09] blur-[75px]" />

            {/* MAIN DASHBOARD */}
            <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-2xl shadow-black/[0.10]">

              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <BrainCircuit size={22} />
                  </div>

                  <div>
                    <h2 className="text-sm font-bold sm:text-base">
                      Career Intelligence
                    </h2>
                    <p className="text-[11px] text-muted-foreground sm:text-xs">
                      Your personal career workspace
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[10px] font-semibold text-primary sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  CareerSakha
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-7">

                {/* CAREER TWIN PANEL */}
                <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.12] via-primary/[0.05] to-transparent p-5 sm:p-6">
                  <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-primary/[0.10] blur-2xl" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                        <Sparkles size={15} />
                        YOUR CAREER TWIN
                      </div>

                      <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                        A journey built around you.
                      </h3>

                      <p className="mt-2 max-w-[310px] text-xs leading-6 text-muted-foreground sm:text-sm">
                        Understand your skills, identify improvement areas
                        and plan your next career move.
                      </p>
                    </div>

                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-background/70 text-primary sm:flex">
                      <Target size={25} />
                    </div>
                  </div>

                  <div className="relative mt-5 grid grid-cols-3 gap-2">
                    {[
                      { label: "Discover", icon: Compass },
                      { label: "Develop", icon: TrendingUp },
                      { label: "Progress", icon: ShieldCheck },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="rounded-xl border border-border/60 bg-background/70 p-3"
                        >
                          <Icon size={17} className="text-primary" />
                          <p className="mt-2 text-[10px] font-semibold sm:text-xs">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* TOOLS */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold">
                        Your Career Workspace
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Everything connected in one place
                      </p>
                    </div>

                    <Sparkles size={19} className="text-primary" />
                  </div>

                  <div className="space-y-2.5">
                    {careerTools.map((tool) => {
                      const Icon = tool.icon;

                      return (
                        <Link
                          key={tool.number}
                          to={tool.path}
                          className="group flex items-center gap-3 rounded-2xl border border-border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/[0.035] hover:shadow-md sm:p-4"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/[0.09] text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon size={20} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold">
                              {tool.title}
                            </p>
                            <p className="mt-1 text-[11px] leading-5 text-muted-foreground sm:text-xs">
                              {tool.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={18}
                            className="shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* OPPORTUNITY STRIP */}
                <Link
                  to="/dashboard/jobs"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-4 transition-colors hover:border-primary/30 hover:bg-primary/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Building2 size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold">
                        Explore Opportunities
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Jobs, internships and more
                      </p>
                    </div>
                  </div>

                  <ArrowRight size={18} className="text-primary" />
                </Link>

              </div>
            </div>

            {/* FLOATING NOTE */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 top-[22%] hidden items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-xs font-semibold shadow-xl sm:flex lg:-left-8"
            >
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <GraduationCap size={17} />
              </div>
              One connected career journey
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -right-2 hidden items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-xs font-semibold shadow-xl sm:flex lg:-right-5"
            >
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <TrendingUp size={17} />
              </div>
              Learn. Improve. Move Forward.
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM PLATFORM STATEMENT */}
        <div className="mt-20 border-t border-border pt-8 lg:mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                More than a job portal
              </p>
              <p className="mt-2 text-lg font-bold tracking-tight sm:text-xl">
                One platform. Every step of your career journey.
              </p>
            </div>

            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/75"
            >
              Discover the platform
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
