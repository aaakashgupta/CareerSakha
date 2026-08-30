import { useEffect, useState } from "react";

import InternshipCard from "./InternshipCard";

import { BriefcaseBusiness, Heart } from "lucide-react";

const SavedInternships = () => {
  const [savedInternships, setSavedInternships] = useState([]);

  const loadSavedInternships = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("savedInternships") || "[]"
      );

      setSavedInternships(saved);
    } catch (error) {
      console.error(
        "Error loading saved internships:",
        error
      );

      setSavedInternships([]);
    }
  };

  useEffect(() => {
    loadSavedInternships();

    window.addEventListener(
      "storage",
      loadSavedInternships
    );

    window.addEventListener(
      "savedInternshipsUpdated",
      loadSavedInternships
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadSavedInternships
      );

      window.removeEventListener(
        "savedInternshipsUpdated",
        loadSavedInternships
      );
    };
  }, []);

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <div className="flex items-center gap-2">

            <Heart className="h-5 w-5 fill-current text-primary" />

            <h2 className="text-xl font-semibold">
              Saved Internships
            </h2>

          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Internships you saved for later.
          </p>

        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          {savedInternships.length}
        </span>

      </div>


      {/* Saved Internship Cards */}

      {savedInternships.length > 0 ? (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {savedInternships.map((internship) => (
            <InternshipCard
              key={internship.id}
              internship={internship}
            />
          ))}

        </div>

      ) : (

        /* Empty State */

        <div className="rounded-2xl border border-dashed py-16 text-center">

          <BriefcaseBusiness
            size={50}
            className="mx-auto mb-4 text-muted-foreground"
          />

          <h3 className="text-xl font-semibold">
            No Saved Internships
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Save internships you are interested in
            and find them here later.
          </p>

        </div>

      )}

    </div>
  );
};

export default SavedInternships;