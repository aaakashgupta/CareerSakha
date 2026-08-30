import {
  FileText,
  FileSearch,
  Brain,
  Map,
  Mic,
  BriefcaseBusiness,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  Card,
  CardContent,
} from "../ui/card";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";


// =====================================================
// CAREERSAKHA FEATURES
// =====================================================

const features = [
  {
    title: "AI Resume Builder",
    icon: FileText,
    desc:
      "Create a professional, ATS-friendly resume with smart suggestions and career-focused templates.",
    color: "bg-blue-500/10 text-blue-600",
    link: "/dashboard/resume-builder",
    tag: "Career Tool",
  },

  {
    title: "Resume & ATS Analyzer",
    icon: FileSearch,
    desc:
      "Analyze your resume, identify missing keywords and understand how well it matches a job description.",
    color: "bg-violet-500/10 text-violet-600",
    link: "/dashboard/resume-analyzer",
    tag: "AI Powered",
  },

  {
    title: "Career Assessment",
    icon: Brain,
    desc:
      "Understand your strengths, interests and career direction with an intelligent career assessment.",
    color: "bg-emerald-500/10 text-emerald-600",
    link: "/dashboard/career-assessment",
    tag: "AI Powered",
  },

  {
    title: "Personalized Roadmap",
    icon: Map,
    desc:
      "Get a step-by-step learning roadmap based on your target role, current skills and career goals.",
    color: "bg-orange-500/10 text-orange-600",
    link: "/dashboard/roadmap",
    tag: "Learning",
  },

  {
    title: "AI Mock Interview",
    icon: Mic,
    desc:
      "Practice real interview questions with AI and improve your confidence, communication and preparation.",
    color: "bg-rose-500/10 text-rose-600",
    link: "/dashboard/mock-interview",
    tag: "Interview Prep",
  },

  {
    title: "Jobs & Internships",
    icon: BriefcaseBusiness,
    desc:
      "Discover relevant jobs, internships and career opportunities based on your skills and career goals.",
    color: "bg-cyan-500/10 text-cyan-600",
    link: "/dashboard/jobs",
    tag: "Opportunities",
  },
];


// =====================================================
// FEATURE COMPONENT
// =====================================================

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden border-y bg-muted/20"
    >

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      </div>


      <div className="container relative mx-auto px-6 py-24 md:py-28">


        {/* =================================================
            SECTION HEADER
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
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
          className="mx-auto mb-14 max-w-3xl text-center"
        >

          <Badge
            variant="outline"
            className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
          >

            <Sparkles size={14} />

            Everything You Need

          </Badge>


          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">

            One Platform.

            <span className="text-primary">
              {" "}Complete Career Journey.
            </span>

          </h2>


          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">

            From discovering the right opportunity to building
            your resume and preparing for interviews —
            CareerSakha brings everything together in one place.

          </p>

        </motion.div>


        {/* =================================================
            FEATURE GRID
        ================================================= */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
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
                  delay: index * 0.08,
                  duration: 0.5,
                }}
              >

                <Link
                  to={item.link}
                  className="block h-full"
                >

                  <Card
                    className="
                      group
                      h-full
                      overflow-hidden
                      border
                      bg-card
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-primary/30
                      hover:shadow-xl
                    "
                  >

                    <CardContent className="flex h-full flex-col p-6">


                      {/* Icon + Tag */}

                      <div className="flex items-start justify-between">

                        <div
                          className={`
                            flex
                            h-13
                            w-13
                            items-center
                            justify-center
                            rounded-2xl
                            ${item.color}
                          `}
                        >

                          <Icon size={25} />

                        </div>


                        <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">

                          {item.tag}

                        </span>

                      </div>


                      {/* Content */}

                      <div className="mt-6 flex-1">

                        <h3 className="text-xl font-semibold transition-colors group-hover:text-primary">

                          {item.title}

                        </h3>


                        <p className="mt-3 text-sm leading-6 text-muted-foreground">

                          {item.desc}

                        </p>

                      </div>


                      {/* Bottom */}

                      <div className="mt-6 flex items-center justify-between border-t pt-4">

                        <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">

                          <CheckCircle2
                            size={15}
                            className="text-primary"
                          />

                          CareerSakha Tool

                        </span>


                        <span className="flex items-center gap-1 text-sm font-semibold text-primary">

                          Explore

                          <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                          />

                        </span>

                      </div>

                    </CardContent>

                  </Card>

                </Link>

              </motion.div>
            );
          })}

        </div>


        {/* =================================================
            BOTTOM CTA
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
          className="mt-12 text-center"
        >

          <Link to="/features">

            <Button
              variant="outline"
              size="lg"
              className="gap-2 rounded-xl px-6"
            >

              Explore All Features

              <ArrowRight size={17} />

            </Button>

          </Link>

        </motion.div>

      </div>

    </section>
  );
}