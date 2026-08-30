import { Button } from "../ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  FileText,
  BriefcaseBusiness,
  Mic,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="container mx-auto px-6 py-24 md:py-28">
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.6,
        }}
        className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-2xl sm:p-12 md:p-16"
      >

        {/* =================================================
            BACKGROUND
        ================================================= */}

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

        </div>


        {/* =================================================
            CONTENT
        ================================================= */}

        <div className="relative z-10 mx-auto max-w-4xl text-center">


          {/* BADGE */}

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">

            <Sparkles size={15} />

            Start Your Career Journey

          </div>


          {/* HEADING */}

          <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">

            Stop wondering what to do next.

            <span className="block text-primary-foreground/80">
              Start building your career.
            </span>

          </h2>


          {/* DESCRIPTION */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">

            Discover the right opportunities, build an
            impressive resume, improve your skills and
            prepare for interviews — with CareerSakha
            by your side.

          </p>


          {/* =================================================
              BUTTONS
          ================================================= */}

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

            <Link to="/signup">

              <Button
                size="lg"
                variant="secondary"
                className="h-12 w-full gap-2 rounded-xl px-7 font-semibold text-primary sm:w-auto"
              >

                Create Your Profile

                <ArrowRight size={17} />

              </Button>

            </Link>


            <Link to="/dashboard/jobs">

              <Button
                size="lg"
                variant="ghost"
                className="h-12 w-full rounded-xl border border-white/25 px-7 text-primary-foreground hover:bg-white/10 sm:w-auto"
              >

                Explore Opportunities

              </Button>

            </Link>

          </div>


          {/* =================================================
              TRUST POINTS
          ================================================= */}

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-primary-foreground/70">

            <span className="flex items-center gap-2">

              <CheckCircle2 size={15} />

              Free to get started

            </span>


            <span className="flex items-center gap-2">

              <CheckCircle2 size={15} />

              AI-powered tools

            </span>


            <span className="flex items-center gap-2">

              <CheckCircle2 size={15} />

              Built for students

            </span>

          </div>


          {/* =================================================
              MINI TOOL CARDS
          ================================================= */}

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">

            <ToolCard
              icon={FileText}
              title="Build Resume"
            />

            <ToolCard
              icon={BriefcaseBusiness}
              title="Find Opportunities"
            />

            <ToolCard
              icon={Mic}
              title="Practice Interviews"
            />

          </div>

        </div>

      </motion.div>
    </section>
  );
}


// =====================================================
// TOOL CARD
// =====================================================

function ToolCard({
  icon: Icon,
  title,
}) {
  return (
    <motion.div
      whileHover={{
        y: -3,
      }}
      className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur-sm"
    >

      <Icon size={17} />

      {title}

    </motion.div>
  );
}