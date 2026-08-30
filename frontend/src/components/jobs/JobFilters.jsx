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
}) => {
  const clearFilters = () => {
    setLocation("all");
    setJobType("all");
    setExperience("all");
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:flex-wrap">
      
      {/* Location */}
      <Select value={location} onValueChange={setLocation}>
        <SelectTrigger className="w-full md:w-52 rounded-xl">
          <SelectValue placeholder="Location" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Locations</SelectItem>
          <SelectItem value="Bengaluru">Bengaluru</SelectItem>
          <SelectItem value="Hyderabad">Hyderabad</SelectItem>
          <SelectItem value="Pune">Pune</SelectItem>
          <SelectItem value="Noida">Noida</SelectItem>
          <SelectItem value="Remote">Remote</SelectItem>
        </SelectContent>
      </Select>

      {/* Job Type */}
      <Select value={jobType} onValueChange={setJobType}>
        <SelectTrigger className="w-full md:w-52 rounded-xl">
          <SelectValue placeholder="Job Type" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>

          {/* Matches jobData.js */}
          <SelectItem value="Full Time">Full Time</SelectItem>
          <SelectItem value="Hybrid">Hybrid</SelectItem>
          <SelectItem value="Internship">Internship</SelectItem>
          <SelectItem value="Part Time">Part Time</SelectItem>
        </SelectContent>
      </Select>

      {/* Experience */}
      <Select value={experience} onValueChange={setExperience}>
        <SelectTrigger className="w-full md:w-52 rounded-xl">
          <SelectValue placeholder="Experience" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Experience</SelectItem>

          {/* Matches jobData.js */}
          <SelectItem value="Fresher">Fresher</SelectItem>
          <SelectItem value="0-1 Years">0-1 Years</SelectItem>
          <SelectItem value="1-3 Years">1-3 Years</SelectItem>
          <SelectItem value="2-4 Years">2-4 Years</SelectItem>
          <SelectItem value="5+ Years">5+ Years</SelectItem>
        </SelectContent>
      </Select>

      {/* Clear Filters */}
      <Button
        type="button"
        variant="outline"
        onClick={clearFilters}
        className="rounded-xl"
      >
        Clear Filters
      </Button>

    </div>
  );
};

export default JobFilters;