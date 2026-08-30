import React, { useState } from "react";
import { motion } from "framer-motion";

import {
  LogIn,
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { loginUser } from "../../services/auth.service";
import toast from "react-hot-toast";
import { useAuthContext } from "../../context/AuthContext";


// =====================================================
// LOGIN PAGE
// =====================================================

function LoginPage() {

  const { login } = useAuthContext();

  const navigate = useNavigate();


  // ===================================================
  // STATE
  // ===================================================

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);


  // ===================================================
  // INPUT CHANGE
  // ===================================================

  const handleInputChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };


  // ===================================================
  // CLEAR FORM
  // ===================================================

  const handleClear = () => {

    setLoginData({
      email: "",
      password: "",
    });

    setError("");

  };


  // ===================================================
  // SUBMIT
  // ===================================================

  const handleFormSubmit = async (event) => {

    event.preventDefault();

    setError("");


    // Validation

    if (
      loginData.email.trim() === "" ||
      loginData.password.trim() === ""
    ) {

      setError("Please enter your email and password.");

      return;
    }


    try {

      setLoading(true);


      const responseData =
        await loginUser(loginData);


      console.log(
        "Login Response:",
        responseData
      );


      toast.success(
        "Login successful!"
      );


      // Save user + token

      login(
        responseData.user,
        responseData.accessToken
      );


      // Clear form

      setLoginData({
        email: "",
        password: "",
      });


      // Dashboard

      navigate("/dashboard");


    } catch (error) {

      console.error(
        "Login Error:",
        error
      );


      const message =
        error?.response?.data?.message ||
        "Login failed. Please check your credentials.";


      setError(message);

      toast.error(message);


    } finally {

      setLoading(false);

    }
  };


  return (

    <main className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-muted/20">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-0 h-96 w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl" />

      </div>


      {/* =================================================
          CONTENT
      ================================================= */}

      <div className="container relative mx-auto flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10 sm:px-6">


        <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">


          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="hidden lg:block"
          >

            {/* Logo */}

            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">

                <GraduationCap
                  size={27}
                  className="text-primary"
                />

              </div>


              <div>

                <div className="text-2xl font-extrabold tracking-tight">

                  Career
                  <span className="text-primary">
                    Sakha
                  </span>

                </div>


                <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">

                  Your Career. Your Sakha.

                </p>

              </div>

            </Link>


            {/* Heading */}

            <h1 className="mt-10 max-w-lg text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">

              Your career journey

              <span className="block text-primary">
                starts here.
              </span>

            </h1>


            <p className="mt-5 max-w-lg text-lg leading-8 text-muted-foreground">

              Sign in to continue building your skills,
              improving your resume and discovering
              opportunities with CareerSakha.

            </p>


            {/* Benefits */}

            <div className="mt-8 space-y-4">

              <Benefit
                text="Build an ATS-friendly resume"
              />

              <Benefit
                text="Discover jobs and internships"
              />

              <Benefit
                text="Prepare with AI-powered tools"
              />

              <Benefit
                text="Track your career progress"
              />

            </div>


            {/* AI Badge */}

            <div className="mt-9 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm shadow-sm">

              <Sparkles
                size={15}
                className="text-primary"
              />

              AI-powered career preparation

            </div>

          </motion.div>


          {/* =================================================
              LOGIN CARD
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
          >

            <Card className="mx-auto w-full max-w-md rounded-3xl border bg-card shadow-xl">


              {/* =================================================
                  HEADER
              ================================================= */}

              <CardHeader className="space-y-4 p-7 pb-4 sm:p-8">

                {/* Icon */}

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">

                  <LogIn
                    size={27}
                    className="text-primary"
                  />

                </div>


                <div className="text-center">

                  <CardTitle className="text-2xl font-bold sm:text-3xl">

                    Welcome Back

                  </CardTitle>


                  <CardDescription className="mt-2 text-sm leading-6">

                    Sign in to continue your
                    CareerSakha journey.

                  </CardDescription>

                </div>

              </CardHeader>


              {/* =================================================
                  FORM
              ================================================= */}

              <CardContent className="p-7 pt-4 sm:p-8 sm:pt-4">

                {/* Error */}

                {error && (

                  <div className="mb-5 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">

                    {error}

                  </div>

                )}


                <form
                  onSubmit={handleFormSubmit}
                  className="space-y-5"
                >


                  {/* EMAIL */}

                  <div className="space-y-2">

                    <Label htmlFor="email">
                      Email Address
                    </Label>


                    <div className="relative">

                      <Mail
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      />


                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={loginData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="h-11 rounded-xl pl-10"
                        autoComplete="email"
                        required
                      />

                    </div>

                  </div>


                  {/* PASSWORD */}

                  <div className="space-y-2">

                    <div className="flex items-center justify-between">

                      <Label htmlFor="password">
                        Password
                      </Label>


                      <button
                        type="button"
                        className="text-xs font-medium text-primary hover:underline"
                        onClick={() => {
                          toast(
                            "Password recovery can be added next."
                          );
                        }}
                      >
                        Forgot password?
                      </button>

                    </div>


                    <div className="relative">

                      <Lock
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      />


                      <Input
                        id="password"
                        name="password"
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        value={loginData.password}
                        onChange={handleInputChange}
                        placeholder="Enter your password"
                        className="h-11 rounded-xl pl-10 pr-10"
                        autoComplete="current-password"
                        required
                      />


                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            (prev) => !prev
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >

                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}

                      </button>

                    </div>

                  </div>


                  {/* LOGIN BUTTON */}

                  <Button
                    type="submit"
                    disabled={loading}
                    size="lg"
                    className="h-11 w-full gap-2 rounded-xl font-semibold"
                  >

                    {loading
                      ? "Signing in..."
                      : "Sign In"}

                    {!loading && (
                      <ArrowRight
                        size={17}
                      />
                    )}

                  </Button>


                  {/* CLEAR */}

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClear}
                    disabled={loading}
                    className="h-11 w-full rounded-xl"
                  >

                    Clear Form

                  </Button>

                </form>

              </CardContent>


              {/* =================================================
                  FOOTER
              ================================================= */}

              <CardFooter className="flex flex-col gap-5 px-7 pb-7 sm:px-8 sm:pb-8">

                <div className="flex w-full items-center gap-3">

                  <div className="h-px flex-1 bg-border" />

                  <span className="text-xs text-muted-foreground">
                    OR
                  </span>

                  <div className="h-px flex-1 bg-border" />

                </div>


                <p className="text-center text-sm text-muted-foreground">

                  Don't have an account?

                  {" "}

                  <Link
                    to="/signup"
                    className="font-semibold text-primary hover:underline"
                  >
                    Create Account
                  </Link>

                </p>

              </CardFooter>

            </Card>

          </motion.div>

        </div>

      </div>

    </main>
  );
}


// =====================================================
// BENEFIT COMPONENT
// =====================================================

function Benefit({ text }) {

  return (

    <div className="flex items-center gap-3">

      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">

        <CheckCircle2
          size={16}
          className="text-primary"
        />

      </div>


      <span className="text-sm font-medium">
        {text}
      </span>

    </div>

  );
}


export default LoginPage;