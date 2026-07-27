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
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Location */}
      <Select value={location} onValueChange={setLocation}>
        <SelectTrigger className="h-12 rounded-xl">
          <SelectValue placeholder="Select Location" />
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
        <SelectTrigger className="h-12 rounded-xl">
          <SelectValue placeholder="Job Type" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="Full Time">Full Time</SelectItem>
          <SelectItem value="Internship">Internship</SelectItem>
          <SelectItem value="Remote">Remote</SelectItem>
          <SelectItem value="Hybrid">Hybrid</SelectItem>
        </SelectContent>
      </Select>

      {/* Experience */}
      <Select value={experience} onValueChange={setExperience}>
        <SelectTrigger className="h-12 rounded-xl">
          <SelectValue placeholder="Experience" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Experience</SelectItem>
          <SelectItem value="Fresher">Fresher</SelectItem>
          <SelectItem value="0-1 Years">0-1 Years</SelectItem>
          <SelectItem value="1-3 Years">1-3 Years</SelectItem>
          <SelectItem value="3+ Years">3+ Years</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default JobFilters;