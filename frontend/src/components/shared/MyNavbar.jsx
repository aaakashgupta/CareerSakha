import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useTheme } from "next-themes";

import {
  Sun,
  Moon,
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  BriefcaseBusiness,
  FileText,
  FileSearch,
  Brain,
  Map,
  Mic,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

import { useAuthContext } from "../../context/AuthContext";


function MyNavbar() {
  const { theme, setTheme } = useTheme();

  const { user, logout } = useAuthContext();

  const navigate = useNavigate();

  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);

  const [toolsOpen, setToolsOpen] = useState(false);


  // =====================================================
  // THEME
  // =====================================================

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    logout();

    setMobileOpen(false);

    navigate("/login");
  };


  // =====================================================
  // ACTIVE LINK
  // =====================================================

  const isActive = (path) => {
    return location.pathname === path;
  };


  // =====================================================
  // CAREER TOOLS
  // =====================================================

  const careerTools = [
    {
      title: "Resume Builder",
      description: "Create an ATS-friendly resume",
      icon: FileText,
      path: "/dashboard/resume-builder",
    },

    {
      title: "Resume Analyzer",
      description: "Check your resume & ATS score",
      icon: FileSearch,
      path: "/dashboard/resume-analyzer",
    },

    {
      title: "Career Assessment",
      description: "Discover your career direction",
      icon: Brain,
      path: "/dashboard/career-assessment",
    },

    {
      title: "Learning Roadmap",
      description: "Build your personalized roadmap",
      icon: Map,
      path: "/dashboard/roadmap",
    },

    {
      title: "Mock Interview",
      description: "Practice interviews with AI",
      icon: Mic,
      path: "/dashboard/mock-interview",
    },
  ];


  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">

      {/* =================================================
          DESKTOP / MAIN NAVBAR
      ================================================= */}

      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">


        {/* =================================================
            LOGO
        ================================================= */}

        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5"
        >

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">

            <GraduationCap
              size={22}
              className="text-primary"
            />

          </div>


          <div className="flex flex-col">

            <span className="text-lg font-extrabold leading-none tracking-tight">

              Career<span className="text-primary">Sakha</span>

            </span>

            <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-widest text-muted-foreground sm:block">

              Your Career. Your Sakha.

            </span>

          </div>

        </Link>


        {/* =================================================
            DESKTOP NAVIGATION
        ================================================= */}

        <div className="hidden items-center gap-1 lg:flex">


          {/* HOME */}

          <NavLink
            to="/"
            active={isActive("/")}
          >
            Home
          </NavLink>


          {/* FEATURES */}

          <NavLink
            to="/features"
            active={isActive("/features")}
          >
            Features
          </NavLink>


          {/* JOBS */}

          <NavLink
            to="/dashboard/jobs"
            active={location.pathname.startsWith("/dashboard/jobs")}
          >
            <BriefcaseBusiness size={16} />

            Jobs
          </NavLink>


          {/* INTERNSHIPS */}

          <NavLink
            to="/dashboard/internships"
            active={location.pathname.startsWith(
              "/dashboard/internships"
            )}
          >
            Internships
          </NavLink>


          {/* =================================================
              CAREER TOOLS DROPDOWN
          ================================================= */}

          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >

            <button
              type="button"
              onClick={() =>
                setToolsOpen((prev) => !prev)
              }
              className={`
                flex
                items-center
                gap-1.5
                rounded-lg
                px-3
                py-2
                text-sm
                font-medium
                transition-colors
                hover:bg-muted
                hover:text-primary
                ${
                  toolsOpen
                    ? "bg-muted text-primary"
                    : ""
                }
              `}
            >

              Career Tools

              <ChevronDown
                size={15}
                className={`transition-transform ${
                  toolsOpen
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>


            {/* DROPDOWN */}

            {toolsOpen && (

              <div className="absolute right-0 top-full w-[340px] pt-3">

                <div className="rounded-2xl border bg-card p-2 shadow-2xl">

                  <div className="px-3 py-2">

                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">

                      Career Tools

                    </p>

                  </div>


                  <div className="space-y-1">

                    {careerTools.map(
                      ({
                        title,
                        description,
                        icon: Icon,
                        path,
                      }) => (

                        <Link
                          key={title}
                          to={path}
                          onClick={() =>
                            setToolsOpen(false)
                          }
                          className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                        >

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">

                            <Icon
                              size={18}
                              className="text-primary"
                            />

                          </div>


                          <div className="min-w-0">

                            <p className="text-sm font-semibold group-hover:text-primary">

                              {title}

                            </p>

                            <p className="mt-0.5 text-xs text-muted-foreground">

                              {description}

                            </p>

                          </div>

                        </Link>

                      )
                    )}

                  </div>

                </div>

              </div>

            )}

          </div>

        </div>


        {/* =================================================
            RIGHT ACTIONS
        ================================================= */}

        <div className="flex items-center gap-2">


          {/* THEME */}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl"
            aria-label="Toggle theme"
          >

            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}

          </Button>


          {/* =================================================
              LOGGED IN
          ================================================= */}

          {user ? (

            <div className="hidden items-center gap-2 sm:flex">

              <Link to="/dashboard">

                <Button
                  variant="outline"
                  className="gap-2 rounded-xl"
                >

                  <LayoutDashboard size={16} />

                  Dashboard

                </Button>

              </Link>


              <Button
                variant="ghost"
                onClick={handleLogout}
                className="gap-2 rounded-xl text-muted-foreground hover:text-destructive"
              >

                <LogOut size={16} />

                Logout

              </Button>

            </div>

          ) : (

            /* =================================================
                LOGGED OUT
            ================================================= */

            <div className="hidden items-center gap-2 sm:flex">

              <Link to="/login">

                <Button
                  variant="ghost"
                  className="rounded-xl"
                >

                  Login

                </Button>

              </Link>


              <Link to="/signup">

                <Button
                  className="rounded-xl px-5"
                >

                  Get Started

                  <span className="ml-1">
                    →
                  </span>

                </Button>

              </Link>

            </div>

          )}


          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}

          <Button
            variant="outline"
            size="icon"
            className="rounded-xl lg:hidden"
            onClick={() =>
              setMobileOpen((prev) => !prev)
            }
            aria-label="Toggle menu"
          >

            {mobileOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}

          </Button>

        </div>

      </div>


      {/* =================================================
          MOBILE MENU
      ================================================= */}

      {mobileOpen && (

        <div className="border-t bg-background lg:hidden">

          <div className="container mx-auto space-y-2 px-4 py-4 sm:px-6">


            <MobileLink
              to="/"
              onClick={() =>
                setMobileOpen(false)
              }
            >
              Home
            </MobileLink>


            <MobileLink
              to="/features"
              onClick={() =>
                setMobileOpen(false)
              }
            >
              Features
            </MobileLink>


            <MobileLink
              to="/dashboard/jobs"
              onClick={() =>
                setMobileOpen(false)
              }
            >
              <BriefcaseBusiness size={17} />
              Jobs
            </MobileLink>


            <MobileLink
              to="/dashboard/internships"
              onClick={() =>
                setMobileOpen(false)
              }
            >
              <GraduationCap size={17} />
              Internships
            </MobileLink>


            {/* MOBILE CAREER TOOLS */}

            <div className="rounded-xl border bg-muted/30 p-2">

              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">

                Career Tools

              </div>


              {careerTools.map(
                ({
                  title,
                  icon: Icon,
                  path,
                }) => (

                  <Link
                    key={title}
                    to={path}
                    onClick={() =>
                      setMobileOpen(false)
                    }
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-muted"
                  >

                    <Icon
                      size={17}
                      className="text-primary"
                    />

                    {title}

                  </Link>

                )
              )}

            </div>


            {/* MOBILE AUTH */}

            <div className="border-t pt-3">

              {user ? (

                <>

                  <Link
                    to="/dashboard"
                    onClick={() =>
                      setMobileOpen(false)
                    }
                    className="mb-2 flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                  >

                    <LayoutDashboard size={17} />

                    Dashboard

                  </Link>


                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-destructive hover:bg-muted"
                  >

                    <LogOut size={17} />

                    Logout

                  </button>

                </>

              ) : (

                <div className="grid grid-cols-2 gap-2">

                  <Link
                    to="/login"
                    onClick={() =>
                      setMobileOpen(false)
                    }
                  >

                    <Button
                      variant="outline"
                      className="w-full rounded-xl"
                    >

                      Login

                    </Button>

                  </Link>


                  <Link
                    to="/signup"
                    onClick={() =>
                      setMobileOpen(false)
                    }
                  >

                    <Button
                      className="w-full rounded-xl"
                    >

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


// =====================================================
// DESKTOP NAV LINK
// =====================================================

function NavLink({
  to,
  active,
  children,
}) {

  return (

    <Link
      to={to}
      className={`
        flex
        items-center
        gap-1.5
        rounded-lg
        px-3
        py-2
        text-sm
        font-medium
        transition-colors
        ${
          active
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-primary"
        }
      `}
    >

      {children}

    </Link>
  );
}


// =====================================================
// MOBILE LINK
// =====================================================

function MobileLink({
  to,
  onClick,
  children,
}) {

  return (

    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium hover:bg-muted hover:text-primary"
    >

      {children}

    </Link>

  );
}


export default MyNavbar;