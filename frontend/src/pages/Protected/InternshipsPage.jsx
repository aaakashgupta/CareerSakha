import { useMemo, useState } from "react";

import InternshipSearchBar from "@/components/internships/InternshipSearchBar";
import InternshipFilters from "@/components/internships/InternshipFilters";
import InternshipCard from "@/components/internships/InternshipCard";
import FeaturedInternships from "@/components/internships/FeaturedInternships";
import SavedInternships from "@/components/internships/SavedInternships";

import internshipData from "../../data/internshipData";

import {
  BriefcaseBusiness,
  Heart,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const InternshipsPage = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Filters
  const [location, setLocation] = useState("all");
  const [internshipType, setInternshipType] =
    useState("all");
  const [duration, setDuration] = useState("all");
  const [stipend, setStipend] = useState("all");

  // ==========================================
  // FILTER INTERNSHIPS
  // ==========================================

  const filteredInternships = useMemo(() => {
    return internshipData.filter((internship) => {
      const search = searchTerm
        .toLowerCase()
        .trim();

      const matchesSearch =
        internship.company
          .toLowerCase()
          .includes(search) ||
        internship.role
          .toLowerCase()
          .includes(search) ||
        internship.skills.some((skill) =>
          skill
            .toLowerCase()
            .includes(search)
        );

      const matchesLocation =
        location === "all" ||
        internship.location === location;

      const matchesType =
        internshipType === "all" ||
        internship.type === internshipType;

      const matchesDuration =
        duration === "all" ||
        internship.duration === duration;

      // Stipend value
      const stipendValue = parseFloat(
        internship.stipend.replace(/[^\d.]/g, "")
      );

      let matchesStipend = true;

      if (stipend === "0-20") {
        matchesStipend = stipendValue < 20;
      }

      if (stipend === "20-30") {
        matchesStipend =
          stipendValue >= 20 &&
          stipendValue < 30;
      }

      if (stipend === "30-40") {
        matchesStipend =
          stipendValue >= 30 &&
          stipendValue < 40;
      }

      if (stipend === "40+") {
        matchesStipend =
          stipendValue >= 40;
      }

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesDuration &&
        matchesStipend
      );
    });
  }, [
    searchTerm,
    location,
    internshipType,
    duration,
    stipend,
  ]);

  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("all");
    setInternshipType("all");
    setDuration("all");
    setStipend("all");
  };

  return (
    <div className="space-y-10">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div>
        <h1 className="text-3xl font-bold">
          Find Your Perfect Internship 🚀
        </h1>

        <p className="mt-2 text-muted-foreground">
          Explore internships from top companies
          and start building your career.
        </p>
      </div>


      {/* ==========================================
          TABS
      ========================================== */}

      <div className="flex flex-wrap gap-3 border-b pb-4">

        {/* ALL INTERNSHIPS */}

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

          All Internships
        </Button>


        {/* SAVED INTERNSHIPS */}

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

          Saved Internships
        </Button>

      </div>


      {/* ==========================================
          SAVED INTERNSHIPS
      ========================================== */}

      {activeTab === "saved" ? (

        <SavedInternships />

      ) : (

        <div className="space-y-10">

          {/* ========================================
              FEATURED INTERNSHIPS
          ======================================== */}

          <FeaturedInternships
            internships={internshipData}
          />


          {/* ========================================
              SEARCH
          ======================================== */}

          <div className="space-y-4">

            <h2 className="text-xl font-semibold">
              Search Internships
            </h2>

            <InternshipSearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

          </div>


          {/* ========================================
              FILTERS
          ======================================== */}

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


          {/* ========================================
              RESULT HEADER
          ======================================== */}

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-xl font-semibold">
                Available Internships
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {filteredInternships.length}{" "}
                {filteredInternships.length === 1
                  ? "Internship"
                  : "Internships"}{" "}
                Found
              </p>

            </div>


            {(searchTerm ||
              location !== "all" ||
              internshipType !== "all" ||
              duration !== "all" ||
              stipend !== "all") && (

              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-primary hover:underline"
              >
                Clear All
              </button>

            )}

          </div>


          {/* ========================================
              INTERNSHIP GRID
          ======================================== */}

          {filteredInternships.length > 0 ? (

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {filteredInternships.map(
                (internship) => (
                  <InternshipCard
                    key={internship.id}
                    internship={internship}
                  />
                )
              )}

            </div>

          ) : (

            /* ======================================
               NO RESULTS
            ====================================== */

            <div className="py-20 text-center">

              <BriefcaseBusiness
                size={55}
                className="mx-auto mb-4 text-muted-foreground"
              />

              <h3 className="text-xl font-semibold">
                No Internships Found 😔
              </h3>

              <p className="mt-2 text-muted-foreground">
                Try changing your search or filters.
              </p>

              <Button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl"
              >
                Clear Filters
              </Button>

            </div>

          )}

        </div>
      )}

    </div>
  );
};

export default InternshipsPage;