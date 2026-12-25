
import { useCallback, useEffect, useMemo, useState } from "react";

import InternshipCard from "./InternshipCard";
import internshipData from "@/data/internshipData";

import {
  BriefcaseBusiness,
  Heart,
  Search,
  RotateCcw,
  Trash2,
  X,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "savedInternships";

const readSavedInternships = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Error reading saved internships:", error);
    return [];
  }
};

const SavedInternships = () => {
  const [savedInternships, setSavedInternships] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [refreshing, setRefreshing] = useState(false);

  // Normalize saved objects and legacy saved IDs.

  const normalizeSavedItems = useCallback((savedItems) => {
    const normalized = savedItems
      .map((item) => {
        if (item && typeof item === "object" && item.id) {
          return item;
        }

        const matchingInternship = internshipData.find(
          (internship) => internship.id === item
        );

        return matchingInternship || null;
      })
      .filter(Boolean);

    // Remove duplicate IDs.

    return normalized.filter(
      (item, index, array) =>
        array.findIndex(
          (candidate) => candidate.id === item.id
        ) === index
    );
  }, []);

  // Load saved internships.

  const loadSavedInternships = useCallback(() => {
    const saved = readSavedInternships();

    const normalized = normalizeSavedItems(saved);

    setSavedInternships(normalized);
  }, [normalizeSavedItems]);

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
  }, [loadSavedInternships]);

  // Refresh.

  const handleRefresh = () => {
    setRefreshing(true);

    loadSavedInternships();

    window.setTimeout(() => {
      setRefreshing(false);
    }, 400);
  };

  // Remove one saved internship.

  const removeSavedInternship = (id) => {
    const updated = readSavedInternships().filter((item) => {
      if (item && typeof item === "object") {
        return item.id !== id;
      }

      return item !== id;
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );

    loadSavedInternships();

    window.dispatchEvent(
      new Event("savedInternshipsUpdated")
    );
  };

  // Remove all saved internships.

  const clearAllSaved = () => {
    if (savedInternships.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to remove all saved internships?"
    );

    if (!confirmed) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));

    setSavedInternships([]);

    window.dispatchEvent(
      new Event("savedInternshipsUpdated")
    );
  };

  // Search and sorting.

  const filteredInternships = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    let result = savedInternships.filter((internship) => {
      const company = String(
        internship.company || ""
      ).toLowerCase();

      const role = String(
        internship.role || ""
      ).toLowerCase();

      const skills = Array.isArray(internship.skills)
        ? internship.skills
        : [];

      const description = String(
        internship.description || ""
      ).toLowerCase();

      return (
        !search ||
        company.includes(search) ||
        role.includes(search) ||
        description.includes(search) ||
        skills.some((skill) =>
          String(skill).toLowerCase().includes(search)
        )
      );
    });

    if (sortBy === "company") {
      result.sort((a, b) =>
        String(a.company || "").localeCompare(
          String(b.company || "")
        )
      );
    }

    if (sortBy === "role") {
      result.sort((a, b) =>
        String(a.role || "").localeCompare(
          String(b.role || "")
        )
      );
    }

    return result;
  }, [savedInternships, searchTerm, sortBy]);

  return (
    <div className="space-y-7">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-rose-500/10 p-2">
              <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
            </div>

            <h2 className="text-xl font-bold md:text-2xl">
              Saved Internships
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Your bookmarked internship opportunities, all in one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border bg-card px-4 py-2 text-sm font-semibold">
            {savedInternships.length} Saved
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="rounded-xl"
          >
            <RotateCcw
              className={`mr-2 h-4 w-4 ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>

          {savedInternships.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearAllSaved}
              className="rounded-xl text-red-500 hover:bg-red-500/10 hover:text-red-600"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* SAVED INTERNSHIP SEARCH */}

      {savedInternships.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search saved internships..."
              className="h-11 w-full rounded-xl border bg-background pl-10 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="h-11 rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary"
          >
            <option value="latest">Recently Saved</option>
            <option value="company">Company Name</option>
            <option value="role">Role Name</option>
          </select>
        </div>
      )}

      {/* SAVED INTERNSHIP CARDS */}

      {filteredInternships.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredInternships.map((internship) => (
            <div
              key={internship.id}
              className="flex flex-col"
            >
              <InternshipCard internship={internship} />

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  removeSavedInternship(internship.id)
                }
                className="mt-2 self-end rounded-xl text-red-500 hover:bg-red-500/10 hover:text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Remove from Saved
              </Button>
            </div>
          ))}
        </div>
      ) : savedInternships.length > 0 ? (
        <div className="rounded-3xl border border-dashed py-16 text-center">
          <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />

          <h3 className="text-xl font-bold">
            No Matching Internships
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Try another company name, role or skill.
          </p>

          <Button
            type="button"
            variant="outline"
            onClick={() => setSearchTerm("")}
            className="mt-5 rounded-xl"
          >
            Clear Search
          </Button>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed bg-muted/10 px-5 py-16 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-500/10">
            <BriefcaseBusiness className="h-10 w-10 text-rose-500" />
          </div>

          <div className="mb-2 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your Career Collection
            </span>
          </div>

          <h3 className="text-xl font-bold">
            No Saved Internships Yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            When you find an internship that interests you,
            click the heart or Save button. It will appear here
            so you can review it later.
          </p>
        </div>
      )}

      {/* FOOTNOTE */}

      {savedInternships.length > 0 && (
        <p className="text-xs text-muted-foreground">
          Saved internships are currently stored in this browser.
          They are not yet synchronized across devices or with your account.
        </p>
      )}
    </div>
  );
};

export default SavedInternships;
