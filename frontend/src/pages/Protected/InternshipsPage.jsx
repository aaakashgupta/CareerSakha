
import React, { useMemo, useState, useEffect } from "react";

import InternshipSearchBar from "@/components/internships/InternshipSearchBar";
import InternshipFilters from "@/components/internships/InternshipFilters";
import InternshipCard from "@/components/internships/InternshipCard";
import FeaturedInternships from "@/components/internships/FeaturedInternships";
import SavedInternships from "@/components/internships/SavedInternships";

import internshipData from "../../data/internshipData";

import {
  BriefcaseBusiness,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Clock3,
  AlertCircle,
  ArrowUpDown,
  X,
  LocateFixed,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const STORAGE_KEYS = {
  saved: "savedInternships",
  applications: "careerSakhaInternshipApplications",
};

const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getLocationText = (location) => {
  if (typeof location === "string") return location;

  if (location && typeof location === "object") {
    return (
      location.city ||
      location.name ||
      location.address ||
      [location.city, location.state].filter(Boolean).join(", ") ||
      "Location not specified"
    );
  }

  return "Location not specified";
};

const getCoordinates = (internship) => {
  const location = internship.location;

  const coordinates =
    internship.coordinates ||
    internship.locationCoordinates ||
    (location && typeof location === "object"
      ? location.coordinates
      : null);

  if (Array.isArray(coordinates) && coordinates.length >= 2) {
    const [lng, lat] = coordinates;

    if (
      Number.isFinite(Number(lat)) &&
      Number.isFinite(Number(lng))
    ) {
      return {
        lat: Number(lat),
        lng: Number(lng),
      };
    }
  }

  const lat =
    internship.latitude ??
    internship.lat ??
    (location && typeof location === "object"
      ? location.latitude ?? location.lat
      : null);

  const lng =
    internship.longitude ??
    internship.lng ??
    (location && typeof location === "object"
      ? location.longitude ?? location.lng
      : null);

  if (
    lat !== null &&
    lat !== undefined &&
    lng !== null &&
    lng !== undefined &&
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng))
  ) {
    return {
      lat: Number(lat),
      lng: Number(lng),
    };
  }

  return null;
};

const isValidCoordinate = (coordinates) =>
  Boolean(
    coordinates &&
    Number.isFinite(coordinates.lat) &&
    Number.isFinite(coordinates.lng) &&
    coordinates.lat >= -90 &&
    coordinates.lat <= 90 &&
    coordinates.lng >= -180 &&
    coordinates.lng <= 180
  );

const getDistanceKm = (first, second) => {
  const toRadians = (value) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRadians(second.lat - first.lat);
  const dLng = toRadians(second.lng - first.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(first.lat)) *
      Math.cos(toRadians(second.lat)) *
      Math.sin(dLng / 2) ** 2;

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
};

const getVerificationStatus = (internship) => {
  const status = String(
    internship.verificationStatus ||
      internship.status ||
      "pending"
  ).toLowerCase();

  if (
    status.includes("expired") ||
    (internship.deadline &&
      !Number.isNaN(new Date(internship.deadline).getTime()) &&
      new Date(internship.deadline).getTime() < Date.now())
  ) {
    return "expired";
  }

  if (
    status.includes("verified") &&
    !status.includes("unverified")
  ) {
    return "verified";
  }

  return "pending";
};

const getWorkMode = (internship) => {
  const value = String(
    internship.workMode ||
      internship.workType ||
      internship.mode ||
      ""
  ).toLowerCase();

  if (
    value.includes("remote") ||
    value.includes("work from home") ||
    value === "wfh"
  ) {
    return "remote";
  }

  if (value.includes("hybrid")) return "hybrid";

  if (
    value.includes("office") ||
    value.includes("onsite") ||
    value.includes("on-site")
  ) {
    return "onsite";
  }

  return "unspecified";
};

const getStipendMonthly = (internship) => {
  if (
    typeof internship.stipendMin === "number" &&
    typeof internship.stipendMax === "number"
  ) {
    return (internship.stipendMin + internship.stipendMax) / 2;
  }

  if (typeof internship.stipendAmount === "number") {
    const unit = String(
      internship.stipendUnit || "monthly"
    ).toLowerCase();

    if (unit.includes("lpa") || unit.includes("annual")) {
      return internship.stipendAmount / 12;
    }

    if (unit.includes("hour")) return null;

    return internship.stipendAmount;
  }

  const stipend = String(
    internship.stipend || ""
  ).toLowerCase();

  if (
    !stipend ||
    stipend.includes("unpaid") ||
    stipend.includes("not disclosed") ||
    stipend.includes("not specified") ||
    stipend.includes("negotiable")
  ) {
    return null;
  }

  const match = stipend
    .replace(/,/g, "")
    .match(/(\d+(?:\.\d+)?)/);

  if (!match) return null;

  const amount = Number(match[1]);

  if (
    stipend.includes("lpa") ||
    stipend.includes("per annum") ||
    stipend.includes("annual")
  ) {
    return (amount * 100000) / 12;
  }

  if (stipend.includes("hour")) return null;

  if (stipend.includes("k")) return amount * 1000;

  return amount;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not specified";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const normalizeSavedInternships = (savedItems, allInternships) => {
  if (!Array.isArray(savedItems)) return [];

  return savedItems
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") {
        return allInternships.find(
          (internship) => String(internship.id) === String(item)
        );
      }

      if (item && typeof item === "object") {
        const matchingInternship = allInternships.find(
          (internship) =>
            String(internship.id) === String(item.id)
        );

        return matchingInternship
          ? { ...matchingInternship, ...item }
          : item;
      }

      return null;
    })
    .filter(Boolean)
    .filter(
      (item, index, array) =>
        array.findIndex(
          (other) => String(other.id) === String(item.id)
        ) === index
    );
};

const InternshipsPage = () => {
  const [activeTab, setActiveTab] = useState("all");

  const [searchTerm, setSearchTerm] = useState("");

  const [location, setLocation] = useState("all");
  const [internshipType, setInternshipType] = useState("all");
  const [duration, setDuration] = useState("all");
  const [stipend, setStipend] = useState("all");

  const [workMode, setWorkMode] = useState("all");
  const [verification, setVerification] = useState("all");
  const [locationScope, setLocationScope] = useState("all");

  const [showAdvancedFilters, setShowAdvancedFilters] =
    useState(false);

  const [sortBy, setSortBy] = useState("latest");

  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const [radius, setRadius] = useState(100);

  const [savedInternships, setSavedInternships] = useState(() =>
    normalizeSavedInternships(
      safeRead(STORAGE_KEYS.saved, []),
      internshipData
    )
  );

  const [applications, setApplications] = useState(() =>
    safeRead(STORAGE_KEYS.applications, [])
  );

  const [toast, setToast] = useState("");

  // Persist saved internships.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.saved,
      JSON.stringify(savedInternships)
    );

    window.dispatchEvent(
      new Event("savedInternshipsUpdated")
    );
  }, [savedInternships]);

  // Persist application tracker.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.applications,
      JSON.stringify(applications)
    );
  }, [applications]);

  // Sync saved internships with other components.
  useEffect(() => {
    const syncSavedInternships = () => {
      const latest = normalizeSavedInternships(
        safeRead(STORAGE_KEYS.saved, []),
        internshipData
      );

      setSavedInternships(latest);
    };

    window.addEventListener(
      "savedInternshipsUpdated",
      syncSavedInternships
    );

    window.addEventListener("storage", syncSavedInternships);

    return () => {
      window.removeEventListener(
        "savedInternshipsUpdated",
        syncSavedInternships
      );

      window.removeEventListener(
        "storage",
        syncSavedInternships
      );
    };
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2800);

    return () => clearTimeout(timer);
  }, [toast]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(
        "Your browser does not support location detection."
      );
      return;
    }

    setLocationLoading(true);
    setLocationMessage("Detecting your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });

        setLocationScope("nearby");
        setLocationLoading(false);

        setLocationMessage(
          "Location detected. Showing listings with available coordinates."
        );
      },
      (error) => {
        setLocationLoading(false);

        const message =
          error.code === 1
            ? "Location permission denied. You can still search by city."
            : "Unable to detect location. Please try again.";

        setLocationMessage(message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("all");
    setInternshipType("all");
    setDuration("all");
    setStipend("all");
    setWorkMode("all");
    setVerification("all");
    setLocationScope("all");
    setSortBy("latest");
    setRadius(100);
    setLocationMessage("");
  };

  const toggleSave = (internship) => {
    const alreadySaved = savedInternships.some(
      (item) => String(item.id) === String(internship.id)
    );

    setSavedInternships((previous) =>
      alreadySaved
        ? previous.filter(
            (item) => String(item.id) !== String(internship.id)
          )
        : [internship, ...previous]
    );

    setToast(
      alreadySaved
        ? "Internship removed from saved list."
        : "Internship saved successfully."
    );
  };

  const saveApplication = (internship, status = "Applied") => {
    setApplications((previous) => {
      const existing = previous.find(
        (item) => String(item.id) === String(internship.id)
      );

      if (existing) {
        return previous.map((item) =>
          String(item.id) === String(internship.id)
            ? {
                ...item,
                status,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
      }

      return [
        {
          id: internship.id,
          company: internship.company,
          role: internship.role,
          status,
          appliedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...previous,
      ];
    });

    setToast("Application status updated.");
  };

  const normalizedInternships = useMemo(() => {
    return internshipData.map((internship) => ({
      ...internship,
      locationText: getLocationText(internship.location),
      verificationStatus: getVerificationStatus(internship),
      normalizedWorkMode: getWorkMode(internship),
      coordinates: getCoordinates(internship),
      monthlyStipend: getStipendMonthly(internship),
    }));
  }, []);

  const filteredInternships = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    let result = normalizedInternships.filter((internship) => {
      const company = String(internship.company || "").toLowerCase();
      const role = String(internship.role || "").toLowerCase();

      const description = String(
        internship.description || ""
      ).toLowerCase();

      const skills = Array.isArray(internship.skills)
        ? internship.skills
        : [];

      const matchesSearch =
        !search ||
        company.includes(search) ||
        role.includes(search) ||
        description.includes(search) ||
        skills.some((skill) =>
          String(skill).toLowerCase().includes(search)
        );

      const locationText = internship.locationText.toLowerCase();

      const matchesCity =
        location === "all" ||
        locationText.includes(location.toLowerCase()) ||
        (location === "Remote" &&
          internship.normalizedWorkMode === "remote");

      const selectedType = internshipType.toLowerCase();

      const matchesType =
        internshipType === "all" ||
        String(internship.type || "").toLowerCase() === selectedType ||
        String(internship.internshipType || "").toLowerCase() ===
          selectedType ||
        internship.normalizedWorkMode ===
          (selectedType === "on-site" ? "onsite" : selectedType);

      const matchesDuration =
        duration === "all" ||
        String(internship.duration || "").toLowerCase() ===
          duration.toLowerCase();

      const stipendValue = internship.monthlyStipend;

      let matchesStipend = true;

      if (stipend !== "all") {
        if (stipendValue === null) {
          matchesStipend = false;
        } else if (stipend === "0-20") {
          matchesStipend =
            stipendValue >= 0 && stipendValue < 20000;
        } else if (stipend === "20-30") {
          matchesStipend =
            stipendValue >= 20000 && stipendValue < 30000;
        } else if (stipend === "30-40") {
          matchesStipend =
            stipendValue >= 30000 && stipendValue < 40000;
        } else if (stipend === "40+") {
          matchesStipend = stipendValue >= 40000;
        }
      }

      const matchesWorkMode =
        workMode === "all" ||
        internship.normalizedWorkMode === workMode;

      const matchesVerification =
        verification === "all" ||
        internship.verificationStatus === verification;

      const matchesLocationScope =
        locationScope === "all" ||
        (locationScope === "remote" &&
          internship.normalizedWorkMode === "remote") ||
        (locationScope === "nearby" &&
          Boolean(userLocation) &&
          isValidCoordinate(internship.coordinates)) ||
        (locationScope === "all-india" &&
          String(internship.scope || "all-india").toLowerCase() !==
            "remote");

      let matchesDistance = true;

      if (locationScope === "nearby") {
        if (
          !userLocation ||
          !isValidCoordinate(internship.coordinates)
        ) {
          matchesDistance = false;
        } else {
          matchesDistance =
            getDistanceKm(userLocation, internship.coordinates) <=
            radius;
        }
      }

      return (
        matchesSearch &&
        matchesCity &&
        matchesType &&
        matchesDuration &&
        matchesStipend &&
        matchesWorkMode &&
        matchesVerification &&
        matchesLocationScope &&
        matchesDistance
      );
    });

    if (sortBy === "stipend-high") {
      result.sort(
        (a, b) =>
          (b.monthlyStipend ?? -1) -
          (a.monthlyStipend ?? -1)
      );
    }

    if (sortBy === "stipend-low") {
      result.sort((a, b) => {
        if (a.monthlyStipend === null) return 1;
        if (b.monthlyStipend === null) return -1;

        return a.monthlyStipend - b.monthlyStipend;
      });
    }

    if (sortBy === "latest") {
      result.sort((a, b) => {
        const dateA = new Date(
          a.postedAt || a.createdAt || a.publishedAt || 0
        ).getTime();

        const dateB = new Date(
          b.postedAt || b.createdAt || b.publishedAt || 0
        ).getTime();

        return dateB - dateA;
      });
    }

    return result;
  }, [
    normalizedInternships,
    searchTerm,
    location,
    internshipType,
    duration,
    stipend,
    workMode,
    verification,
    locationScope,
    userLocation,
    radius,
    sortBy,
  ]);

  const verifiedCount = normalizedInternships.filter(
    (internship) =>
      internship.verificationStatus === "verified"
  ).length;

  const activeApplications = applications.filter(
    (item) => item.status !== "Rejected"
  ).length;

  const hasActiveFilters = Boolean(
    searchTerm ||
    location !== "all" ||
    internshipType !== "all" ||
    duration !== "all" ||
    stipend !== "all" ||
    workMode !== "all" ||
    verification !== "all" ||
    locationScope !== "all"
  );

  return (
    <div className="relative min-h-screen space-y-8 pb-12">

      {/* TOAST */}
      {toast && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-3 rounded-xl border bg-background px-5 py-3 shadow-xl">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <span className="text-sm font-medium">{toast}</span>
          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-violet-600/10 via-background to-blue-500/10 p-6 md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 text-xs font-semibold">
              <Sparkles className="h-4 w-4 text-violet-500" />
              CAREERSAKHA INTERNSHIP INTELLIGENCE
            </div>

            <h1 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
              Find the right internship.
              <span className="block text-violet-600">
                Build your future.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
              Discover internship opportunities, explore career
              paths and find practical experience that helps you
              grow your skills.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  setActiveTab("all");
                  document
                    .getElementById("internship-search")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-xl"
              >
                <Search className="mr-2 h-4 w-4" />
                Explore Internships
              </Button>

              <Button
                variant="outline"
                onClick={() => setActiveTab("saved")}
                className="rounded-xl"
              >
                <Heart className="mr-2 h-4 w-4" />
                Saved Opportunities
              </Button>
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full border bg-background/80 shadow-xl">
              <div className="absolute inset-4 rounded-full border border-dashed border-violet-400/50" />
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-violet-600 text-white shadow-lg">
                <GraduationCap size={58} />
              </div>
              <div className="absolute -right-3 top-5 rounded-xl border bg-background p-3 shadow-lg">
                <BriefcaseBusiness className="h-6 w-6 text-violet-500" />
              </div>
              <div className="absolute -bottom-2 -left-4 rounded-xl border bg-background p-3 shadow-lg">
                <Sparkles className="h-6 w-6 text-amber-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Internship Listings",
            value: normalizedInternships.length,
            icon: BriefcaseBusiness,
            color: "text-violet-500",
          },
          {
            label: "Saved Internships",
            value: savedInternships.length,
            icon: Heart,
            color: "text-rose-500",
          },
          {
            label: "Verified Listings",
            value: verifiedCount,
            icon: ShieldCheck,
            color: "text-emerald-500",
          },
          {
            label: "Applications Tracked",
            value: activeApplications,
            icon: Clock3,
            color: "text-blue-500",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold">
                    {stat.value}
                  </h3>
                </div>

                <div className="rounded-xl bg-muted p-3">
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* TABS */}
      <div className="flex flex-wrap gap-3 border-b pb-4">
        <Button
          type="button"
          variant={activeTab === "all" ? "default" : "outline"}
          onClick={() => setActiveTab("all")}
          className="rounded-xl"
        >
          <BriefcaseBusiness className="mr-2 h-4 w-4" />
          All Internships
          <span className="ml-2 rounded-md bg-background/20 px-2 py-0.5 text-xs">
            {normalizedInternships.length}
          </span>
        </Button>

        <Button
          type="button"
          variant={activeTab === "saved" ? "default" : "outline"}
          onClick={() => setActiveTab("saved")}
          className="rounded-xl"
        >
          <Heart
            className={`mr-2 h-4 w-4 ${
              activeTab === "saved" ? "fill-current" : ""
            }`}
          />
          Saved
          <span className="ml-2 rounded-md bg-background/20 px-2 py-0.5 text-xs">
            {savedInternships.length}
          </span>
        </Button>

        <Button
          type="button"
          variant={
            activeTab === "applications" ? "default" : "outline"
          }
          onClick={() => setActiveTab("applications")}
          className="rounded-xl"
        >
          <Clock3 className="mr-2 h-4 w-4" />
          My Applications
          <span className="ml-2 rounded-md bg-background/20 px-2 py-0.5 text-xs">
            {applications.length}
          </span>
        </Button>
      </div>

      {/* ALL INTERNSHIPS */}
      {activeTab === "all" && (
        <div className="space-y-9">

          <FeaturedInternships internships={internshipData} />

          {/* SEARCH */}
          <section id="internship-search" className="space-y-4">
            <div>
              <h2 className="text-xl font-bold md:text-2xl">
                Discover opportunities
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Search by company, role or skills.
              </p>
            </div>

            <InternshipSearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          </section>

          {/* LOCATION */}
          <section className="rounded-2xl border bg-card p-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-violet-500/10 p-3">
                  <MapPin className="h-6 w-6 text-violet-500" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Find internships near you
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Use your location to filter opportunities within
                    your selected radius.
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={detectLocation}
                disabled={locationLoading}
                className="rounded-xl"
              >
                <LocateFixed className="mr-2 h-4 w-4" />
                {locationLoading
                  ? "Detecting..."
                  : "Detect My Location"}
              </Button>
            </div>

            {locationMessage && (
              <p className="mt-4 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
                {locationMessage}
              </p>
            )}

            {userLocation && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium">
                  Search radius:
                </span>

                <select
                  value={radius}
                  onChange={(event) =>
                    setRadius(Number(event.target.value))
                  }
                  className="rounded-lg border bg-background px-3 py-2 text-sm"
                >
                  <option value={10}>10 km</option>
                  <option value={25}>25 km</option>
                  <option value={50}>50 km</option>
                  <option value={100}>100 km</option>
                </select>
              </div>
            )}
          </section>

          {/* FILTERS */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">
                  Refine your search
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Filter internships based on your preferences.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setShowAdvancedFilters((previous) => !previous)
                }
                className="rounded-xl"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {showAdvancedFilters ? "Hide Filters" : "More Filters"}
              </Button>
            </div>

            <InternshipFilters
              location={location}
              setLocation={setLocation}
              internshipType={internshipType}
              setInternshipType={setInternshipType}
              duration={duration}
              setDuration={setDuration}
              stipend={stipend}
              setStipend={setStipend}
            />

            {showAdvancedFilters && (
              <div className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Work Mode
                  </label>
                  <select
                    value={workMode}
                    onChange={(event) => setWorkMode(event.target.value)}
                    className="w-full rounded-xl border bg-background px-3 py-2.5 text-sm"
                  >
                    <option value="all">All Work Modes</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="onsite">On-site</option>
                    <option value="unspecified">Not specified</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Location Scope
                  </label>
                  <select
                    value={locationScope}
                    onChange={(event) =>
                      setLocationScope(event.target.value)
                    }
                    className="w-full rounded-xl border bg-background px-3 py-2.5 text-sm"
                  >
                    <option value="all">All Locations</option>
                    <option value="nearby">Nearby</option>
                    <option value="all-india">All India</option>
                    <option value="remote">Remote Only</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Verification Status
                  </label>
                  <select
                    value={verification}
                    onChange={(event) =>
                      setVerification(event.target.value)
                    }
                    className="w-full rounded-xl border bg-background px-3 py-2.5 text-sm"
                  >
                    <option value="all">All Statuses</option>
                    <option value="verified">Verified</option>
                    <option value="pending">Verification Pending</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>
            )}
          </section>

          {/* RESULTS */}
          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  Internship opportunities
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {filteredInternships.length} matching{" "}
                  {filteredInternships.length === 1
                    ? "internship"
                    : "internships"}
                  {locationScope === "nearby" &&
                    " within your selected radius"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-muted-foreground" />

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="rounded-xl border bg-background px-3 py-2.5 text-sm"
                >
                  <option value="latest">Latest First</option>
                  <option value="stipend-high">
                    Stipend: High to Low
                  </option>
                  <option value="stipend-low">
                    Stipend: Low to High
                  </option>
                </select>

                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={clearFilters}
                    className="rounded-xl"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Clear All
                  </Button>
                )}
              </div>
            </div>

            {locationScope === "nearby" &&
              userLocation &&
              filteredInternships.length === 0 && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground">
                  <AlertCircle className="mr-2 inline h-4 w-4 text-amber-500" />
                  No matching nearby listings with usable coordinates.
                  The current dataset may not contain coordinates for
                  these opportunities.
                </div>
              )}

            {locationScope === "nearby" &&
              !userLocation && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm text-muted-foreground">
                  <AlertCircle className="mr-2 inline h-4 w-4 text-amber-500" />
                  Detect your location first to use the Nearby filter.
                </div>
              )}

            {filteredInternships.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredInternships.map((internship) => {
                  const isSaved = savedInternships.some(
                    (item) =>
                      String(item.id) === String(internship.id)
                  );

                  return (
                    <div key={internship.id} className="relative">
                      <InternshipCard internship={internship} />

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                            internship.verificationStatus === "verified"
                              ? "bg-emerald-500/10 text-emerald-600"
                              : internship.verificationStatus === "expired"
                              ? "bg-red-500/10 text-red-600"
                              : "bg-amber-500/10 text-amber-600"
                          }`}
                        >
                          {internship.verificationStatus === "verified" ? (
                            <ShieldCheck className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}

                          {internship.verificationStatus === "verified"
                            ? "Verified"
                            : internship.verificationStatus === "expired"
                            ? "Expired"
                            : "Verification Pending"}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleSave(internship)}
                          className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-muted"
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              isSaved
                                ? "fill-rose-500 text-rose-500"
                                : ""
                            }`}
                          />
                          {isSaved ? "Saved" : "Save"}
                        </button>
                      </div>

                      {internship.listingType === "preview" && (
                        <p className="mt-2 rounded-lg bg-amber-500/5 px-3 py-2 text-xs text-muted-foreground">
                          <AlertCircle className="mr-1 inline h-3.5 w-3.5 text-amber-500" />
                          Company role preview. This is not a confirmed
                          active vacancy.
                        </p>
                      )}

                      {internship.lastVerifiedAt && (
                        <p className="mt-2 px-1 text-xs text-muted-foreground">
                          Last verified:{" "}
                          {formatDate(internship.lastVerifiedAt)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed py-16 text-center">
                <BriefcaseBusiness className="mx-auto mb-4 h-14 w-14 text-muted-foreground" />

                <h3 className="text-xl font-bold">
                  No Internships Found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Try changing your search term or filters to discover
                  more opportunities.
                </p>

                <Button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
            )}
          </section>

          {/* OPPORTUNITY TRANSPARENCY */}
          <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.04] via-background to-blue-500/[0.04] p-4 sm:p-6">
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold tracking-tight">
                    Opportunity Transparency
                  </h3>

                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-600">
                    Important Information
                  </span>
                </div>

                <p className="mt-2 max-w-4xl break-words text-sm leading-6 text-muted-foreground">
                  CareerSakha currently displays internship listings
                  from its frontend dataset. These listings are not
                  automatically refreshed or independently verified.
                  Before applying, always check the company's official
                  careers page for the active vacancy, eligibility,
                  stipend and application deadline.
                </p>

                <div className="mt-4 flex min-w-0 items-start gap-2 rounded-xl bg-muted/60 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

                  <p className="min-w-0 flex-1 break-words text-xs leading-5 text-muted-foreground">
                    A Verification Pending label means CareerSakha
                    has not yet independently verified that listing.
                    A listing should only be marked Verified after
                    checking its official source.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SAVED INTERNSHIPS */}
      {activeTab === "saved" && (
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold">
              Your Saved Internships
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Opportunities you have bookmarked for later.
            </p>
          </div>

          <SavedInternships />
        </section>
      )}

      {/* APPLICATION TRACKER */}
      {activeTab === "applications" && (
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold">
              My Internship Applications
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track the application status you record on this device.
            </p>
          </div>

          {applications.length > 0 ? (
            <div className="overflow-hidden rounded-2xl border">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-muted/60">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Role</th>
                      <th className="px-5 py-4 font-semibold">Company</th>
                      <th className="px-5 py-4 font-semibold">Applied</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 font-semibold">Update</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applications.map((application) => (
                      <tr key={application.id} className="border-t">
                        <td className="px-5 py-4 font-medium">
                          {application.role}
                        </td>

                        <td className="px-5 py-4">
                          {application.company}
                        </td>

                        <td className="px-5 py-4 text-muted-foreground">
                          {formatDate(application.appliedAt)}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600">
                            {application.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <select
                            value={application.status}
                            onChange={(event) => {
                              const internship = normalizedInternships.find(
                                (item) =>
                                  String(item.id) ===
                                  String(application.id)
                              );

                              if (internship) {
                                saveApplication(
                                  internship,
                                  event.target.value
                                );
                              } else {
                                setApplications((previous) =>
                                  previous.map((item) =>
                                    String(item.id) ===
                                    String(application.id)
                                      ? {
                                          ...item,
                                          status: event.target.value,
                                          updatedAt: new Date().toISOString(),
                                        }
                                      : item
                                  )
                                );
                              }
                            }}
                            className="rounded-lg border bg-background px-2 py-1.5 text-xs"
                          >
                            <option>Applied</option>
                            <option>Assessment</option>
                            <option>Interview</option>
                            <option>Selected</option>
                            <option>Rejected</option>
                            <option>On Hold</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed py-16 text-center">
              <Clock3 className="mx-auto mb-4 h-14 w-14 text-muted-foreground" />

              <h3 className="text-xl font-bold">
                No Applications Tracked Yet
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Your application records will appear here after you
                add an internship to your tracker.
              </p>

              <Button
                type="button"
                onClick={() => setActiveTab("all")}
                className="mt-5 rounded-xl"
              >
                Explore Internships
              </Button>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            Application tracking is currently stored in your browser.
            It is not yet synced with your CareerSakha account.
          </p>
        </section>
      )}
    </div>
  );
};

export default InternshipsPage;
