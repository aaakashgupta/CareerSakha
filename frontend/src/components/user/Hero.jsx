import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  FileText,
  Brain,
  Mic,
  Search,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

import { Link } from "react-router-dom";


// =====================================================
// STATS
// =====================================================

const stats = [
  {
    icon: Users,
    value: "5K+",
    label: "Students Guided",
  },
  {
    icon: BriefcaseBusiness,
    value: "150+",
    label: "Companies",
  },
  {
    icon: Trophy,
    value: "95%",
    label: "Readiness Score",
  },
];


// =====================================================
// FEATURES
// =====================================================

const careerTools = [
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Build an ATS-friendly resume.",
  },
  {
    icon: Brain,
    title: "Career Assessment",
    description: "Discover your ideal career path.",
  },
  {
    icon: Mic,
    title: "AI Mock Interview",
    description: "Practice interviews with AI.",
  },
];


// =====================================================
// HERO
// =====================================================

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute left-1/2 top-[-250px] h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="absolute right-[-150px] top-[250px] h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-3xl" />

      </div>


      {/* =================================================
          HERO CONTAINER
      ================================================= */}

      <div className="container mx-auto px-6 py-20 md:py-28">

        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            {/* BADGE */}

            <Badge
              variant="outline"
              className="mb-6 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
            >

              <Sparkles
                size={15}
                className="fill-primary/20"
              />

              AI-Powered Career Platform

            </Badge>


            {/* HEADING */}

            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">

              Your Career.

              <span className="block text-primary">
                Your Sakha.
              </span>

            </h1>


            {/* DESCRIPTION */}

            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">

              CareerSakha helps students discover opportunities,
              build powerful resumes, improve their skills and
              prepare for interviews — all in one place.

            </p>


            {/* =================================================
                SEARCH BOX
            ================================================= */}

            <div className="mt-8 max-w-2xl rounded-2xl border bg-card p-2 shadow-lg">

              <div className="flex flex-col gap-2 sm:flex-row">

                <div className="flex min-h-[52px] flex-1 items-center gap-3 rounded-xl bg-muted/50 px-4">

                  <Search
                    size={20}
                    className="text-muted-foreground"
                  />

                  <input
                    type="text"
                    placeholder="Search jobs, internships, skills..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />

                </div>


                <Link to="/dashboard/jobs">

                  <Button
                    size="lg"
                    className="h-[52px] w-full gap-2 rounded-xl sm:w-auto"
                  >

                    Search

                    <ArrowRight size={17} />

                  </Button>

                </Link>

              </div>

            </div>


            {/* =================================================
                CTA
            ================================================= */}

            <div className="mt-7 flex flex-wrap gap-3">

              <Link to="/signup">

                <Button
                  size="lg"
                  className="gap-2 rounded-xl px-6"
                >

                  Get Started

                  <ArrowRight size={17} />

                </Button>

              </Link>


              <Link to="/features">

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl px-6"
                >

                  Explore Features

                </Button>

              </Link>

            </div>


            {/* =================================================
                TRUST POINTS
            ================================================= */}

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">

              <span className="flex items-center gap-2">

                <CheckCircle2
                  size={16}
                  className="text-primary"
                />

                AI Career Guidance

              </span>


              <span className="flex items-center gap-2">

                <CheckCircle2
                  size={16}
                  className="text-primary"
                />

                ATS Resume Analysis

              </span>


              <span className="flex items-center gap-2">

                <CheckCircle2
                  size={16}
                  className="text-primary"
                />

                Mock Interviews

              </span>

            </div>


            {/* =================================================
                STATS
            ================================================= */}

            <div className="mt-12 grid max-w-xl grid-cols-3 divide-x rounded-2xl border bg-card py-5 shadow-sm">

              {stats.map(
                ({
                  icon: Icon,
                  value,
                  label,
                }) => (

                  <div
                    key={label}
                    className="px-3 text-center"
                  >

                    <div className="mb-2 flex justify-center">

                      <Icon
                        size={19}
                        className="text-primary"
                      />

                    </div>

                    <div className="text-xl font-bold md:text-2xl">

                      {value}

                    </div>

                    <div className="mt-1 text-[11px] text-muted-foreground md:text-xs">

                      {label}

                    </div>

                  </div>

                )
              )}

            </div>

          </motion.div>


          {/* =================================================
              RIGHT VISUAL
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
            className="relative"
          >

            {/* GLOW */}

            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl" />


            {/* =================================================
                DASHBOARD CARD
            ================================================= */}

            <div className="overflow-hidden rounded-3xl border bg-card shadow-2xl">

              {/* TOP BAR */}

              <div className="flex items-center justify-between border-b px-5 py-4">

                <div>

                  <div className="text-sm font-semibold">
                    CareerSakha AI
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Your career command center
                  </div>

                </div>


                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">

                  <Sparkles
                    size={17}
                    className="text-primary"
                  />

                </div>

              </div>


              {/* PROFILE */}

              <div className="p-5">

                <div className="rounded-2xl bg-muted/40 p-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">

                      <Target
                        size={27}
                        className="text-primary"
                      />

                    </div>


                    <div>

                      <div className="text-xs text-muted-foreground">
                        Career Readiness
                      </div>

                      <div className="mt-1 text-2xl font-bold">
                        82%
                      </div>

                    </div>


                    <div className="ml-auto">

                      <TrendingUp
                        size={22}
                        className="text-primary"
                      />

                    </div>

                  </div>


                  {/* PROGRESS */}

                  <div className="mt-5">

                    <div className="mb-2 flex justify-between text-xs text-muted-foreground">

                      <span>
                        Your progress
                      </span>

                      <span>
                        82 / 100
                      </span>

                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-background">

                      <div className="h-full w-[82%] rounded-full bg-primary" />

                    </div>

                  </div>

                </div>


                {/* =================================================
                    CAREER TOOLS
                ================================================= */}

                <div className="mt-5">

                  <div className="mb-3 flex items-center justify-between">

                    <span className="text-sm font-semibold">
                      Recommended for you
                    </span>

                    <span className="text-xs text-primary">
                      AI Suggestions
                    </span>

                  </div>


                  <div className="space-y-2">

                    {careerTools.map(
                      ({
                        icon: Icon,
                        title,
                        description,
                      }) => (

                        <div
                          key={title}
                          className="flex items-center gap-3 rounded-xl border bg-background p-3 transition hover:border-primary/30"
                        >

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">

                            <Icon
                              size={18}
                              className="text-primary"
                            />

                          </div>


                          <div className="min-w-0">

                            <div className="text-sm font-medium">
                              {title}
                            </div>

                            <div className="truncate text-xs text-muted-foreground">
                              {description}
                            </div>

                          </div>


                          <ArrowRight
                            size={15}
                            className="ml-auto text-muted-foreground"
                          />

                        </div>

                      )
                    )}

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                FLOATING BADGE
            ================================================= */}

            <motion.div
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 -top-5 flex items-center gap-2 rounded-2xl border bg-card px-4 py-3 text-sm font-semibold shadow-xl sm:-right-5"
            >

              <Trophy
                size={17}
                className="text-yellow-500"
              />

              <span>
                Career Goal: Developer
              </span>

            </motion.div>


            {/* =================================================
                FLOATING RESUME BADGE
            ================================================= */}

            <motion.div
              animate={{
                y: [0, 6, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-xl sm:-left-7"
            >

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">

                <FileText
                  size={18}
                  className="text-primary"
                />

              </div>

              <div>

                <div className="text-xs text-muted-foreground">
                  Resume ATS Score
                </div>

                <div className="text-lg font-bold">
                  91/100
                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}