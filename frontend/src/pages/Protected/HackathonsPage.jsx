
import { useMemo, useState } from "react";

import HackathonCard from "@/components/hackathons/HackathonCard";
import hackathonData from "../../data/hackathonData";

import {
  Search,
  Trophy,
  SlidersHorizontal,
  ShieldCheck,
  CalendarDays,
  RotateCcw,
  Sparkles,
  Info,
  MapPin,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Normalize dates safely
const getEventStatus = (hackathon) => {
  const status = String(hackathon.verificationStatus || "").toLowerCase();

  if (status === "expired") return "expired";

  if (status !== "verified") return "pending";

  const deadline = hackathon.deadline || hackathon.endDate;

  if (deadline) {
    const deadlineDate = new Date(deadline);

    if (!Number.isNaN(deadlineDate.getTime())) {
      const endOfDeadline = new Date(deadlineDate);
      endOfDeadline.setHours(23, 59, 59, 999);

      if (endOfDeadline < new Date()) return "expired";
    }
  }

  return "verified";
};

const getPrizeValue = (prize) => {
  if (!prize) return null;

  const value = Number(String(prize).replace(/[^\d.]/g, ""));

  return Number.isFinite(value) && value > 0 ? value : null;
};

const HackathonsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("all");
  const [mode, setMode] = useState("all");
  const [duration, setDuration] = useState("all");
  const [prize, setPrize] = useState("all");
  const [verification, setVerification] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const listings = useMemo(() => {
    return hackathonData.map((item) => ({
      ...item,
      effectiveStatus: getEventStatus(item),
    }));
  }, []);

  const featuredHackathons = useMemo(
    () => listings.filter((item) => item.featured),
    [listings]
  );

  const filteredHackathons = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    const filtered = listings.filter((hackathon) => {
      const searchableText = [
        hackathon.title,
        hackathon.company,
        hackathon.description,
        hackathon.location,
        ...(hackathon.skills || []),
        ...(hackathon.themes || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchableText.includes(search);

      const eventLocation = String(hackathon.location || "").toLowerCase();
      const selectedLocation = location.toLowerCase();

      const matchesLocation =
        location === "all" ||
        eventLocation === selectedLocation ||
        (location === "India" &&
          eventLocation !== "online" &&
          eventLocation.includes("india"));

      const eventMode = String(hackathon.mode || "").toLowerCase();

      const matchesMode =
        mode === "all" || eventMode === mode.toLowerCase();

      const matchesDuration =
        duration === "all" ||
        String(hackathon.duration || "").toLowerCase() ===
          duration.toLowerCase();

      const matchesVerification =
        verification === "all" ||
        hackathon.effectiveStatus === verification;

      const prizeValue = getPrizeValue(hackathon.prize);

      let matchesPrize = true;

      if (prize !== "all") {
        if (prizeValue === null) {
          matchesPrize = false;
        } else if (prize === "0-1") {
          matchesPrize = prizeValue < 100000;
        } else if (prize === "1-2") {
          matchesPrize =
            prizeValue >= 100000 && prizeValue < 200000;
        } else if (prize === "2-5") {
          matchesPrize =
            prizeValue >= 200000 && prizeValue < 500000;
        } else if (prize === "5+") {
          matchesPrize = prizeValue >= 500000;
        }
      }

      return (
        matchesSearch &&
        matchesLocation &&
        matchesMode &&
        matchesDuration &&
        matchesPrize &&
        matchesVerification
      );
    });

    if (sortBy === "title") {
      filtered.sort((a, b) =>
        String(a.title || "").localeCompare(String(b.title || ""))
      );
    }

    if (sortBy === "company") {
      filtered.sort((a, b) =>
        String(a.company || "").localeCompare(String(b.company || ""))
      );
    }

    return filtered;
  }, [
    listings,
    searchTerm,
    location,
    mode,
    duration,
    prize,
    verification,
    sortBy,
  ]);

  const verifiedCount = listings.filter(
    (item) => item.effectiveStatus === "verified"
  ).length;

  const pendingCount = listings.filter(
    (item) => item.effectiveStatus === "pending"
  ).length;

  const expiredCount = listings.filter(
    (item) => item.effectiveStatus === "expired"
  ).length;

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("all");
    setMode("all");
    setDuration("all");
    setPrize("all");
    setVerification("all");
    setSortBy("default");
  };

  const hasActiveFilters =
    Boolean(searchTerm) ||
    location !== "all" ||
    mode !== "all" ||
    duration !== "all" ||
    prize !== "all" ||
    verification !== "all" ||
    sortBy !== "default";

  const scrollToExplorer = () => {
    document.getElementById("hackathon-explorer")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-9 pb-10">

      {/* HERO */}

      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-background to-violet-500/10 p-6 sm:p-9 lg:p-11">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <Badge variant="secondary" className="mb-5 rounded-full px-3 py-1">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              CareerSakha Opportunity Explorer
            </Badge>

            <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Build. Compete.
              <span className="block text-primary">
                Create Your Impact.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Discover technology competitions, explore new ideas,
              improve your practical skills and learn through real-world
              challenges.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={scrollToExplorer} className="rounded-xl">
                Explore Hackathons
                <Trophy className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="rounded-xl"
                onClick={clearFilters}
              >
                Reset Filters
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border bg-background/80 p-5 shadow-sm backdrop-blur">
              <Trophy className="mb-3 h-6 w-6 text-primary" />
              <p className="text-3xl font-bold">{listings.length}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Listed opportunities
              </p>
            </div>

            <div className="rounded-2xl border bg-background/80 p-5 shadow-sm backdrop-blur">
              <ShieldCheck className="mb-3 h-6 w-6 text-green-600" />
              <p className="text-3xl font-bold">{verifiedCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Verified listings
              </p>
            </div>

            <div className="rounded-2xl border bg-background/80 p-5 shadow-sm backdrop-blur">
              <CalendarDays className="mb-3 h-6 w-6 text-amber-600" />
              <p className="text-3xl font-bold">{pendingCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Pending verification
              </p>
            </div>

            <div className="rounded-2xl border bg-background/80 p-5 shadow-sm backdrop-blur">
              <Info className="mb-3 h-6 w-6 text-muted-foreground" />
              <p className="text-3xl font-bold">{expiredCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Expired listings
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENCY NOTICE */}

      <section className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <h3 className="text-sm font-semibold">
            Genuine opportunities. Transparent information.
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Only opportunities confirmed through an official organizer
            source should be marked Verified. Pending listings are for
            discovery only. Always check the official event page before
            registering.
          </p>
        </div>
      </section>

      {/* FEATURED */}

      {featuredHackathons.length > 0 && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Featured Hackathons</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Highlighted events from our listings.
              </p>
            </div>

            <Badge variant="secondary">
              {featuredHackathons.length} Featured
            </Badge>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredHackathons.map((hackathon) => (
              <HackathonCard
                key={hackathon.id}
                hackathon={hackathon}
              />
            ))}
          </div>
        </section>
      )}

      {/* SEARCH AND FILTERS */}

      <section id="hackathon-explorer" className="scroll-mt-24 space-y-5">
        <div>
          <h2 className="text-2xl font-bold">Explore All Hackathons</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Search competitions and filter opportunities based on your interests.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by event, company, technology or theme..."
            className="h-13 rounded-xl pl-12"
          />
        </div>

        <div className="rounded-2xl border bg-card p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Filters & Preferences</h3>
            </div>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearFilters}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Clear all
              </Button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="h-11 rounded-xl">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Online">Online</SelectItem>
                <SelectItem value="India">India</SelectItem>
                <SelectItem value="Bengaluru">Bengaluru</SelectItem>
                <SelectItem value="Noida">Noida</SelectItem>
                <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                <SelectItem value="Pune">Pune</SelectItem>
              </SelectContent>
            </Select>

            <Select value={mode} onValueChange={setMode}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modes</SelectItem>
                <SelectItem value="Online">Online</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
                <SelectItem value="Offline">Offline</SelectItem>
              </SelectContent>
            </Select>

            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="h-11 rounded-xl">
                <Clock3 className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="1 Month">1 Month</SelectItem>
                <SelectItem value="2 Months">2 Months</SelectItem>
                <SelectItem value="3 Months">3 Months</SelectItem>
                <SelectItem value="4 Months">4 Months</SelectItem>
                <SelectItem value="Not announced">Not announced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={prize} onValueChange={setPrize}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Prize Pool" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prize Pools</SelectItem>
                <SelectItem value="0-1">Below ₹1 Lakh</SelectItem>
                <SelectItem value="1-2">₹1 - ₹2 Lakh</SelectItem>
                <SelectItem value="2-5">₹2 - ₹5 Lakh</SelectItem>
                <SelectItem value="5+">₹5 Lakh+</SelectItem>
              </SelectContent>
            </Select>

            <Select value={verification} onValueChange={setVerification}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Verification Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Verification Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Verification Pending</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-11 rounded-xl">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default Order</SelectItem>
                <SelectItem value="title">Event Name</SelectItem>
                <SelectItem value="company">Company Name</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap gap-2">
              {searchTerm && (
                <Badge variant="secondary">Search: {searchTerm}</Badge>
              )}
              {verification !== "all" && (
                <Badge variant="secondary">Status: {verification}</Badge>
              )}
              {location !== "all" && (
                <Badge variant="secondary">Location: {location}</Badge>
              )}
              {mode !== "all" && (
                <Badge variant="secondary">Mode: {mode}</Badge>
              )}
            </div>
          )}
        </div>
      </section>

      {/* RESULTS */}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">
              {hasActiveFilters ? "Search Results" : "All Opportunities"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing {filteredHackathons.length} of {listings.length} listings
            </p>
          </div>

          <Badge variant="outline" className="rounded-full px-3 py-1">
            <Trophy className="mr-2 h-3.5 w-3.5" />
            {filteredHackathons.length} Results
          </Badge>
        </div>

        {filteredHackathons.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredHackathons.map((hackathon) => (
              <HackathonCard
                key={hackathon.id}
                hackathon={hackathon}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <Trophy className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="text-xl font-bold">No Hackathons Found</h3>
            <p className="mx-auto mt-2 max-w-md px-4 text-sm leading-6 text-muted-foreground">
              No listings match your current search and filters.
              Try changing your preferences or clearing the filters.
            </p>

            <Button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        )}
      </section>

      {/* FOOTNOTE */}

      <div className="border-t pt-5">
        <p className="text-xs leading-6 text-muted-foreground">
          CareerSakha displays opportunity information for discovery.
          Event schedules, eligibility, prizes and registration availability
          must be confirmed from the respective official organizer.
          A featured listing does not automatically mean it is verified.
        </p>
      </div>
    </div>
  );
};

export default HackathonsPage;
