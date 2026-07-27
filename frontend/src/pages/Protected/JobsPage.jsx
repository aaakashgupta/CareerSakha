import { useMemo, useState } from "react";

import SearchBar from "@/components/jobs/SearchBar";
import JobFilters from "@/components/jobs/JobFilters";
import JobCard from "@/components/jobs/JobCard";

import jobsData from "../../data/jobData";
const JobsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [location, setLocation] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch =
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesLocation =
        location === "all" || job.location === location;

      const matchesJobType =
        jobType === "all" || job.type === jobType;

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
  }, [searchTerm, location, jobType, experience]);

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold">
          Find Your Dream Job 🚀
        </h1>

        <p className="text-muted-foreground mt-2">
          Explore jobs from top companies across India.
        </p>
      </div>

      {/* Search */}
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Filters */}
      <JobFilters
        location={location}
        setLocation={setLocation}
        jobType={jobType}
        setJobType={setJobType}
        experience={experience}
        setExperience={setExperience}
      />

      {/* Jobs Count */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Available Jobs
        </h2>

        <span className="text-sm text-muted-foreground">
          {filteredJobs.length} Jobs Found
        </span>
      </div>

      {/* Job Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <h3 className="text-xl font-semibold">
              No Jobs Found 😔
            </h3>

            <p className="text-muted-foreground mt-2">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default JobsPage;