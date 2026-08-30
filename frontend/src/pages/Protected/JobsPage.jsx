import { useMemo, useState } from "react";

import SearchBar from "@/components/jobs/SearchBar";
import JobFilters from "@/components/jobs/JobFilters";
import JobCard from "@/components/jobs/JobCard";
import SavedJobs from "@/components/jobs/SavedJobs";
import FeaturedJobs from "@/components/jobs/FeaturedJobs";

import jobsData from "../../data/jobData";

import { Button } from "@/components/ui/button";
import {
  BriefcaseBusiness,
  Heart,
  ChevronDown,
} from "lucide-react";

const JobsPage = () => {
  const [activeTab, setActiveTab] = useState("all");

  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");

  const [sortBy, setSortBy] = useState("latest");

  // ==========================================
  // LOAD MORE
  // ==========================================

  const [visibleJobs, setVisibleJobs] = useState(6);

  // ==========================================
  // FILTER + SORT JOBS
  // ==========================================

  const filteredJobs = useMemo(() => {
    let result = jobsData.filter((job) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        job.company.toLowerCase().includes(search) ||
        job.role.toLowerCase().includes(search) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesLocation =
        location === "all" ||
        job.location === location;

      const matchesJobType =
        jobType === "all" ||
        job.type === jobType;

      const matchesExperience =
        experience === "all" ||
        job.experience === experience;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesJobType &&
        matchesExperience
      );
    });

    // ========================================
    // SORT
    // ========================================

    if (sortBy === "salary-high") {
      result.sort((a, b) => {
        const salaryA = parseFloat(
          a.salary.replace(/[^\d.]/g, "")
        );

        const salaryB = parseFloat(
          b.salary.replace(/[^\d.]/g, "")
        );

        return salaryB - salaryA;
      });
    }

    if (sortBy === "salary-low") {
      result.sort((a, b) => {
        const salaryA = parseFloat(
          a.salary.replace(/[^\d.]/g, "")
        );

        const salaryB = parseFloat(
          b.salary.replace(/[^\d.]/g, "")
        );

        return salaryA - salaryB;
      });
    }

    if (sortBy === "experience") {
      const getExperienceValue = (value) => {
        if (value === "Fresher") return 0;
        if (value === "0-1 Years") return 1;
        if (value === "1-3 Years") return 2;
        if (value === "2-4 Years") return 3;
        if (value === "5+ Years") return 5;

        return 0;
      };

      result.sort(
        (a, b) =>
          getExperienceValue(a.experience) -
          getExperienceValue(b.experience)
      );
    }

    return result;
  }, [
    searchTerm,
    location,
    jobType,
    experience,
    sortBy,
  ]);

  // ==========================================
  // VISIBLE JOBS
  // ==========================================

  const jobsToShow = filteredJobs.slice(
    0,
    visibleJobs
  );

  // ==========================================
  // LOAD MORE
  // ==========================================

  const handleLoadMore = () => {
    setVisibleJobs((prev) => prev + 3);
  };

  // ==========================================
  // RESET PAGINATION WHEN FILTER CHANGES
  // ==========================================

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setVisibleJobs(6);
  };

  const handleLocationChange = (value) => {
    setLocation(value);
    setVisibleJobs(6);
  };

  const handleJobTypeChange = (value) => {
    setJobType(value);
    setVisibleJobs(6);
  };

  const handleExperienceChange = (value) => {
    setExperience(value);
    setVisibleJobs(6);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setVisibleJobs(6);
  };

  return (
    <div className="space-y-8">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <div>
        <h1 className="text-3xl font-bold">
          Find Your Dream Job 🚀
        </h1>

        <p className="mt-2 text-muted-foreground">
          Explore jobs from top companies across India.
        </p>
      </div>


      {/* ==========================================
          TABS
      ========================================== */}

      <div className="flex flex-wrap gap-3 border-b pb-4">

        <Button
          type="button"
          variant={
            activeTab === "all"
              ? "default"
              : "outline"
          }
          onClick={() => setActiveTab("all")}
          className="rounded-xl"
        >
          <BriefcaseBusiness className="mr-2 h-4 w-4" />
          All Jobs
        </Button>

        <Button
          type="button"
          variant={
            activeTab === "saved"
              ? "default"
              : "outline"
          }
          onClick={() => setActiveTab("saved")}
          className="rounded-xl"
        >
          <Heart
            className={`mr-2 h-4 w-4 ${
              activeTab === "saved"
                ? "fill-current"
                : ""
            }`}
          />

          Saved Jobs
        </Button>

      </div>


      {/* ==========================================
          SAVED JOBS
      ========================================== */}

      {activeTab === "saved" ? (

        <div className="space-y-6">

          <div>
            <h2 className="text-xl font-semibold">
              ❤️ Your Saved Jobs
            </h2>

            <p className="mt-1 text-muted-foreground">
              Jobs you saved for later.
            </p>
          </div>

          <SavedJobs />

        </div>

      ) : (

        /* ==========================================
           ALL JOBS
        ========================================== */

        <div className="space-y-10">


          {/* ========================================
              FEATURED JOBS
          ======================================== */}

          <FeaturedJobs jobs={jobsData} />


          {/* ========================================
              SEARCH
          ======================================== */}

          <div className="space-y-4">

            <h2 className="text-xl font-semibold">
              Search Jobs
            </h2>

            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={handleSearchChange}
            />

          </div>


          {/* ========================================
              FILTERS
          ======================================== */}

          <JobFilters
            location={location}
            setLocation={handleLocationChange}
            jobType={jobType}
            setJobType={handleJobTypeChange}
            experience={experience}
            setExperience={handleExperienceChange}
          />


          {/* ========================================
              JOB COUNT + SORT
          ======================================== */}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-xl font-semibold">
                Available Jobs
              </h2>

              <span className="text-sm text-muted-foreground">
                Showing {jobsToShow.length} of{" "}
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1
                  ? "Job"
                  : "Jobs"}
              </span>
            </div>


            {/* SORT */}

            <select
              value={sortBy}
              onChange={handleSortChange}
              className="h-10 rounded-xl border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="latest">
                Sort: Latest
              </option>

              <option value="salary-high">
                Salary: High to Low
              </option>

              <option value="salary-low">
                Salary: Low to High
              </option>

              <option value="experience">
                Experience: Low to High
              </option>
            </select>

          </div>


          {/* ========================================
              JOB GRID
          ======================================== */}

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {jobsToShow.length > 0 ? (

              jobsToShow.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                />
              ))

            ) : (

              <div className="col-span-full py-16 text-center">

                <BriefcaseBusiness
                  size={50}
                  className="mx-auto mb-4 text-muted-foreground"
                />

                <h3 className="text-xl font-semibold">
                  No Jobs Found 😔
                </h3>

                <p className="mt-2 text-muted-foreground">
                  Try changing your search or filters.
                </p>

              </div>

            )}

          </div>


          {/* ========================================
              LOAD MORE
          ======================================== */}

          {jobsToShow.length < filteredJobs.length && (

            <div className="flex justify-center pt-4">

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleLoadMore}
                className="rounded-xl px-8"
              >
                Load More Jobs

                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>

            </div>

          )}


          {/* ========================================
              ALL JOBS LOADED
          ======================================== */}

          {filteredJobs.length > 0 &&
            jobsToShow.length >= filteredJobs.length && (

              <div className="py-4 text-center">

                <p className="text-sm text-muted-foreground">
                  ✓ All {filteredJobs.length} jobs loaded
                </p>

              </div>

            )}

        </div>
      )}

    </div>
  );
};

export default JobsPage;