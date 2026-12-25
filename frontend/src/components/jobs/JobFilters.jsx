
import { RotateCcw, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const JobFilters = ({
  location,
  setLocation,
  jobType,
  setJobType,
  experience,
  setExperience,

  workMode = "all",
  setWorkMode = () => {},

  verificationStatus = "all",
  setVerificationStatus = () => {},

  locationScope = "all",
  setLocationScope = () => {},
}) => {
  const clearFilters = () => {
    setLocation("all");
    setJobType("all");
    setExperience("all");
    setWorkMode("all");
    setVerificationStatus("all");
    setLocationScope("all");
  };

  const selectClass =
    "w-full rounded-xl border-border bg-background md:w-[175px]";

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50">
            <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
          </div>

          <div>
            <h3 className="font-semibold">Filter Opportunities</h3>
            <p className="text-xs text-muted-foreground">
              Refine jobs according to your preferences.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="rounded-xl text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Clear Filters
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">

        {/* Location */}
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Location" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="Bengaluru">Bengaluru</SelectItem>
            <SelectItem value="Hyderabad">Hyderabad</SelectItem>
            <SelectItem value="Pune">Pune</SelectItem>
            <SelectItem value="Noida">Noida</SelectItem>
            <SelectItem value="Mumbai">Mumbai</SelectItem>
            <SelectItem value="Delhi">Delhi</SelectItem>
            <SelectItem value="Lucknow">Lucknow</SelectItem>
            <SelectItem value="Remote">Remote</SelectItem>
          </SelectContent>
        </Select>

        {/* Job Type */}
        <Select value={jobType} onValueChange={setJobType}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Job Types</SelectItem>
            <SelectItem value="Full-time">Full-time</SelectItem>
            <SelectItem value="Part-time">Part-time</SelectItem>
            <SelectItem value="Internship">Internship</SelectItem>
            <SelectItem value="Contract">Contract</SelectItem>
          </SelectContent>
        </Select>

        {/* Experience */}
        <Select value={experience} onValueChange={setExperience}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Experience" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Experience</SelectItem>
            <SelectItem value="Fresher">Fresher</SelectItem>
            <SelectItem value="0-1 Years">0-1 Years</SelectItem>
            <SelectItem value="1-3 Years">1-3 Years</SelectItem>
            <SelectItem value="2-4 Years">2-4 Years</SelectItem>
            <SelectItem value="5+ Years">5+ Years</SelectItem>
          </SelectContent>
        </Select>

        {/* Work Mode */}
        <Select value={workMode} onValueChange={setWorkMode}>
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Work Mode" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Work Modes</SelectItem>
            <SelectItem value="Remote">Remote</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
            <SelectItem value="On-site">On-site</SelectItem>
          </SelectContent>
        </Select>

        {/* Location Scope */}
        <Select
          value={locationScope}
          onValueChange={setLocationScope}
        >
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Opportunity Scope" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Opportunities</SelectItem>
            <SelectItem value="local">Nearby Opportunities</SelectItem>
            <SelectItem value="all-india">All India</SelectItem>
            <SelectItem value="remote">Remote Opportunities</SelectItem>
          </SelectContent>
        </Select>

        {/* Verification */}
        <Select
          value={verificationStatus}
          onValueChange={setVerificationStatus}
        >
          <SelectTrigger className={selectClass}>
            <SelectValue placeholder="Verification" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">All Listings</SelectItem>
            <SelectItem value="verified">Verified Only</SelectItem>
            <SelectItem value="pending">
              Verification Pending
            </SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>

      </div>

      <p className="text-xs leading-5 text-muted-foreground">
        Verification status is separate from featured status.
        Always check the official company careers page before applying.
      </p>

    </section>
  );
};

export default JobFilters;
