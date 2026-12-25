
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  FileText,
  Mic2,
  CheckCircle2,
  GraduationCap,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const tools = [
  {
    icon: BrainCircuit,
    title: "Career Twin",
    subtitle: "Understand your strengths",
  },
  {
    icon: FileText,
    title: "Resume Studio",
    subtitle: "Build your professional profile",
  },
  {
    icon: Mic2,
    title: "Interview Practice",
    subtitle: "Prepare with confidence",
  },
];

const benefits = [
  "Personalized career direction",
  "Skill-based preparation",
  "One connected career journey",
];

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-20 sm:px-8 md:py-28">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 text-white shadow-2xl"
        >
          {/* Card background */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-600/25 blur-[100px]" />
            <div className="absolute -bottom-40 -left-12 h-96 w-96 rounded-full bg-violet-600/25 blur-[110px]" />
            <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:42px_42px]" />
          </div>

          <div className="relative z-10 grid items-center gap-14 px-7 py-14 sm:px-12 md:px-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left content */}
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
                <Sparkles size={15} />
                Your future starts with one step
              </div>

              <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
                Your career deserves
                <span className="block bg-gradient-to-r from-blue-300 via-violet-300 to-pink-300 bg-clip-text text-transparent">
                  a smarter beginning.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                Discover your strengths, understand your skill gaps,
                build a stronger resume and prepare for opportunities
                with one connected career platform.
              </p>

              {/* Benefits */}
              <div className="mt-8 space-y-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-emerald-400"
                    />
                    {benefit}
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link to="/signup" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="h-13 w-full gap-2 rounded-xl bg-white px-7 font-semibold text-slate-950 shadow-lg hover:bg-blue-50 sm:w-auto"
                  >
                    Start Your Journey
                    <ArrowRight size={18} />
                  </Button>
                </Link>

                <Link to="/features" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-13 w-full rounded-xl border-white/20 bg-white/5 px-7 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                  >
                    Explore Platform
                  </Button>
                </Link>
              </div>

              <p className="mt-5 text-xs text-slate-400">
                Built to help students move from confusion to career clarity.
              </p>
            </div>

            {/* Right visual */}
            <div className="relative mx-auto w-full max-w-md">
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
                      <GraduationCap size={23} />
                    </div>
                    <div>
                      <p className="font-semibold">CareerSakha</p>
                      <p className="text-xs text-slate-400">
                        Your career workspace
                      </p>
                    </div>
                  </div>
                  <Sparkles className="text-violet-300" size={20} />
                </div>

                <div className="py-6">
                  <div className="mb-2 flex items-center gap-2 text-sm text-slate-300">
                    <Target size={16} className="text-blue-300" />
                    Your career journey
                  </div>

                  <h3 className="text-2xl font-bold">
                    Build skills.
                    <span className="block text-slate-400">
                      Create opportunities.
                    </span>
                  </h3>
                </div>

                <div className="space-y-3">
                  {tools.map((tool, index) => {
                    const Icon = tool.icon;

                    return (
                      <motion.div
                        key={tool.title}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.12 }}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-colors hover:bg-white/10"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                          <Icon size={21} />
                        </div>

                        <div>
                          <p className="font-semibold">{tool.title}</p>
                          <p className="mt-1 text-xs text-slate-400">
                            {tool.subtitle}
                          </p>
                        </div>

                        <ArrowRight
                          size={17}
                          className="ml-auto text-slate-500"
                        />
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.07] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <CheckCircle2 size={17} />
                    One journey. Multiple possibilities.
                  </div>
                  <p className="mt-1 pl-6 text-xs text-slate-400">
                    Your growth, organized in one place.
                  </p>
                </div>
              </motion.div>

              <div className="pointer-events-none absolute -right-5 -top-6 -z-10 h-28 w-28 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-8 -left-6 -z-10 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
