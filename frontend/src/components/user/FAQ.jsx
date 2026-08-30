import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

import { Badge } from "../ui/badge";

import { motion } from "framer-motion";

import {
  HelpCircle,
  Sparkles,
} from "lucide-react";


const faqs = [
  {
    id: "1",

    q: "What is CareerSakha?",

    a:
      "CareerSakha is an all-in-one career platform designed to help students discover opportunities, understand their career direction, build professional resumes, improve their skills, and prepare for interviews using AI-powered tools.",
  },

  {
    id: "2",

    q: "How can CareerSakha help me choose the right career?",

    a:
      "CareerSakha's Career Assessment helps you understand your interests, strengths, skills and preferences. Based on your responses, the platform can help you identify suitable career directions and learning paths.",
  },

  {
    id: "3",

    q: "Can I build my resume on CareerSakha?",

    a:
      "Yes. CareerSakha provides an AI-assisted Resume Builder where you can create a professional resume using structured sections such as personal details, education, skills, projects, experience and certifications.",
  },

  {
    id: "4",

    q: "What is the ATS Resume Analyzer?",

    a:
      "The ATS Resume Analyzer evaluates your resume against important resume and job-description factors. It can help identify missing keywords, formatting issues and areas that may reduce your resume's chances of performing well in Applicant Tracking Systems.",
  },

  {
    id: "5",

    q: "Can I practice interviews with AI?",

    a:
      "Yes. CareerSakha includes an AI Mock Interview feature designed to help you practice common interview questions, improve your confidence and prepare for real technical and HR interviews.",
  },

  {
    id: "6",

    q: "Can I find jobs and internships on CareerSakha?",

    a:
      "Yes. CareerSakha is designed to bring jobs, internships and other career opportunities together so students can discover opportunities relevant to their skills and career goals.",
  },

  {
    id: "7",

    q: "Does CareerSakha provide a personalized learning roadmap?",

    a:
      "Yes. The Learning Roadmap feature is designed to help you understand what skills and topics you should focus on for your target career or role.",
  },

  {
    id: "8",

    q: "Is CareerSakha useful for freshers?",

    a:
      "Absolutely. CareerSakha is especially useful for students and freshers who are trying to understand career options, improve their skills, create a strong resume and prepare for placements and interviews.",
  },
];


export default function FAQ() {

  return (

    <section
      id="faq"
      className="relative overflow-hidden border-y bg-muted/30 py-24 md:py-28"
    >

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-[-200px] h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      </div>


      <div className="container relative mx-auto px-6">


        {/* =================================================
            HEADER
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
          className="mx-auto mb-12 max-w-3xl text-center"
        >

          <Badge
            variant="outline"
            className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
          >

            <Sparkles size={14} />

            Frequently Asked Questions

          </Badge>


          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">

            Everything you need to know

            <span className="block text-primary">
              about CareerSakha.
            </span>

          </h2>


          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">

            Have questions about CareerSakha?
            Find answers about our career tools,
            AI features, resumes and opportunities.

          </p>

        </motion.div>


        {/* =================================================
            FAQ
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
            delay: 0.1,
          }}
          className="mx-auto max-w-4xl"
        >

          <Accordion
            type="single"
            collapsible
            className="space-y-3"
          >

            {faqs.map(
              ({
                id,
                q,
                a,
              }) => (

                <AccordionItem
                  key={id}
                  value={id}
                  className="overflow-hidden rounded-2xl border bg-card px-6 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
                >

                  <AccordionTrigger
                    className="
                      gap-4
                      py-5
                      text-left
                      text-base
                      font-semibold
                      hover:no-underline
                      md:text-lg
                    "
                  >

                    <span className="flex items-center gap-3">

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">

                        <HelpCircle
                          size={18}
                        />

                      </span>

                      {q}

                    </span>

                  </AccordionTrigger>


                  <AccordionContent
                    className="
                      pb-5
                      pl-12
                      pr-6
                      text-sm
                      leading-7
                      text-muted-foreground
                    "
                  >

                    {a}

                  </AccordionContent>

                </AccordionItem>

              )
            )}

          </Accordion>

        </motion.div>


        {/* =================================================
            BOTTOM HELP CARD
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
          className="mx-auto mt-10 max-w-3xl rounded-2xl border bg-card p-6 text-center shadow-sm"
        >

          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">

            <HelpCircle
              size={22}
              className="text-primary"
            />

          </div>


          <h3 className="font-semibold">
            Still have questions?
          </h3>


          <p className="mt-1 text-sm text-muted-foreground">

            Start exploring CareerSakha and discover
            the tools designed for your career journey.

          </p>

        </motion.div>

      </div>

    </section>
  );
}