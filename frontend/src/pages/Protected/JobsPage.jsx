
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Heart,
  Search,
  MapPin,
  SlidersHorizontal,
  ChevronDown,
  Clock3,
  Building2,
  Laptop,
  MapPinned,
  Wifi,
  Building,
  Bookmark,
  ExternalLink,
  RotateCcw,
  Navigation,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  Send,
  Target,
  ArrowUpDown,
  X,
  CheckCircle2,
} from "lucide-react";

import jobsData from "../../data/jobData";

// ======================================================
// CONFIGURATION
// ======================================================

const STORAGE_KEYS = {
  saved: "savedJobs",
  applications: "careerSakhaJobApplications",
};

const SAVED_JOBS_EVENT = "savedJobsUpdated";

const WORK_MODES = [
  { value: "all", label: "All Work Modes", icon: BriefcaseBusiness },
  { value: "remote", label: "Remote", icon: Wifi },
  { value: "wfh", label: "Work From Home", icon: Laptop },
  { value: "hybrid", label: "Hybrid", icon: Building2 },
  { value: "onsite", label: "On-site", icon: Building },
];

const JOB_TYPES = [
  "all",
  "Full-time",
  "Part-time",
  "Internship",
  "Contract",
];

const EXPERIENCE_OPTIONS = [
  "all",
  "Fresher",
  "0-1 Years",
  "1-3 Years",
  "2-4 Years",
  "5+ Years",
];

const CATEGORIES = [
  "all",
  "Software Development",
  "Web Development",
  "Data Science",
  "Artificial Intelligence",
  "Cyber Security",
  "Cloud Computing",
  "Other",
];

const APPLICATION_STATUSES = [
  "Saved",
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
  "Withdrawn",
];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getLocationText = (location) => {
  if (!location) return "Location not specified";

  if (typeof location === "string") return location;

  if (typeof location === "object") {
    return (
      location.city ||
      location.name ||
      location.address ||
      location.location ||
      "Location not specified"
    );
  }

  return String(location);
};

const getWorkMode = (job) => {
  const value = String(
    job.workMode || job.workType || job.mode || ""
  ).toLowerCase();

  if (value.includes("remote")) return "remote";
  if (value.includes("home") || value === "wfh") return "wfh";
  if (value.includes("hybrid")) return "hybrid";

  if (
    value.includes("onsite") ||
    value.includes("on-site") ||
    value.includes("office")
  ) {
    return "onsite";
  }

  return "unspecified";
};

const getJobType = (job) => {
  const value = String(job.type || job.jobType || "").toLowerCase();

  if (value.includes("intern")) return "Internship";
  if (value.includes("part")) return "Part-time";
  if (value.includes("contract")) return "Contract";
  if (value.includes("full")) return "Full-time";

  return job.type || "Not specified";
};

const getSalaryInfo = (salary, job = {}) => {
  const explicitMin = Number(job.salaryMin);

  if (Number.isFinite(explicitMin) && explicitMin > 0) {
    return {
      amount: explicitMin,
      unit: String(job.salaryPeriod || "").toLowerCase(),
    };
  }

  if (typeof salary === "number" && Number.isFinite(salary)) {
    return {
      amount: salary,
      unit: String(job.salaryPeriod || "").toLowerCase(),
    };
  }

  if (!salary || typeof salary !== "string") return null;

  const match = salary.match(/[\d,.]+/);
  if (!match) return null;

  const number = Number(match[0].replace(/,/g, ""));
  if (!Number.isFinite(number)) return null;

  const text = salary.toLowerCase();

  if (text.includes("lpa") || text.includes("lakh")) {
    return { amount: number * 100000, unit: "year" };
  }

  if (text.includes("per month") || text.includes("/month")) {
    return { amount: number, unit: "month" };
  }

  if (text.includes("k")) {
    return { amount: number * 1000, unit: "month" };
  }

  return {
    amount: number,
    unit: String(job.salaryPeriod || "").toLowerCase(),
  };
};

const getMonthlySalary = (job) => {
  const info = getSalaryInfo(job.salary, job);

  if (!info) return null;

  if (info.unit === "year" || info.unit === "annual") {
    return info.amount / 12;
  }

  if (info.unit === "month" || info.unit === "monthly") {
    return info.amount;
  }

  return null;
};

const normalizeJob = (job, index) => {
  const locationText = getLocationText(job.location);

  const coordinates =
    job.coordinates ||
    (typeof job.location === "object"
      ? job.location.coordinates
      : null) ||
    null;

  return {
    ...job,
    id: String(job.id ?? job._id ?? `job-${index}`),
    company: job.company || job.companyName || "Company not specified",
    role: job.role || job.title || "Role not specified",
    location: locationText,
    skills: Array.isArray(job.skills) ? job.skills : [],
    experience: String(job.experience || "Not specified"),
    salary: job.salary || "Not disclosed",
    workMode: getWorkMode(job),
    jobType: getJobType(job),
    category: job.category || "Other",
    description: job.description || "",
    eligibility: job.eligibility || "",
    deadline: job.deadline || null,
    applicationUrl: job.applicationUrl || job.applyUrl || job.applyLink || "",
    sourceUrl: job.sourceUrl || "",
    verificationStatus: String(
      job.verificationStatus || "pending"
    ).toLowerCase(),
    lastVerifiedAt: job.lastVerifiedAt || null,
    postedAt: job.postedAt || job.createdAt || job.publishedAt || null,
    coordinates,
    scope: String(job.scope || "all-india").toLowerCase(),
  };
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

const isExpired = (job) => {
  if (job.verificationStatus === "expired") return true;

  if (!job.deadline) return false;

  const deadline = new Date(job.deadline);

  if (Number.isNaN(deadline.getTime())) return false;

  deadline.setHours(23, 59, 59, 999);

  return deadline.getTime() < Date.now();
};

const getDistanceKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const isValidCoordinate = (coordinates) => {
  if (!coordinates) return false;

  let latitude;
  let longitude;

  if (Array.isArray(coordinates)) {
    if (coordinates.length < 2) return false;

    longitude = coordinates[0];
    latitude = coordinates[1];
  } else {
    latitude = coordinates.latitude ?? coordinates.lat;
    longitude = coordinates.longitude ?? coordinates.lng;
  }

  if (
    latitude === null ||
    latitude === undefined ||
    latitude === "" ||
    longitude === null ||
    longitude === undefined ||
    longitude === ""
  ) {
    return false;
  }

  latitude = Number(latitude);
  longitude = Number(longitude);

  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
};

const getCoordinates = (coordinates) => {
  if (Array.isArray(coordinates)) {
    return {
      latitude: Number(coordinates[1]),
      longitude: Number(coordinates[0]),
    };
  }

  return {
    latitude: Number(coordinates.latitude ?? coordinates.lat),
    longitude: Number(coordinates.longitude ?? coordinates.lng),
  };
};

const isRemoteJob = (job) => {
  return (
    ["remote", "wfh"].includes(job.workMode) ||
    job.scope === "remote" ||
    job.scope === "remote-only"
  );
};

// ======================================================
// SAVED JOB MIGRATION
// ======================================================

const getInitialSavedJobs = () => {
  const saved = readStorage(STORAGE_KEYS.saved, []);

  if (!Array.isArray(saved)) return [];

  const normalizedJobs = Array.isArray(jobsData)
    ? jobsData.map((job, index) => normalizeJob(job, index))
    : [];

  const migrated = saved
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") {
        return (
          normalizedJobs.find(
            (job) => String(job.id) === String(item)
          ) || null
        );
      }

      if (item && typeof item === "object" && item.id != null) {
        return item;
      }

      return null;
    })
    .filter(Boolean);

  return migrated.filter(
    (job, index, array) =>
      array.findIndex(
        (item) => String(item.id) === String(job.id)
      ) === index
  );
};

// ======================================================
// SMALL UI COMPONENTS
// ======================================================

const FilterLabel = ({ children }) => (
  <label className="mb-2 block text-sm font-semibold text-foreground">
    {children}
  </label>
);

const SelectField = ({ label, value, onChange, options }) => (
  <div className="min-w-0">
    <FilterLabel>{label}</FilterLabel>

    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const StatusBadge = ({ status }) => {
  const normalized = String(status || "pending").toLowerCase();

  const styles = {
    verified:
      "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    pending:
      "bg-amber-500/10 text-amber-600 border-amber-500/20",
    expired:
      "bg-red-500/10 text-red-600 border-red-500/20",
  };

  const label =
    normalized === "verified"
      ? "Verified"
      : normalized === "expired"
        ? "Expired"
        : "Verification Pending";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        styles[normalized] || styles.pending
      }`}
    >
      {normalized === "verified" ? (
        <ShieldCheck size={13} />
      ) : normalized === "expired" ? (
        <AlertCircle size={13} />
      ) : (
        <Clock3 size={13} />
      )}

      {label}
    </span>
  );
};

// ======================================================
// MAIN JOBS PAGE
// ======================================================

const JobsPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [location, setLocation] = useState("all");
  const [manualCity, setManualCity] = useState("");

  const [workMode, setWorkMode] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");
  const [category, setCategory] = useState("all");
  const [salaryRange, setSalaryRange] = useState("all");
  const [verification, setVerification] = useState("all");

  const [nearbyOnly, setNearbyOnly] = useState(false);
  const [radius, setRadius] = useState(100);
  const [sortBy, setSortBy] = useState("latest");
  const [showFilters, setShowFilters] = useState(true);
  const [visibleJobs, setVisibleJobs] = useState(6);

  const [savedJobs, setSavedJobs] = useState(getInitialSavedJobs);

  const savedJobIds = useMemo(
    () => new Set(savedJobs.map((job) => String(job.id))),
    [savedJobs]
  );

  const [applications, setApplications] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.applications, {});
    return saved && typeof saved === "object" ? saved : {};
  });

  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("idle");
  const [locationMessage, setLocationMessage] = useState("");

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationJob, setApplicationJob] = useState(null);
  const [applicationStatus, setApplicationStatus] = useState("Applied");
  const [applicationNotes, setApplicationNotes] = useState("");

  const [toast, setToast] = useState("");

  const normalizedJobs = useMemo(() => {
    if (!Array.isArray(jobsData)) return [];

    return jobsData.map((job, index) => normalizeJob(job, index));
  }, []);

  // ----------------------------------------------------
  // STORAGE
  // ----------------------------------------------------

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.saved,
        JSON.stringify(savedJobs)
      );
    } catch (error) {
      console.error("Unable to save saved jobs:", error);
    }
  }, [savedJobs]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.applications,
        JSON.stringify(applications)
      );
    } catch (error) {
      console.error("Unable to save applications:", error);
    }
  }, [applications]);

  useEffect(() => {
    const syncSavedJobs = () => {
      setSavedJobs(getInitialSavedJobs());
    };

    window.addEventListener(SAVED_JOBS_EVENT, syncSavedJobs);
    window.addEventListener("storage", syncSavedJobs);

    return () => {
      window.removeEventListener(SAVED_JOBS_EVENT, syncSavedJobs);
      window.removeEventListener("storage", syncSavedJobs);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2800);

    return () => clearTimeout(timer);
  }, [toast]);

  // ----------------------------------------------------
  // LOCATION DETECTION
  // ----------------------------------------------------

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      setLocationMessage(
        "Your browser does not support location detection. Search by city instead."
      );
      return;
    }

    setLocationStatus("loading");
    setLocationMessage("Requesting your location permission...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationStatus("success");
        setLocationMessage("Your location has been detected.");
        setNearbyOnly(true);
        setLocation("nearby");
        setVisibleJobs(6);
      },
      (error) => {
        setLocationStatus("error");

        const messages = {
          1: "Location permission was denied. You can search by city manually.",
          2: "Your location could not be determined. Try manual city search.",
          3: "Location request timed out. Please try again.",
        };

        setLocationMessage(
          messages[error.code] ||
            "Unable to detect location. Please search manually."
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 12000,
        maximumAge: 300000,
      }
    );
  }, []);

  // ----------------------------------------------------
  // SAVE / UNSAVE
  // ----------------------------------------------------

  const toggleSaveJob = (job) => {
    if (!job || job.id == null) return;

    const jobId = String(job.id);
    const alreadySaved = savedJobIds.has(jobId);

    setSavedJobs((previous) => {
      const updated = alreadySaved
        ? previous.filter(
            (item) => String(item.id) !== jobId
          )
        : [...previous, job];

      try {
        localStorage.setItem(
          STORAGE_KEYS.saved,
          JSON.stringify(updated)
        );

        window.dispatchEvent(
          new CustomEvent(SAVED_JOBS_EVENT, {
            detail: updated,
          })
        );
      } catch (error) {
        console.error("Unable to update saved jobs:", error);
      }

      return updated;
    });

    setToast(
      alreadySaved
        ? "Job removed from saved list."
        : "Job saved successfully."
    );
  };

  // ----------------------------------------------------
  // APPLICATION TRACKER
  // ----------------------------------------------------

  const openApplicationTracker = (
    job,
    existingApplication = null
  ) => {
    setApplicationJob(job);
    setApplicationStatus(existingApplication?.status || "Applied");
    setApplicationNotes(existingApplication?.notes || "");
  };

  const saveApplication = () => {
    if (!applicationJob) return;

    setApplications((previous) => ({
      ...previous,
      [applicationJob.id]: {
        jobId: applicationJob.id,
        company: applicationJob.company,
        role: applicationJob.role,
        status: applicationStatus,
        notes: applicationNotes.trim(),
        updatedAt: new Date().toISOString(),
      },
    }));

    setApplicationJob(null);
    setApplicationNotes("");
    setApplicationStatus("Applied");
    setToast("Application tracking information saved.");
  };

  // ----------------------------------------------------
  // RESET FILTERS
  // ----------------------------------------------------

  const resetFilters = () => {
    setSearchTerm("");
    setLocation("all");
    setManualCity("");
    setWorkMode("all");
    setJobType("all");
    setExperience("all");
    setCategory("all");
    setSalaryRange("all");
    setVerification("all");
    setNearbyOnly(false);
    setRadius(100);
    setSortBy("latest");
    setVisibleJobs(6);
    setLocationMessage("");
  };

  // ----------------------------------------------------
  // FILTER JOBS
  // ----------------------------------------------------

  const filteredJobs = useMemo(() => {
    let result = normalizedJobs.filter((job) => {
      const search = searchTerm.trim().toLowerCase();

      const searchableText = [
        job.company,
        job.role,
        job.location,
        job.category,
        job.description,
        job.eligibility,
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchableText.includes(search);

      const matchesLocation =
        location === "all" ||
        (location === "nearby" && Boolean(userLocation)) ||
        (location === "remote" && isRemoteJob(job)) ||
        (location !== "nearby" &&
          location !== "remote" &&
          job.location.toLowerCase().includes(location.toLowerCase()));

      const matchesManualCity =
        !manualCity.trim() ||
        job.location.toLowerCase().includes(
          manualCity.trim().toLowerCase()
        );

      const matchesWorkMode =
        workMode === "all" || job.workMode === workMode;

      const matchesJobType =
        jobType === "all" || job.jobType === jobType;

      const matchesExperience =
        experience === "all" ||
        job.experience.toLowerCase() === experience.toLowerCase();

      const matchesCategory =
        category === "all" ||
        job.category.toLowerCase() === category.toLowerCase();

      const matchesVerification =
        verification === "all" ||
        job.verificationStatus === verification;

      const monthlySalary = getMonthlySalary(job);

      const matchesSalary =
        salaryRange === "all" ||
        (monthlySalary !== null &&
          (salaryRange === "under-10000"
            ? monthlySalary < 10000
            : salaryRange === "10000-25000"
              ? monthlySalary >= 10000 && monthlySalary <= 25000
              : salaryRange === "25000-50000"
                ? monthlySalary > 25000 && monthlySalary <= 50000
                : salaryRange === "50000-plus"
                  ? monthlySalary > 50000
                  : true));

      let matchesNearby = true;

      if (nearbyOnly) {
        if (!userLocation || !isValidCoordinate(job.coordinates)) {
          matchesNearby = false;
        } else {
          const coordinates = getCoordinates(job.coordinates);

          const distance = getDistanceKm(
            userLocation.latitude,
            userLocation.longitude,
            coordinates.latitude,
            coordinates.longitude
          );

          matchesNearby = distance <= radius;
        }
      }

      return (
        matchesSearch &&
        matchesLocation &&
        matchesManualCity &&
        matchesWorkMode &&
        matchesJobType &&
        matchesExperience &&
        matchesCategory &&
        matchesVerification &&
        matchesSalary &&
        matchesNearby
      );
    });

    result = [...result];

    if (sortBy === "latest") {
      result.sort((a, b) => {
        const dateA = a.postedAt
          ? new Date(a.postedAt).getTime()
          : 0;

        const dateB = b.postedAt
          ? new Date(b.postedAt).getTime()
          : 0;

        return dateB - dateA;
      });
    }

    if (sortBy === "salary-high") {
      result.sort(
        (a, b) =>
          (getMonthlySalary(b) ?? -1) -
          (getMonthlySalary(a) ?? -1)
      );
    }

    if (sortBy === "salary-low") {
      result.sort(
        (a, b) =>
          (getMonthlySalary(a) ?? Infinity) -
          (getMonthlySalary(b) ?? Infinity)
      );
    }

    if (sortBy === "experience") {
      const getValue = (value) => {
        if (value.toLowerCase() === "fresher") return 0;
        if (value === "0-1 Years") return 1;
        if (value === "1-3 Years") return 2;
        if (value === "2-4 Years") return 3;
        if (value === "5+ Years") return 5;

        return 99;
      };

      result.sort(
        (a, b) =>
          getValue(a.experience) - getValue(b.experience)
      );
    }

    return result;
  }, [
    normalizedJobs,
    searchTerm,
    location,
    manualCity,
    workMode,
    jobType,
    experience,
    category,
    salaryRange,
    verification,
    nearbyOnly,
    radius,
    userLocation,
    sortBy,
  ]);

  // ----------------------------------------------------
  // SAVED AND APPLICATION VIEWS
  // ----------------------------------------------------

  const savedJobList = useMemo(
    () =>
      normalizedJobs.filter((job) =>
        savedJobIds.has(String(job.id))
      ),
    [normalizedJobs, savedJobIds]
  );

  const applicationList = useMemo(
    () =>
      Object.values(applications).sort(
        (a, b) =>
          new Date(b.updatedAt || 0).getTime() -
          new Date(a.updatedAt || 0).getTime()
      ),
    [applications]
  );

  const displayedJobs =
    activeTab === "saved" ? savedJobList : filteredJobs;

  const jobsToShow = displayedJobs.slice(0, visibleJobs);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setVisibleJobs(6);
    setSelectedJob(null);
  };

  // ----------------------------------------------------
  // JOB CARD
  // ----------------------------------------------------

  const JobCard = ({ job }) => {
    const isSaved = savedJobIds.has(String(job.id));
    const application = applications[job.id];
    const expired = isExpired(job);

    const workModeLabel =
      WORK_MODES.find((item) => item.value === job.workMode)?.label ||
      "Work mode not specified";

    return (
      <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 size={24} />
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <StatusBadge
              status={expired ? "expired" : job.verificationStatus}
            />

            <button
              type="button"
              onClick={() => toggleSaveJob(job)}
              aria-label={isSaved ? "Remove saved job" : "Save job"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                isSaved
                  ? "border-red-500/30 bg-red-500/10 text-red-500"
                  : "border-border text-muted-foreground hover:bg-muted"
              }`}
            >
              <Heart
                size={17}
                fill={isSaved ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-sm font-medium text-primary">
            {job.company}
          </p>

          <h3 className="mt-1 text-lg font-bold leading-snug text-foreground">
            {job.role}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={15} />
            {job.location}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium">
            {job.jobType}
          </span>

          <span className="rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium">
            {workModeLabel}
          </span>

          <span className="rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium">
            {job.experience}
          </span>
        </div>

        {job.skills.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Skills
            </p>

            <div className="flex flex-wrap gap-1.5">
              {job.skills.slice(0, 4).map((skill, index) => (
                <span
                  key={`${job.id}-${skill}-${index}`}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {skill}
                </span>
              ))}

              {job.skills.length > 4 && (
                <span className="rounded-md bg-muted px-2 py-1 text-xs">
                  +{job.skills.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <div>
              <p className="text-xs text-muted-foreground">
                Salary / Stipend
              </p>

              <p className="mt-1 font-bold text-foreground">
                {job.salary}
              </p>
            </div>

            {application && (
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                {application.status}
              </span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSelectedJob(job)}
              className="flex h-10 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold transition hover:bg-muted"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={() =>
                openApplicationTracker(job, application)
              }
              className="flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Send size={15} />
              Track
            </button>
          </div>

          {job.applicationUrl && (
            <a
              href={expired ? undefined : job.applicationUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => {
                if (expired) event.preventDefault();
              }}
              className={`mt-3 flex items-center justify-center gap-2 text-xs font-semibold ${
                expired
                  ? "cursor-not-allowed text-muted-foreground"
                  : "text-primary hover:underline"
              }`}
            >
              {job.sourceUrl
                ? "Official Careers Page"
                : "Opportunity Source"}
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </article>
    );
  };

  // ----------------------------------------------------
  // EMPTY STATE
  // ----------------------------------------------------

  const EmptyState = ({ title, description, onReset }) => (
    <div className="col-span-full rounded-2xl border border-dashed border-border bg-muted/20 px-5 py-16 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <BriefcaseBusiness size={30} />
      </div>

      <h3 className="mt-5 text-xl font-bold">{title}</h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <RotateCcw size={15} />
          Reset Filters
        </button>
      )}
    </div>
  );

  // ======================================================
  // PAGE UI
  // ======================================================

  return (
    <div className="min-h-screen space-y-8 pb-10">
      {/* PAGE HERO */}

      <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-9 text-white sm:px-9 sm:py-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
              <Target size={14} />
              CAREERSAKHA OPPORTUNITY EXPLORER
            </span>

            <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Find Opportunities.
              <span className="block text-blue-300">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Explore career opportunities, discover flexible work modes
              and track your job applications from one place.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  changeTab("all");
                  document
                    .getElementById("job-search-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-100"
              >
                Explore Jobs
              </button>

              <button
                type="button"
                onClick={detectLocation}
                disabled={locationStatus === "loading"}
                className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-60"
              >
                {locationStatus === "loading" ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <Navigation size={16} />
                )}
                Find Nearby Jobs
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: "Dataset Listings",
                value: normalizedJobs.length,
                icon: BriefcaseBusiness,
              },
              {
                label: "Saved Jobs",
                value: savedJobs.length,
                icon: Heart,
              },
              {
                label: "Applications",
                value: applicationList.length,
                icon: Send,
              },
              {
                label: "Work Modes",
                value: "04",
                icon: Laptop,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
              >
                <item.icon size={20} className="text-blue-300" />
                <p className="mt-3 text-2xl font-bold">{item.value}</p>
                <p className="mt-1 text-xs text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DATA NOTICE */}

      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
        <AlertCircle
          className="mt-0.5 shrink-0 text-amber-600"
          size={19}
        />

        <div>
          <p className="text-sm font-bold">Opportunity data status</p>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            This page currently uses the local frontend dataset. Listings
            are not automatically verified or updated. A company careers
            page is a source portal, not proof of an active vacancy.
            Live opportunities and server-side verification will be
            connected during backend integration.
          </p>
        </div>
      </div>

      {/* TABS */}

      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {[
          { id: "all", label: "All Jobs", icon: BriefcaseBusiness },
          { id: "saved", label: "Saved Jobs", icon: Heart },
          { id: "applications", label: "My Applications", icon: Send },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => changeTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-sm"
                : "border border-border bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}

            {tab.id === "saved" && savedJobs.length > 0 && (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                {savedJobs.length}
              </span>
            )}

            {tab.id === "applications" &&
              applicationList.length > 0 && (
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  {applicationList.length}
                </span>
              )}
          </button>
        ))}
      </div>

      {/* APPLICATIONS TAB */}

      {activeTab === "applications" ? (
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-bold">My Applications</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track the progress of your job applications.
            </p>
          </div>

          {applicationList.length === 0 ? (
            <EmptyState
              title="No applications tracked yet"
              description="Explore jobs and use the Track button to add an application to your personal tracker."
              onReset={() => changeTab("all")}
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-muted/60 text-muted-foreground">
                    <tr>
                      <th className="p-4 font-semibold">Company / Role</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold">Last Updated</th>
                      <th className="p-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applicationList.map((application) => (
                      <tr
                        key={application.jobId}
                        className="border-t border-border"
                      >
                        <td className="p-4">
                          <p className="font-semibold">
                            {application.company}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {application.role}
                          </p>

                          {application.notes && (
                            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                              {application.notes}
                            </p>
                          )}
                        </td>

                        <td className="p-4">
                          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                            {application.status}
                          </span>
                        </td>

                        <td className="p-4 text-muted-foreground">
                          {formatDate(application.updatedAt)}
                        </td>

                        <td className="p-4">
                          <button
                            type="button"
                            onClick={() => {
                              const job = normalizedJobs.find(
                                (item) =>
                                  item.id === String(application.jobId)
                              );

                              if (job) {
                                openApplicationTracker(job, application);
                              } else {
                                setToast(
                                  "This listing is no longer available in the current dataset."
                                );
                              }
                            }}
                            className="font-semibold text-primary hover:underline"
                          >
                            Update
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                Application tracking is currently stored in this browser only.
              </p>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* SEARCH AND FILTERS */}

          {activeTab === "all" && (
            <section id="job-search-section" className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold">
                  Explore Opportunities
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Search by job role, company, skills or location.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={19}
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => {
                      setSearchTerm(event.target.value);
                      setVisibleJobs(6);
                    }}
                    placeholder="Search job title, company, skills..."
                    className="h-12 w-full rounded-xl border border-border bg-card pl-12 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowFilters((previous) => !previous)
                  }
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold transition hover:bg-muted"
                >
                  <SlidersHorizontal size={17} />
                  Filters
                  <ChevronDown
                    size={15}
                    className={`transition ${
                      showFilters ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={locationStatus === "loading"}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
                >
                  {locationStatus === "loading" ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <MapPinned size={17} />
                  )}
                  Detect Location
                </button>
              </div>

              {locationMessage && (
                <div
                  className={`rounded-xl border p-3 text-sm ${
                    locationStatus === "success"
                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-600"
                      : locationStatus === "error"
                        ? "border-amber-500/20 bg-amber-500/5 text-amber-600"
                        : "border-border bg-muted/30 text-muted-foreground"
                  }`}
                >
                  {locationMessage}
                </div>
              )}

              {showFilters && (
                <div className="space-y-5 rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold">Advanced Filters</h3>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Narrow down opportunities based on your preferences.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={resetFilters}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <RotateCcw size={13} />
                      Reset All
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <SelectField
                      label="Work Mode"
                      value={workMode}
                      onChange={(value) => {
                        setWorkMode(value);
                        setVisibleJobs(6);
                      }}
                      options={WORK_MODES}
                    />

                    <SelectField
                      label="Job Type"
                      value={jobType}
                      onChange={(value) => {
                        setJobType(value);
                        setVisibleJobs(6);
                      }}
                      options={JOB_TYPES.map((value) => ({
                        value,
                        label:
                          value === "all" ? "All Job Types" : value,
                      }))}
                    />

                    <SelectField
                      label="Experience"
                      value={experience}
                      onChange={(value) => {
                        setExperience(value);
                        setVisibleJobs(6);
                      }}
                      options={EXPERIENCE_OPTIONS.map((value) => ({
                        value,
                        label:
                          value === "all"
                            ? "All Experience Levels"
                            : value,
                      }))}
                    />

                    <SelectField
                      label="Category"
                      value={category}
                      onChange={(value) => {
                        setCategory(value);
                        setVisibleJobs(6);
                      }}
                      options={CATEGORIES.map((value) => ({
                        value,
                        label:
                          value === "all" ? "All Categories" : value,
                      }))}
                    />

                    <SelectField
                      label="Salary / Stipend (Monthly equivalent)"
                      value={salaryRange}
                      onChange={(value) => {
                        setSalaryRange(value);
                        setVisibleJobs(6);
                      }}
                      options={[
                        { value: "all", label: "Any Salary" },
                        { value: "under-10000", label: "Below ₹10,000" },
                        { value: "10000-25000", label: "₹10,000 – ₹25,000" },
                        { value: "25000-50000", label: "₹25,000 – ₹50,000" },
                        { value: "50000-plus", label: "₹50,000+" },
                      ]}
                    />

                    <SelectField
                      label="Verification Status"
                      value={verification}
                      onChange={(value) => {
                        setVerification(value);
                        setVisibleJobs(6);
                      }}
                      options={[
                        { value: "all", label: "All Statuses" },
                        { value: "verified", label: "Verified" },
                        { value: "pending", label: "Pending Verification" },
                        { value: "expired", label: "Expired" },
                      ]}
                    />
                  </div>

                  <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                    <div>
                      <FilterLabel>Search by City</FilterLabel>

                      <input
                        value={manualCity}
                        onChange={(event) => {
                          setManualCity(event.target.value);
                          setVisibleJobs(6);
                        }}
                        placeholder="Enter city, e.g. Lucknow"
                        className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <FilterLabel>Location Scope</FilterLabel>

                      <select
                        value={location}
                        onChange={(event) => {
                          const value = event.target.value;

                          setLocation(value);
                          setNearbyOnly(value === "nearby");
                          setVisibleJobs(6);
                        }}
                        className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                      >
                        <option value="all">All India</option>
                        <option value="nearby">Nearby Location</option>
                        <option value="remote">Remote Opportunities</option>
                      </select>
                    </div>
                  </div>

                  {nearbyOnly && (
                    <div className="rounded-xl bg-primary/5 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold">
                            Nearby Search Radius
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {radius} KM from your detected location
                          </p>
                        </div>

                        <span className="font-bold text-primary">
                          {radius} KM
                        </span>
                      </div>

                      <input
                        type="range"
                        min="10"
                        max="100"
                        step="10"
                        value={radius}
                        onChange={(event) =>
                          setRadius(Number(event.target.value))
                        }
                        className="mt-4 w-full accent-primary"
                      />

                      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                        <span>10 KM</span>
                        <span>100 KM</span>
                      </div>

                      {!userLocation && (
                        <p className="mt-3 text-xs text-amber-600">
                          Detect your location first to use nearby distance matching.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* WORK MODE EXPLORER */}

          {activeTab === "all" &&
            !searchTerm &&
            workMode === "all" && (
              <section className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold">
                    Explore Work Modes
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose how you want to work.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {WORK_MODES.filter(
                    (item) => item.value !== "all"
                  ).map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => {
                        setWorkMode(mode.value);
                        setVisibleJobs(6);
                      }}
                      className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left transition hover:border-primary/40 hover:bg-primary/5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:scale-105">
                        <mode.icon size={21} />
                      </div>

                      <div>
                        <p className="font-semibold">{mode.label}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Explore opportunities
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

          {/* JOB LIST */}

          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold">
                  {activeTab === "saved"
                    ? "Your Saved Jobs"
                    : "Available Jobs"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Showing {jobsToShow.length} of {displayedJobs.length} opportunities
                </p>
              </div>

              {activeTab === "all" && (
                <div className="flex items-center gap-2">
                  <ArrowUpDown
                    size={16}
                    className="text-muted-foreground"
                  />

                  <select
                    value={sortBy}
                    onChange={(event) => {
                      setSortBy(event.target.value);
                      setVisibleJobs(6);
                    }}
                    className="h-10 rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-primary"
                  >
                    <option value="latest">Sort: Latest</option>
                    <option value="salary-high">Salary: High to Low</option>
                    <option value="salary-low">Salary: Low to High</option>
                    <option value="experience">Experience: Low to High</option>
                  </select>
                </div>
              )}
            </div>

            {jobsToShow.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {jobsToShow.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <EmptyState
                title={
                  activeTab === "saved"
                    ? "No saved jobs yet"
                    : "No matching jobs found"
                }
                description={
                  activeTab === "saved"
                    ? "Save interesting opportunities to find them here later."
                    : "Try changing your search terms or filters. New opportunities can be added when the data source is connected."
                }
                onReset={
                  activeTab === "saved" ? undefined : resetFilters
                }
              />
            )}

            {jobsToShow.length < displayedJobs.length && (
              <div className="flex justify-center pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleJobs((previous) => previous + 6)
                  }
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
                >
                  Load More Jobs
                  <ChevronDown size={16} />
                </button>
              </div>
            )}

            {displayedJobs.length > 0 &&
              jobsToShow.length >= displayedJobs.length && (
                <p className="py-3 text-center text-xs text-muted-foreground">
                  You have reached the end of the available listings.
                </p>
              )}
          </section>
        </>
      )}

      {/* JOB DETAILS DIALOG */}

      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedJob(null);
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 p-5 backdrop-blur">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Opportunity Details
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  {selectedJob.role}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close job details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold">{selectedJob.company}</p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedJob.location}
                  </p>
                </div>

                <StatusBadge
                  status={
                    isExpired(selectedJob)
                      ? "expired"
                      : selectedJob.verificationStatus
                  }
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Job Type", selectedJob.jobType],
                  [
                    "Work Mode",
                    WORK_MODES.find(
                      (item) => item.value === selectedJob.workMode
                    )?.label || "Not specified",
                  ],
                  ["Experience", selectedJob.experience],
                  ["Salary / Stipend", selectedJob.salary],
                  ["Category", selectedJob.category],
                  ["Deadline", formatDate(selectedJob.deadline)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-muted/50 p-3">
                    <p className="text-xs text-muted-foreground">
                      {label}
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {selectedJob.description && (
                <div>
                  <h3 className="font-bold">
                    Opportunity Description
                  </h3>

                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                    {selectedJob.description}
                  </p>
                </div>
              )}

              {selectedJob.eligibility && (
                <div>
                  <h3 className="font-bold">Eligibility</h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {selectedJob.eligibility}
                  </p>
                </div>
              )}

              {selectedJob.skills.length > 0 && (
                <div>
                  <h3 className="font-bold">Skills</h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedJob.skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-border p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck size={16} />
                  Verification Information
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge
                    status={
                      isExpired(selectedJob)
                        ? "expired"
                        : selectedJob.verificationStatus
                    }
                  />

                  <p className="text-xs text-muted-foreground">
                    Last verified: {formatDate(selectedJob.lastVerifiedAt)}
                  </p>
                </div>

                {selectedJob.sourceUrl && (
                  <a
                    href={selectedJob.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                  >
                    View Source
                    <ExternalLink size={13} />
                  </a>
                )}

                {selectedJob.verificationStatus !== "verified" && (
                  <p className="mt-3 text-xs leading-5 text-amber-600">
                    This listing has not been independently verified by CareerSakha.
                    Check the official source before applying.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => toggleSaveJob(selectedJob)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold hover:bg-muted"
                >
                  <Bookmark size={16} />

                  {savedJobIds.has(String(selectedJob.id))
                    ? "Saved"
                    : "Save Job"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    openApplicationTracker(
                      selectedJob,
                      applications[selectedJob.id]
                    );

                    setSelectedJob(null);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Send size={16} />
                  Track Application
                </button>
              </div>

              {selectedJob.applicationUrl ? (
                <a
                  href={
                    isExpired(selectedJob)
                      ? undefined
                      : selectedJob.applicationUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => {
                    if (isExpired(selectedJob)) event.preventDefault();
                  }}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${
                    isExpired(selectedJob)
                      ? "cursor-not-allowed bg-muted text-muted-foreground"
                      : "bg-primary/10 text-primary hover:bg-primary/15"
                  }`}
                >
                  {isExpired(selectedJob)
                    ? "Listing Expired"
                    : selectedJob.sourceUrl
                      ? "Visit Official Careers Page"
                      : "Visit Opportunity Link"}

                  <ExternalLink size={16} />
                </a>
              ) : (
                <p className="rounded-xl bg-muted/50 p-3 text-center text-xs text-muted-foreground">
                  An official opportunity link has not been added to this listing.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* APPLICATION UPDATE DIALOG */}

      {applicationJob && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setApplicationJob(null);
            }
          }}
        >
          <div className="w-full max-w-md rounded-3xl border border-border bg-background p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Track Application
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {applicationJob.company} · {applicationJob.role}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setApplicationJob(null)}
                aria-label="Close application tracker"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <FilterLabel>Application Status</FilterLabel>

                <select
                  value={applicationStatus}
                  onChange={(event) =>
                    setApplicationStatus(event.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <FilterLabel>Personal Notes</FilterLabel>

                <textarea
                  rows={4}
                  value={applicationNotes}
                  onChange={(event) =>
                    setApplicationNotes(event.target.value)
                  }
                  placeholder="Add interview date, contact details or reminders..."
                  className="w-full resize-y rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <p className="text-xs leading-5 text-muted-foreground">
                This tracker is currently saved in your browser. It will be
                connected to your student account when the backend is added.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setApplicationJob(null)}
                  className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={saveApplication}
                  className="flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Save Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}

      {toast && (
        <div className="fixed bottom-5 right-5 z-[70] flex max-w-sm items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
          <CheckCircle2
            size={19}
            className="shrink-0 text-emerald-500"
          />

          <p className="text-sm font-medium">{toast}</p>

          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Close notification"
            className="ml-2 text-muted-foreground"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default JobsPage;
