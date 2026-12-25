
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowUpRight,
  Sparkles,
  BrainCircuit,
  FileText,
  BriefcaseBusiness,
  Mic,
  Map,
  Heart,
} from "lucide-react";

const platformLinks = [
  { label: "Home", path: "/" },
  { label: "Explore Features", path: "/features" },
  { label: "Jobs", path: "/dashboard/jobs" },
  { label: "Internships", path: "/dashboard/internships" },
  { label: "Hackathons", path: "/dashboard/hackathons" },
];

const careerLinks = [
  {
    label: "Career Assessment",
    path: "/dashboard/career-assessment",
    icon: BrainCircuit,
  },
  {
    label: "Resume Builder",
    path: "/dashboard/resume-builder",
    icon: FileText,
  },
  {
    label: "Learning Roadmap",
    path: "/dashboard/roadmap",
    icon: Map,
  },
  {
    label: "Mock Interview",
    path: "/dashboard/mock-interview",
    icon: Mic,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-background">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-violet-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr] lg:gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <GraduationCap size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Career<span className="text-primary">Sakha</span>
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Your Career. Your Sakha.
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
              From discovering your strengths to preparing for opportunities,
              CareerSakha brings your career journey together in one connected
              workspace.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-medium text-primary">
              <Sparkles size={14} />
              Learn. Prepare. Grow.
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest">
              Platform
            </h3>

            <ul className="space-y-4">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Career tools */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest">
              Career Tools
            </h3>

            <ul className="space-y-4">
              {careerLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Icon size={15} />
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest">
              Your Journey
            </h3>

            <p className="mb-5 text-sm leading-6 text-muted-foreground">
              Take the next step towards a more prepared and confident future.
            </p>

            <div className="space-y-3">
              <Link
                to="/signup"
                className="flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Create Account
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/login"
                className="flex items-center justify-center rounded-xl border border-border px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <BriefcaseBusiness size={14} />
              Built with students in mind
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-border py-7">
          <div className="grid gap-5 text-center sm:grid-cols-2 sm:items-center sm:text-left lg:grid-cols-4">
            <p className="text-xs text-muted-foreground">
              © {currentYear} CareerSakha. All rights reserved.
            </p>

            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground sm:justify-start lg:justify-center">
              Made for student growth with
              <Heart size={13} className="fill-red-500 text-red-500" />
            </p>

            <p className="text-xs text-muted-foreground lg:text-center">
              Your Career. Your Intelligence. Your Future.
            </p>

            <div className="text-xs sm:text-right">
              <p className="font-semibold text-foreground">
                Founded & Created by Akash Gupta
              </p>
              <p className="mt-1 text-muted-foreground">
                The vision behind CareerSakha.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
