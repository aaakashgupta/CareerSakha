import {
  CheckCircle2,
  Target,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Users,
  ArrowRight,
} from "lucide-react";

import { Badge } from "../ui/badge";

import { Button } from "../ui/button";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";


// =====================================================
// WHY CAREERSAKHA
// =====================================================

const points = [
  {
    title: "Personalized Career Guidance",
    desc:
      "CareerSakha understands your skills, interests and goals to help you choose a career direction that fits you.",
  },

  {
    title: "AI-Powered Career Preparation",
    desc:
      "Use AI-powered assessments, resume analysis and mock interviews to prepare smarter for your career.",
  },

  {
    title: "Opportunities That Match You",
    desc:
      "Discover jobs, internships and hackathons based on your skills, interests and career goals.",
  },

  {
    title: "One Platform for Your Career",
    desc:
      "From building your profile and resume to learning new skills and preparing for interviews — everything stays connected.",
  },
];


// =====================================================
// HIGHLIGHTS
// =====================================================

const highlights = [
  {
    icon: Target,
    value: "360°",
    label: "Career Support",
  },

  {
    icon: TrendingUp,
    value: "AI",
    label: "Personalized Guidance",
  },

  {
    icon: Users,
    value: "All-in-One",
    label: "Career Platform",
  },
];


// =====================================================
// COMPONENT
// =====================================================

export default function WhyChoose() {

  return (

    <section className="relative overflow-hidden border-y bg-muted/40 py-24 md:py-28">


      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-[-150px] top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute right-[-150px] top-1/4 h-[350px] w-[350px] rounded-full bg-blue-500/5 blur-3xl" />

      </div>


      <div className="container relative mx-auto px-6">


        <div className="grid items-center gap-16 lg:grid-cols-2">


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            {/* BADGE */}

            <Badge
              variant="outline"
              className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
            >

              <Sparkles size={14} />

              Why CareerSakha?

            </Badge>


            {/* HEADING */}

            <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">

              Your career journey,

              <span className="block text-primary">
                all in one place.
              </span>

            </h2>


            {/* DESCRIPTION */}

            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">

              CareerSakha is designed to help students move
              from confusion to clarity, preparation to
              confidence, and learning to real opportunities.

            </p>


            {/* =================================================
                POINTS
            ================================================= */}

            <div className="mt-9 space-y-6">

              {points.map(
                (point, index) => (

                  <motion.div
                    key={point.title}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay:
                        index * 0.08,
                      duration: 0.45,
                    }}
                    className="flex gap-4"
                  >

                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">

                      <CheckCircle2
                        size={17}
                        className="text-primary"
                      />

                    </div>


                    <div>

                      <h3 className="font-semibold text-foreground">

                        {point.title}

                      </h3>


                      <p className="mt-1 text-sm leading-6 text-muted-foreground">

                        {point.desc}

                      </p>

                    </div>

                  </motion.div>

                )
              )}

            </div>


            {/* CTA */}

            <div className="mt-9">

              <Link to="/signup">

                <Button
                  size="lg"
                  className="gap-2 rounded-xl px-6"
                >

                  Start Your Career Journey

                  <ArrowRight size={17} />

                </Button>

              </Link>

            </div>

          </motion.div>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="space-y-5"
          >


            {/* =================================================
                MAIN CARD
            ================================================= */}

            <div className="relative overflow-hidden rounded-3xl border bg-card p-7 shadow-xl">

              {/* TOP */}

              <div className="flex items-start justify-between">

                <div>

                  <div className="text-sm font-medium text-muted-foreground">
                    Your CareerSakha Journey
                  </div>

                  <h3 className="mt-1 text-2xl font-bold">
                    From Learning to Landing
                  </h3>

                </div>


                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">

                  <Target
                    size={22}
                    className="text-primary"
                  />

                </div>

              </div>


              {/* JOURNEY */}

              <div className="mt-8 space-y-4">

                {/* STEP 1 */}

                <JourneyStep
                  number="01"
                  title="Discover"
                  description="Understand your strengths and career direction."
                  active
                />


                {/* LINE */}

                <div className="ml-5 h-4 border-l-2 border-dashed border-primary/20" />


                {/* STEP 2 */}

                <JourneyStep
                  number="02"
                  title="Prepare"
                  description="Build your resume, skills and interview confidence."
                  active
                />


                <div className="ml-5 h-4 border-l-2 border-dashed border-primary/20" />


                {/* STEP 3 */}

                <JourneyStep
                  number="03"
                  title="Practice"
                  description="Use AI mock interviews and personalized preparation."
                  active
                />


                <div className="ml-5 h-4 border-l-2 border-dashed border-primary/20" />


                {/* STEP 4 */}

                <JourneyStep
                  number="04"
                  title="Opportunity"
                  description="Find jobs, internships and hackathons that match you."
                  active
                />

              </div>

            </div>


            {/* =================================================
                HIGHLIGHTS
            ================================================= */}

            <div className="grid grid-cols-3 gap-3">

              {highlights.map(
                ({
                  icon: Icon,
                  value,
                  label,
                }) => (

                  <motion.div
                    key={label}
                    whileHover={{
                      y: -4,
                    }}
                    className="rounded-2xl border bg-card p-5 text-center shadow-sm transition-shadow hover:shadow-md"
                  >

                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">

                      <Icon
                        size={19}
                        className="text-primary"
                      />

                    </div>


                    <div className="text-xl font-bold">

                      {value}

                    </div>


                    <div className="mt-1 text-[11px] leading-4 text-muted-foreground">

                      {label}

                    </div>

                  </motion.div>

                )
              )}

            </div>


            {/* =================================================
                TRUST CARD
            ================================================= */}

            <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">

                <ShieldCheck
                  size={22}
                  className="text-emerald-600"
                />

              </div>


              <div>

                <h3 className="font-semibold">
                  Built for Students
                </h3>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">

                  Keep your career profile, preparation
                  and opportunities connected in one place.

                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}


// =====================================================
// JOURNEY STEP
// =====================================================

function JourneyStep({
  number,
  title,
  description,
  active,
}) {

  return (

    <div className="flex items-center gap-4">

      <div
        className={`
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-full
          text-xs
          font-bold
          ${
            active
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }
        `}
      >

        {number}

      </div>


      <div className="min-w-0">

        <h4 className="font-semibold">
          {title}
        </h4>

        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
          {description}
        </p>

      </div>


      {active && (

        <CheckCircle2
          size={18}
          className="ml-auto shrink-0 text-primary"
        />

      )}

    </div>
  );
}