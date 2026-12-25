
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useTheme } from "next-themes";
import { useAuthContext } from "../../context/AuthContext";

import {
  Sun,
  Moon,
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  BriefcaseBusiness,
  Building2,
  FileText,
  FileSearch,
  Brain,
  Map,
  Mic,
  LogOut,
  LayoutDashboard,
  Sparkles,
  ArrowUpRight,
  Trophy,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";

const opportunityLinks = [
  {
    title: "Jobs",
    description: "Explore career opportunities",
    path: "/dashboard/jobs",
    icon: BriefcaseBusiness,
  },
  {
    title: "Internships",
    description: "Find practical experience",
    path: "/dashboard/internships",
    icon: GraduationCap,
  },
  {
    title: "Hackathons",
    description: "Discover challenges and events",
    path: "/dashboard/hackathons",
    icon: Trophy,
  },
];

const careerLinks = [
  {
    title: "Career Assessment",
    description: "Understand your strengths",
    path: "/dashboard/career-assessment",
    icon: Brain,
  },
  {
    title: "Learning Roadmap",
    description: "Build your learning journey",
    path: "/dashboard/roadmap",
    icon: Map,
  },
  {
    title: "Quiz & Practice",
    description: "Test your knowledge",
    path: "/dashboard/quiz",
    icon: ClipboardCheck,
  },
  {
    title: "Mock Interview",
    description: "Prepare for real interviews",
    path: "/dashboard/mock-interview",
    icon: Mic,
  },
  {
    title: "English Speaking",
    description: "Improve communication skills",
    path: "/dashboard/english-speaking",
    icon: MessageCircle,
  },
];

const resumeLinks = [
  {
    title: "Resume Builder",
    description: "Create a professional resume",
    path: "/dashboard/resume-builder",
    icon: FileText,
  },
  {
    title: "Resume Analyzer",
    description: "Check resume quality and gaps",
    path: "/dashboard/resume-analyzer",
    icon: FileSearch,
  },
];

export default function MyNavbar() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuthContext();

  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname === path ||
        location.pathname.startsWith(`${path}/`);

  const isGroupActive = (items) =>
    items.some((item) => isActive(item.path));

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenMenu(null);
  };

  const toggleMenu = (menu) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleLogout = async () => {
    try {
      await logout();
      closeMenus();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* BRAND */}
        <Link
          to="/"
          onClick={closeMenus}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
            <GraduationCap size={24} />
          </div>

          <div>
            <div className="text-xl font-extrabold tracking-tight">
              Career<span className="text-primary">Sakha</span>
            </div>
            <p className="hidden text-[9px] font-semibold tracking-[0.17em] text-muted-foreground sm:block">
              YOUR CAREER. YOUR SAKHA.
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 xl:flex">
          <NavLink to="/" active={isActive("/")}>
            Home
          </NavLink>

          <NavLink to="/features" active={isActive("/features")}>
            Features
          </NavLink>

          <NavLink
            to="/dashboard/companies"
            active={isActive("/dashboard/companies") || isActive("/dashboard/company")}
          >
            <Building2 size={16} />
            Companies
          </NavLink>

          <DesktopDropdown
            title="Opportunities"
            icon={BriefcaseBusiness}
            items={opportunityLinks}
            active={isGroupActive(opportunityLinks)}
            open={openMenu === "opportunities"}
            onToggle={() => toggleMenu("opportunities")}
            onClose={closeMenus}
          />

          <DesktopDropdown
            title="Career Tools"
            icon={Sparkles}
            items={careerLinks}
            active={isGroupActive(careerLinks)}
            open={openMenu === "career"}
            onToggle={() => toggleMenu("career")}
            onClose={closeMenus}
          />

          <DesktopDropdown
            title="Resume Studio"
            icon={FileText}
            items={resumeLinks}
            active={isGroupActive(resumeLinks)}
            open={openMenu === "resume"}
            onToggle={() => toggleMenu("resume")}
            onClose={closeMenus}
          />
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-10 w-10 rounded-xl"
            aria-label="Toggle color theme"
            title="Change theme"
          >
            {theme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </Button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/dashboard" onClick={closeMenus}>
                <Button className="gap-2 rounded-xl px-4">
                  <LayoutDashboard size={17} />
                  Dashboard
                </Button>
              </Link>

              <Button
                variant="ghost"
                onClick={handleLogout}
                className="gap-2 rounded-xl text-muted-foreground hover:text-destructive"
              >
                <LogOut size={17} />
                Logout
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" onClick={closeMenus}>
                <Button variant="ghost" className="rounded-xl">
                  Login
                </Button>
              </Link>

              <Link to="/signup" onClick={closeMenus}>
                <Button className="gap-2 rounded-xl px-5 shadow-md shadow-primary/20">
                  Get Started
                  <ArrowUpRight size={16} />
                </Button>
              </Link>
            </div>
          )}

          {/* MOBILE MENU BUTTON */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl xl:hidden"
            onClick={() => {
              setMobileOpen((current) => !current);
              setOpenMenu(null);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="border-t border-border bg-background xl:hidden">
          <div className="mx-auto max-h-[calc(100vh-72px)] max-w-[1440px] space-y-2 overflow-y-auto px-4 py-5 sm:px-6">

            <MobileLink to="/" onClick={closeMenus} active={isActive("/")}>
              Home
            </MobileLink>

            <MobileLink
              to="/features"
              onClick={closeMenus}
              active={isActive("/features")}
            >
              Features
            </MobileLink>

            <MobileLink
              to="/dashboard/companies"
              onClick={closeMenus}
              active={isActive("/dashboard/companies")}
              icon={Building2}
            >
              Companies
            </MobileLink>

            <MobileDropdown
              title="Opportunities"
              icon={BriefcaseBusiness}
              items={opportunityLinks}
              open={openMenu === "opportunities"}
              onToggle={() => toggleMenu("opportunities")}
              onClose={closeMenus}
              active={isGroupActive(opportunityLinks)}
            />

            <MobileDropdown
              title="Career Tools"
              icon={Sparkles}
              items={careerLinks}
              open={openMenu === "career"}
              onToggle={() => toggleMenu("career")}
              onClose={closeMenus}
              active={isGroupActive(careerLinks)}
            />

            <MobileDropdown
              title="Resume Studio"
              icon={FileText}
              items={resumeLinks}
              open={openMenu === "resume"}
              onToggle={() => toggleMenu("resume")}
              onClose={closeMenus}
              active={isGroupActive(resumeLinks)}
            />

            {/* MOBILE AUTH */}
            <div className="border-t border-border pt-4">
              {user ? (
                <div className="space-y-2">
                  <Link
                    to="/dashboard"
                    onClick={closeMenus}
                    className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-destructive hover:bg-muted"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link to="/login" onClick={closeMenus}>
                    <Button variant="outline" className="w-full rounded-xl">
                      Login
                    </Button>
                  </Link>

                  <Link to="/signup" onClick={closeMenus}>
                    <Button className="w-full rounded-xl">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

/* DESKTOP DROPDOWN */
function DesktopDropdown({
  title,
  icon: Icon,
  items,
  active,
  open,
  onToggle,
  onClose,
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted ${
          active || open
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground"
        }`}
      >
        <Icon size={16} />
        {title}
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 w-[330px] pt-3">
          <div className="rounded-2xl border border-border bg-card p-3 shadow-2xl">
            <div className="mb-2 px-3 py-2">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {title}
              </p>
              <p className="mt-1 text-sm font-semibold">
                Explore your next step
              </p>
            </div>

            <div className="space-y-1">
              {items.map((item) => {
                const ItemIcon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <ItemIcon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* MOBILE DROPDOWN */
function MobileDropdown({
  title,
  icon: Icon,
  items,
  open,
  onToggle,
  onClose,
  active,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between px-3 py-3 text-sm font-semibold ${
          active ? "text-primary" : "text-foreground"
        }`}
      >
        <span className="flex items-center gap-2">
          <Icon size={17} />
          {title}
        </span>

        <ChevronDown
          size={17}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="space-y-1 border-t border-border bg-muted/30 p-2">
          {items.map((item) => {
            const ItemIcon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-muted"
              >
                <ItemIcon size={17} className="text-primary" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* SIMPLE NAV LINK */
function NavLink({ to, active, children }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
        active
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

/* MOBILE NAV LINK */
function MobileLink({ to, onClick, active, icon: Icon, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
        active
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-primary"
      }`}
    >
      {Icon && <Icon size={17} />}
      {children}
    </Link>
  );
}
