import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const InternshipFilters = ({
  location,
  setLocation,
  internshipType,
  setInternshipType,
  duration,
  setDuration,
  stipend,
  setStipend,
}) => {
  const clearFilters = () => {
    setLocation("all");
    setInternshipType("all");
    setDuration("all");
    setStipend("all");
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center">

      {/* Location */}
      <Select
        value={location}
        onValueChange={setLocation}
      >
        <SelectTrigger className="w-full rounded-xl md:w-52">
          <SelectValue placeholder="Location" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Locations
          </SelectItem>

          <SelectItem value="Bengaluru">
            Bengaluru
          </SelectItem>

          <SelectItem value="Hyderabad">
            Hyderabad
          </SelectItem>

          <SelectItem value="Pune">
            Pune
          </SelectItem>

          <SelectItem value="Noida">
            Noida
          </SelectItem>

          <SelectItem value="Remote">
            Remote
          </SelectItem>
        </SelectContent>
      </Select>


      {/* Internship Type */}
      <Select
        value={internshipType}
        onValueChange={setInternshipType}
      >
        <SelectTrigger className="w-full rounded-xl md:w-52">
          <SelectValue placeholder="Internship Type" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Types
          </SelectItem>

          <SelectItem value="Full Time">
            Full Time
          </SelectItem>

          <SelectItem value="Hybrid">
            Hybrid
          </SelectItem>

          <SelectItem value="Part Time">
            Part Time
          </SelectItem>
        </SelectContent>
      </Select>


      {/* Duration */}
      <Select
        value={duration}
        onValueChange={setDuration}
      >
        <SelectTrigger className="w-full rounded-xl md:w-52">
          <SelectValue placeholder="Duration" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Durations
          </SelectItem>

          <SelectItem value="3 Months">
            3 Months
          </SelectItem>

          <SelectItem value="6 Months">
            6 Months
          </SelectItem>

          <SelectItem value="12 Months">
            12 Months
          </SelectItem>
        </SelectContent>
      </Select>


      {/* Stipend */}
      <Select
        value={stipend}
        onValueChange={setStipend}
      >
        <SelectTrigger className="w-full rounded-xl md:w-52">
          <SelectValue placeholder="Stipend" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            All Stipends
          </SelectItem>

          <SelectItem value="0-20">
            Below ₹20K
          </SelectItem>

          <SelectItem value="20-30">
            ₹20K - ₹30K
          </SelectItem>

          <SelectItem value="30-40">
            ₹30K - ₹40K
          </SelectItem>

          <SelectItem value="40+">
            ₹40K+
          </SelectItem>
        </SelectContent>
      </Select>


      {/* Clear */}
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

export default InternshipFilters;