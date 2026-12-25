
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  HelpCircle,
  Sparkles,
  ChevronDown,
  MessageCircle,
  BookOpen,
  BriefcaseBusiness,
  FileText,
  Brain,
} from "lucide-react";

import { Badge } from "../ui/badge";

const faqs = [
  {
    id: "1",
    category: "Getting Started",
    icon: Sparkles,
    q: "What is CareerSakha?",
    a: "CareerSakha is a student-focused career intelligence platform designed to bring career discovery, skill development, resume preparation, interview practice and opportunity exploration into one connected experience.",
  },
  {
    id: "2",
    category: "Getting Started",
    icon: Sparkles,
    q: "Who can use CareerSakha?",
    a: "College students, fresh graduates and job seekers can use CareerSakha to understand their career goals, improve their skills and prepare for employment opportunities.",
  },
  {
    id: "3",
    category: "Career Guidance",
    icon: Brain,
    q: "How does Career Assessment work?",
    a: "Career Assessment uses your responses about interests, skills and preferences to help identify suitable career directions. Its recommendations should be treated as guidance, not a guaranteed career decision.",
  },
  {
    id: "4",
    category: "Career Guidance",
    icon: Brain,
    q: "What is a Career Twin?",
    a: "Career Twin is the idea of a developing digital career profile that brings together your skills, goals, assessments, projects and preparation progress to help guide your next steps.",
  },
  {
    id: "5",
    category: "Learning",
    icon: BookOpen,
    q: "Can I get a personalized learning roadmap?",
    a: "The learning roadmap is designed around your target role, current skills and assessment performance. It helps organize learning topics into manageable preparation steps.",
  },
  {
    id: "6",
    category: "Learning",
    icon: BookOpen,
    q: "Can I prepare for company placement exams?",
    a: "CareerSakha is designed to support company-focused preparation through aptitude, programming, technical subjects and interview practice. Available company content will depend on verified resources added to the platform.",
  },
  {
    id: "7",
    category: "Resume",
    icon: FileText,
    q: "Can I create my resume on CareerSakha?",
    a: "Yes. The Resume Builder is designed to help you organize education, skills, projects, experience and certifications into a professional resume.",
  },
  {
    id: "8",
    category: "Resume",
    icon: FileText,
    q: "What does the ATS Analyzer check?",
    a: "It can review resume structure, relevant keywords and alignment with a job description. Any score is an indicative assessment, not an actual score from a company's proprietary ATS or a guarantee of selection.",
  },
  {
    id: "9",
    category: "Interviews",
    icon: MessageCircle,
    q: "Can I practice technical and HR interviews?",
    a: "The Mock Interview feature is designed to help you practice technical and HR questions, review your answers and identify areas where you can improve.",
  },
  {
    id: "10",
    category: "Opportunities",
    icon: BriefcaseBusiness,
    q: "Can I find jobs and internships?",
    a: "CareerSakha is designed to display relevant job and internship opportunities. Listings should include their source and application details so you can verify them before applying.",
  },
  {
    id: "11",
    category: "Opportunities",
    icon: BriefcaseBusiness,
    q: "Can I discover opportunities outside my city?",
    a: "The opportunity discovery experience is intended to support nearby, all-India and remote opportunities, depending on available verified listings and your location preferences.",
  },
  {
    id: "12",
    category: "Getting Started",
    icon: Sparkles,
    q: "Will CareerSakha guarantee me a job?",
    a: "No platform can guarantee employment. CareerSakha aims to help you become better prepared through structured learning, career guidance and access to relevant opportunities.",
  },
];

const categories = [
  "All",
  "Getting Started",
  "Career Guidance",
  "Learning",
  "Resume",
  "Interviews",
  "Opportunities",
];

function FAQItem({ item, isOpen, onClick }) {
  const Icon = item.icon;

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-card transition-all duration-300 ${
        isOpen
          ? "border-primary/40 shadow-md"
          : "hover:border-primary/25 hover:shadow-sm"
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={19} />
        </span>

        <span className="flex-1 text-sm font-semibold leading-6 sm:text-base">
          {item.q}
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
            isOpen
              ? "rotate-180 bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <ChevronDown size={17} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="border-t px-5 pb-5 pt-4 pl-[76px] text-sm leading-7 text-muted-foreground sm:px-6 sm:pb-6 sm:pl-[84px]">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState("1");

  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqs.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesSearch =
        !query ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-y bg-muted/20 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl" />
      </div>

      <div className="container mx-auto px-5 sm:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-2 text-primary"
          >
            <HelpCircle size={15} />
            Help & Support
          </Badge>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Questions?
            <span className="block text-primary">
              We've got answers.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Everything you need to understand your CareerSakha journey,
            from career discovery to interview preparation.
          </p>
        </motion.div>

        {/* Search */}
        <div className="mx-auto mb-7 max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm focus-within:border-primary/50">
            <Search size={20} className="shrink-0 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenId(null);
              }}
              placeholder="Search your question..."
              aria-label="Search frequently asked questions"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-9 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setOpenId(null);
              }}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeCategory === category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div className="mx-auto max-w-4xl space-y-3">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                <FAQItem
                  item={item}
                  isOpen={openId === item.id}
                  onClick={() =>
                    setOpenId(openId === item.id ? null : item.id)
                  }
                />
              </motion.div>
            ))
          ) : (
            <div className="rounded-2xl border bg-card px-6 py-12 text-center">
              <Search
                size={28}
                className="mx-auto mb-4 text-muted-foreground"
              />
              <h3 className="font-bold">No matching questions</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search term or select a different category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-4 text-sm font-semibold text-primary"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Bottom help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-12 max-w-3xl rounded-3xl border bg-card p-7 text-center shadow-sm sm:p-9"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <MessageCircle size={23} />
          </div>

          <h3 className="text-xl font-bold">
            Still have questions?
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
            We're building CareerSakha to make your career journey easier
            to understand and manage.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
