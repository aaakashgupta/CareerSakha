
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FileText,
  FileSearch,
  Brain,
  Map,
  Mic,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  Target,
  GraduationCap,
  ChartNoAxesCombined,
  CheckCircle2,
  Zap,
} from "lucide-react";

import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const features = [
  {
    number: "01",
    title: "Career Discovery",
    subtitle: "Know your direction",
    icon: Brain,
    description:
      "Understand your interests, strengths and existing skills to discover career paths that match your goals.",
    color: "text-violet-600",
    background: "bg-violet-500/10",
    tag: "Discover",
    link: "/dashboard/career-assessment",
    highlight: "Find your direction",
  },
  {
    number: "02",
    title: "AI Resume Studio",
    subtitle: "Present your potential",
    icon: FileText,
    description:
      "Create a structured professional resume, manage your experience and build versions for different roles.",
    color: "text-blue-600",
    background: "bg-blue-500/10",
    tag: "Build",
    link: "/dashboard/resume-builder",
    highlight: "Build your profile",
  },
  {
    number: "03",
    title: "Resume Intelligence",
    subtitle: "Improve your resume",
    icon: FileSearch,
    description:
      "Compare your resume with a job description, identify missing keywords and get improvement suggestions.",
    color: "text-cyan-600",
    background: "bg-cyan-500/10",
    tag: "Optimize",
    link: "/dashboard/resume-analyzer",
    highlight: "Identify skill gaps",
  },
  {
    number: "04",
    title: "Adaptive Learning Roadmap",
    subtitle: "Learn with a plan",
    icon: Map,
    description:
      "Follow a structured preparation roadmap based on your target role, current skills and learning progress.",
    color: "text-orange-600",
    background: "bg-orange-500/10",
    tag: "Prepare",
    link: "/dashboard/roadmap",
    highlight: "Prepare step by step",
  },
  {
    number: "05",
    title: "Interview Practice",
    subtitle: "Build real confidence",
    icon: Mic,
    description:
      "Practice technical and HR interviews, review your answers and identify areas that need improvement.",
    color: "text-rose-600",
    background: "bg-rose-500/10",
    tag: "Practice",
    link: "/dashboard/mock-interview",
    highlight: "Practice before the real interview",
  },
  {
    number: "06",
    title: "Opportunity Explorer",
    subtitle: "Find your next opportunity",
    icon: BriefcaseBusiness,
    description:
      "Explore jobs and internships that match your education, skills, interests and preferred work location.",
    color: "text-emerald-600",
    background: "bg-emerald-500/10",
    tag: "Apply",
    link: "/dashboard/jobs",
    highlight: "Move towards employment",
  },
];

const journey = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your strengths",
    icon: Target,
  },
  {
    number: "02",
    title: "Build",
    description: "Create your career profile",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Improve",
    description: "Develop job-ready skills",
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Apply",
    description: "Explore opportunities",
    icon: BriefcaseBusiness,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden border-y bg-muted/20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-0 h-80 w-[750px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/[0.05] blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-5 py-20 sm:px-8 md:py-28">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
          >
            <Sparkles size={15} />
            The CareerSakha Experience
          </Badge>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Everything Your Career
            <span className="block text-primary">
              Needs to Move Forward.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Your career is more than finding a job. Discover your potential,
            develop your skills, build your professional identity and prepare
            for the opportunities ahead.
          </p>
        </motion.div>

        {/* Career journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 rounded-3xl border bg-card p-5 shadow-sm sm:p-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Your journey with us
              </p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                From student to career-ready professional
              </h3>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap size={16} className="text-primary" />
              One connected journey
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-2xl border bg-muted/30 p-5"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm font-bold text-primary">
                      {item.number}
                    </span>
                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                      <Icon size={21} />
                    </div>
                  </div>

                  <h4 className="text-lg font-bold">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>

                  {index !== journey.length - 1 && (
                    <ArrowUpRight
                      size={17}
                      className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-muted-foreground lg:block"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Feature cards heading */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">
              EXPLORE THE PLATFORM
            </p>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
              Your career toolkit
            </h3>
          </div>

          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            A collection of tools designed to support different stages of your
            career journey.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                }}
                className="h-full"
              >
                <Link
                  to={item.link}
                  className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Card className="relative h-full overflow-hidden rounded-2xl border bg-card transition-all duration-300 group-hover:-translate-y-2 group-hover:border-primary/40 group-hover:shadow-xl">
                    <CardContent className="flex h-full flex-col p-6 sm:p-7">
                      <div className="mb-7 flex items-start justify-between">
                        <div
                          className={`rounded-2xl p-4 ${item.background} ${item.color} transition-transform duration-300 group-hover:scale-110`}
                        >
                          <Icon size={25} strokeWidth={1.8} />
                        </div>

                        <span className="rounded-full border bg-muted/50 px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                          {item.tag}
                        </span>
                      </div>

                      <div className="flex-1">
                        <p className="mb-2 text-xs font-medium text-primary">
                          {item.subtitle}
                        </p>

                        <h4 className="text-xl font-bold tracking-tight transition-colors group-hover:text-primary">
                          {item.title}
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-7 flex items-center justify-between gap-3 border-t pt-5">
                        <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <CheckCircle2
                            size={15}
                            className="shrink-0 text-primary"
                          />
                          {item.highlight}
                        </span>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 overflow-hidden rounded-3xl border bg-card p-7 shadow-sm sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles size={17} />
                YOUR NEXT CHAPTER STARTS HERE
              </div>

              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Ready to take control of your career?
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                Start by understanding your strengths and building a plan
                around the career you want.
              </p>
            </div>

            <Link to="/signup">
              <Button size="lg" className="gap-2 rounded-xl px-6">
                Start Your Journey
                <ArrowUpRight size={18} />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
