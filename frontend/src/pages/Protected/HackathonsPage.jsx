import { useMemo, useState } from "react";

import HackathonCard from "@/components/hackathons/HackathonCard";

import hackathonData from "../../data/hackathonData";

import { Search, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const HackathonsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [location, setLocation] = useState("all");

  const [mode, setMode] = useState("all");

  const [duration, setDuration] = useState("all");

  const [prize, setPrize] = useState("all");

  // ==========================================
  // FILTER HACKATHONS
  // ==========================================

  const filteredHackathons = useMemo(() => {
    return hackathonData.filter((hackathon) => {
      const search = searchTerm
        .toLowerCase()
        .trim();

      // Search
      const matchesSearch =
        hackathon.title
          .toLowerCase()
          .includes(search) ||
        hackathon.company
          .toLowerCase()
          .includes(search) ||
        hackathon.skills?.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      // Location
      const matchesLocation =
        location === "all" ||
        hackathon.location === location;

      // Mode
      const matchesMode =
        mode === "all" ||
        hackathon.mode === mode;

      // Duration
      const matchesDuration =
        duration === "all" ||
        hackathon.duration === duration;

      // Prize
      const prizeValue = parseFloat(
        hackathon.prize.replace(/[^\d.]/g, "")
      );

      let matchesPrize = true;

      if (prize === "0-1") {
        matchesPrize = prizeValue < 100000;
      }

      if (prize === "1-2") {
        matchesPrize =
          prizeValue >= 100000 &&
          prizeValue < 200000;
      }

      if (prize === "2-5") {
        matchesPrize =
          prizeValue >= 200000 &&
          prizeValue < 500000;
      }

      if (prize === "5+") {
        matchesPrize =
          prizeValue >= 500000;
      }

      return (
        matchesSearch &&
        matchesLocation &&
        matchesMode &&
        matchesDuration &&
        matchesPrize
      );
    });
  }, [
    searchTerm,
    location,
    mode,
    duration,
    prize,
  ]);

  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("all");
    setMode("all");
    setDuration("all");
    setPrize("all");
  };

  return (
    <div className="space-y-10">

      {/* ========================================
          HEADER
      ======================================== */}

      <div>
        <h1 className="text-3xl font-bold">
          Discover Hackathons 🏆
        </h1>

        <p className="mt-2 text-muted-foreground">
          Participate in exciting hackathons,
          build innovative solutions and win prizes.
        </p>
      </div>


      {/* ========================================
          FEATURED HACKATHONS
      ======================================== */}

      <div className="space-y-5">

        <div>
          <h2 className="text-xl font-semibold">
            Featured Hackathons
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Top opportunities you should not miss.
          </p>
        </div>


        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {hackathonData
            .filter(
              (hackathon) => hackathon.featured
            )
            .map((hackathon) => (
              <HackathonCard
                key={hackathon.id}
                hackathon={hackathon}
              />
            ))}

        </div>

      </div>


      {/* ========================================
          SEARCH
      ======================================== */}

      <div className="space-y-4">

        <h2 className="text-xl font-semibold">
          Search Hackathons
        </h2>

        <div className="relative w-full">

          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <Input
            type="text"
            placeholder="Search by hackathon, company or skills..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            className="h-12 rounded-xl border-2 pl-11 shadow-sm focus-visible:ring-2 focus-visible:ring-primary"
          />

        </div>

      </div>


      {/* ========================================
          FILTERS
      ======================================== */}

      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">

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

            <SelectItem value="Online">
              Online
            </SelectItem>

            <SelectItem value="Bengaluru">
              Bengaluru
            </SelectItem>

            <SelectItem value="Noida">
              Noida
            </SelectItem>

            <SelectItem value="Hyderabad">
              Hyderabad
            </SelectItem>

            <SelectItem value="Pune">
              Pune
            </SelectItem>
          </SelectContent>
        </Select>


        {/* Mode */}

        <Select
          value={mode}
          onValueChange={setMode}
        >
          <SelectTrigger className="w-full rounded-xl md:w-52">
            <SelectValue placeholder="Mode" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Modes
            </SelectItem>

            <SelectItem value="Online">
              Online
            </SelectItem>

            <SelectItem value="Hybrid">
              Hybrid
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

            <SelectItem value="2 Months">
              2 Months
            </SelectItem>

            <SelectItem value="3 Months">
              3 Months
            </SelectItem>

            <SelectItem value="4 Months">
              4 Months
            </SelectItem>
          </SelectContent>
        </Select>


        {/* Prize */}

        <Select
          value={prize}
          onValueChange={setPrize}
        >
          <SelectTrigger className="w-full rounded-xl md:w-52">
            <SelectValue placeholder="Prize" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="all">
              All Prizes
            </SelectItem>

            <SelectItem value="0-1">
              Below ₹1 Lakh
            </SelectItem>

            <SelectItem value="1-2">
              ₹1 - ₹2 Lakh
            </SelectItem>

            <SelectItem value="2-5">
              ₹2 - ₹5 Lakh
            </SelectItem>

            <SelectItem value="5+">
              ₹5 Lakh+
            </SelectItem>
          </SelectContent>
        </Select>


        {/* Clear */}

        {(searchTerm ||
          location !== "all" ||
          mode !== "all" ||
          duration !== "all" ||
          prize !== "all") && (

          <Button
            type="button"
            variant="outline"
            onClick={clearFilters}
            className="rounded-xl"
          >
            Clear Filters
          </Button>

        )}

      </div>


      {/* ========================================
          RESULT HEADER
      ======================================== */}

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold">
            All Hackathons
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {filteredHackathons.length}{" "}
            {filteredHackathons.length === 1
              ? "Hackathon"
              : "Hackathons"}{" "}
            Found
          </p>
        </div>

      </div>


      {/* ========================================
          HACKATHON GRID
      ======================================== */}

      {filteredHackathons.length > 0 ? (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {filteredHackathons.map(
            (hackathon) => (
              <HackathonCard
                key={hackathon.id}
                hackathon={hackathon}
              />
            )
          )}

        </div>

      ) : (

        /* ========================================
           EMPTY STATE
        ======================================== */

        <div className="py-20 text-center">

          <Trophy
            size={55}
            className="mx-auto mb-4 text-muted-foreground"
          />

          <h3 className="text-xl font-semibold">
            No Hackathons Found 😔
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
  );
};

export default HackathonsPage;