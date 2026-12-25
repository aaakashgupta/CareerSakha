
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Target,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  UserRoundSearch,
  Route,
  ChartNoAxesCombined,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const differentiators = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Your Career Twin",
    description:
      "Build a growing picture of your skills, interests, projects and career goals to guide your next steps.",
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    icon: Route,
    number: "02",
    title: "Adaptive Learning",
    description:
      "Follow a preparation roadmap that can evolve with your assessment results, learning progress and skill gaps.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: ChartNoAxesCombined,
    number: "03",
    title: "Readiness Intelligence",
    description:
      "Understand what you have improved, what needs attention and which skills to develop next.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Target,
    number: "04",
    title: "Connected Career Journey",
    description:
      "Connect career planning, resume building, interview practice and opportunity discovery in one experience.",
    color: "bg-orange-500/10 text-orange-600",
  },
];

const journey = [
  {
    icon: UserRoundSearch,
    title: "Understand yourself",
    description: "Discover your strengths and interests.",
  },
  {
    icon: Lightbulb,
    title: "Find your skill gaps",
    description: "Identify what your target role requires.",
  },
  {
    icon: GraduationCap,
    title: "Prepare intelligently",
    description: "Follow a roadmap around your progress.",
  },
  {
    icon: TrendingUp,
    title: "Move forward",
    description: "Build confidence and explore opportunities.",
  },
];

const careerPoints = [
  "Understand your current skill profile",
  "Identify gaps for your target role",
  "Track your learning and preparation",
  "Get guidance for your next career step",
];

const profileItems = [
  { label: "Programming Skills", status: "Track progress" },
  { label: "Problem Solving", status: "Identify gaps" },
  { label: "Interview Preparation", status: "Keep improving" },
];

export default function WhyChoose() {
  return (
    <section className="relative isolate overflow-hidden border-y bg-background py-20 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/[0.07] blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
          >
            <Sparkles size={15} />
            Beyond Traditional Career Guidance
          </Badge>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Not Just Another Career Platform.
            <span className="mt-2 block text-primary">
              A Smarter Way Forward.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Every student has a different starting point and a different
            destination. CareerSakha brings your career journey together
            around your individual goals.
          </p>
        </motion.div>

        {/* Career Twin showcase */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mb-12 overflow-hidden rounded-3xl border bg-card shadow-xl"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BrainCircuit size={29} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                The CareerSakha Difference
              </p>

              <h3 className="mt-4 max-w-lg text-3xl font-extrabold leading-tight sm:text-4xl">
                Meet Your
                <span className="block text-primary">Career Twin.</span>
              </h3>

              <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
                Imagine having a career companion that understands your
                current skills, remembers your goals and helps you identify
                what to do next.
              </p>

              <div className="mt-8 space-y-4">
                {careerPoints.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    <span className="text-sm font-medium text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Link to="/dashboard/career-assessment">
                <Button className="mt-9 gap-2 rounded-xl px-6">
                  Explore Your Career Path
                  <ArrowRight size={17} />
                </Button>
              </Link>
            </div>

            {/* Career Twin visual */}
            <div className="relative flex items-center justify-center overflow-hidden bg-muted/40 p-6 sm:p-10">
              <div className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20" />
                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20" />
              </div>

              <div className="relative w-full max-w-sm">
                <div className="rounded-3xl border bg-card p-6 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        YOUR CAREER PROFILE
                      </p>
                      <h4 className="mt-1 text-lg font-bold">
                        Career Intelligence
                      </h4>
                    </div>

                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                      <Sparkles size={21} />
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-muted/50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-primary/10 p-3 text-primary">
                        <Target size={22} />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Example target career
                        </p>
                        <p className="font-bold">Software Developer</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    {profileItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 border-b pb-3 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.status}
                          </p>
                        </div>
                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-primary"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
                    <ShieldCheck size={18} className="shrink-0 text-primary" />
                    <p className="text-xs text-muted-foreground">
                      Your progress, your goals, your next step.
                    </p>
                  </div>
                </div>

                <div className="absolute -right-3 -top-5 flex items-center gap-2 rounded-xl border bg-card px-3 py-2 text-xs font-semibold shadow-lg sm:-right-5">
                  <Sparkles size={15} className="text-primary" />
                  Personalized guidance
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Differentiators */}
        <div className="mb-9">
          <p className="text-sm font-semibold text-primary">
            WHAT MAKES US DIFFERENT
          </p>
          <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
            Built around your progress.
          </h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="h-full rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={23} />
                  </div>
                  <span className="text-sm font-bold text-muted-foreground/60">
                    {item.number}
                  </span>
                </div>

                <h4 className="text-lg font-bold">{item.title}</h4>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Personalized journey */}
        <div className="mt-16 rounded-3xl border bg-muted/30 p-6 sm:p-9">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              A Journey Designed Around You
            </p>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Small improvements. Meaningful progress.
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Move forward one step at a time, with a clearer understanding
              of what you need to work on.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="relative text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border bg-card text-primary shadow-sm">
                    <Icon size={24} />
                  </div>

                  <p className="text-xs font-bold text-primary">
                    STEP 0{index + 1}
                  </p>
                  <h4 className="mt-2 font-bold">{item.title}</h4>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-12 rounded-3xl bg-primary px-7 py-10 text-primary-foreground sm:px-12 sm:py-12">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium opacity-90">
                <Sparkles size={17} />
                YOUR FUTURE STARTS WITH ONE STEP
              </div>

              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Your potential deserves a plan.
              </h3>

              <p className="mt-3 text-sm leading-7 opacity-85 sm:text-base">
                Start understanding your strengths and take the next step
                towards the career you want.
              </p>
            </div>

            <Link to="/signup">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 rounded-xl px-6"
              >
                Get Started
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
