
import {
  MapPin,
  BriefcaseBusiness,
  Clock3,
  IndianRupee,
  RotateCcw,
  SlidersHorizontal,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FilterSelect = ({
  icon: Icon,
  label,
  value,
  onValueChange,
  options,
}) => {
  return (
    <div className="min-w-0 flex-1 space-y-2">
      <label className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        <Icon className="h-4 w-4 text-primary" />
        {label}
      </label>

      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="h-11 w-full rounded-xl border bg-background transition-all hover:border-primary/50 focus:ring-2 focus:ring-primary/10">
          <SelectValue placeholder={label} />
        </SelectTrigger>

        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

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
  const activeFilterCount = [
    location !== "all",
    internshipType !== "all",
    duration !== "all",
    stipend !== "all",
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  const clearFilters = () => {
    setLocation("all");
    setInternshipType("all");
    setDuration("all");
    setStipend("all");
  };

  const locationOptions = [
    { value: "all", label: "All Locations" },
    { value: "Bengaluru", label: "Bengaluru" },
    { value: "Hyderabad", label: "Hyderabad" },
    { value: "Pune", label: "Pune" },
    { value: "Noida", label: "Noida" },
    { value: "Lucknow", label: "Lucknow" },
    { value: "Delhi", label: "Delhi" },
    { value: "Mumbai", label: "Mumbai" },
    { value: "Remote", label: "Remote / Work From Home" },
  ];

  const typeOptions = [
    { value: "all", label: "All Types" },
    { value: "Full Time", label: "Full Time" },
    { value: "Part Time", label: "Part Time" },
    { value: "Remote", label: "Remote" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "On-site", label: "On-site" },
  ];

  const durationOptions = [
    { value: "all", label: "All Durations" },
    { value: "1 Month", label: "1 Month" },
    { value: "2 Months", label: "2 Months" },
    { value: "3 Months", label: "3 Months" },
    { value: "6 Months", label: "6 Months" },
    { value: "12 Months", label: "12 Months" },
  ];

  const stipendOptions = [
    { value: "all", label: "All Stipends" },
    { value: "0-20", label: "Below ₹20,000 / month" },
    { value: "20-30", label: "₹20,000 – ₹29,999 / month" },
    { value: "30-40", label: "₹30,000 – ₹39,999 / month" },
    { value: "40+", label: "₹40,000+ / month" },
  ];

  return (
    <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">

      {/* FILTER HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/20 px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <SlidersHorizontal className="h-4 w-4 text-primary" />
            </div>

            <h3 className="font-semibold">
              Filter Internships
            </h3>

            {hasActiveFilters && (
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                {activeFilterCount} Active
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            Narrow down opportunities based on your preferences.
          </p>
        </div>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="rounded-xl text-primary hover:bg-primary/10"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Filters
          </Button>
        )}
      </div>

      {/* FILTER CONTROLS */}

      <div className="grid gap-5 p-5 sm:grid-cols-2 xl:grid-cols-4">

        <FilterSelect
          icon={MapPin}
          label="Location"
          value={location}
          onValueChange={setLocation}
          options={locationOptions}
        />

        <FilterSelect
          icon={BriefcaseBusiness}
          label="Internship Type / Mode"
          value={internshipType}
          onValueChange={setInternshipType}
          options={typeOptions}
        />

        <FilterSelect
          icon={Clock3}
          label="Duration"
          value={duration}
          onValueChange={setDuration}
          options={durationOptions}
        />

        <FilterSelect
          icon={IndianRupee}
          label="Monthly Stipend"
          value={stipend}
          onValueChange={setStipend}
          options={stipendOptions}
        />
      </div>

      {/* ACTIVE FILTER SUMMARY */}

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 border-t px-5 py-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />

          <span className="text-xs font-medium text-muted-foreground">
            Filters applied:
          </span>

          {location !== "all" && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {location}
            </span>
          )}

          {internshipType !== "all" && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {internshipType}
            </span>
          )}

          {duration !== "all" && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {duration}
            </span>
          )}

          {stipend !== "all" && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {stipend === "40+"
                ? "₹40K+"
                : stipend.replace("-", "K – ₹") + "K"}
            </span>
          )}
        </div>
      )}
    </section>
  );
};

export default InternshipFilters;
